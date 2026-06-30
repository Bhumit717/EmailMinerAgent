import { useState, useRef, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CircularProgress } from '@/components/ui/circular-progress';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Download, Search, Upload, AlertCircle, CheckCircle2, Clock, Info, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmailExtractionService } from '@/services/emailExtraction';
import { setupDefaultApiKeys } from '@/utils/setupApiKeys';

interface EmailResult {
  company: string;
  emails: string[];
  visitedWebsites: string[];
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'timeout';
  error?: string;
  processingTime?: number;
}

/**
 * Helper to get the appropriate icon for an extraction status.
 * Defined outside to avoid recreation.
 */
const getStatusIcon = (status: EmailResult['status']) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-4 w-4 text-success" />;
    case 'failed':
      return <AlertCircle className="h-4 w-4 text-destructive" />;
    case 'timeout':
      return <AlertCircle className="h-4 w-4 text-warning" />;
    case 'processing':
      return <Clock className="h-4 w-4 text-warning animate-spin" />;
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />;
  }
};

/**
 * Helper to get the appropriate badge for an extraction status.
 * Defined outside to avoid recreation.
 */
const getStatusBadge = (status: EmailResult['status']) => {
  const variants = {
    pending: 'secondary',
    processing: 'warning',
    completed: 'success',
    failed: 'destructive',
    timeout: 'warning'
  } as const;
  const labels = {
    pending: 'Pending',
    processing: 'Processing',
    completed: 'Completed',
    failed: 'Failed',
    timeout: 'Timeout'
  };
  return <Badge variant={variants[status] as "secondary" | "warning" | "success" | "destructive"}>{labels[status]}</Badge>;
};

/**
 * Optimized company parsing using a Set for O(n) case-insensitive deduplication.
 * Defined outside the component to avoid recreation on every render.
 */
const parseCompanies = (text: string): string[] => {
  if (!text) return [];

  const companies = text.split(/[\n,\t]+/).map(company => company.trim()).filter(company => company.length > 0).flatMap(company => {
    // Split by 3 or more consecutive spaces (no words between)
    if (company.includes('   ')) {
      return company.split(/ {3,}/).map(part => part.trim()).filter(part => part.length > 0);
    }
    return [company];
  });

  // Remove duplicates (case-insensitive) using a Set for O(n) performance
  const seen = new Set<string>();
  return companies.filter(company => {
    const lower = company.toLowerCase();
    if (seen.has(lower)) return false;
    seen.add(lower);
    return true;
  });
};

export const EmailExtractor = () => {
  const { toast } = useToast();
  const [companies, setCompanies] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<EmailResult[]>([]);
  const [processed, setProcessed] = useState(0);
  const [total, setTotal] = useState(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<string>('00:00');
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState<string>('');
  const [removedCompanies, setRemovedCompanies] = useState(0);
  const [totalWebsitesVisited, setTotalWebsitesVisited] = useState(0);
  const [currentlyProcessing, setCurrentlyProcessing] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Memoize company list to avoid re-parsing on every render
  const companyList = useMemo(() => parseCompanies(companies), [companies]);

  // Timer for elapsed time
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isProcessing && startTime > 0) {
      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const minutes = Math.floor(elapsed / 60000);
        const seconds = Math.floor(elapsed % 60000 / 1000);
        setElapsedTime(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isProcessing, startTime]);

  useEffect(() => {
    // Set up default API keys on component mount
    const keysWereSetup = setupDefaultApiKeys();
    if (keysWereSetup) {
      toast({
        title: "API Keys Initialized",
        description: "Default API keys have been set up for you"
      });
    }
  }, [toast]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        const content = e.target?.result as string;
        setCompanies(content);
        toast({
          title: "File uploaded successfully",
          description: `Loaded ${parseCompanies(content).length} companies`
        });
      };
      reader.readAsText(file);
    }
  };

  const startExtraction = async () => {
    if (companyList.length === 0) {
      toast({
        title: "No companies found",
        description: "Please enter company names to process",
        variant: "destructive"
      });
      return;
    }

    // Check if API keys are configured
    const savedKeys = localStorage.getItem('serper-api-keys');
    if (!savedKeys || JSON.parse(savedKeys).filter((k: { isActive: boolean }) => k.isActive).length === 0) {
      toast({
        title: "No API keys found",
        description: "Please add API keys in settings before extracting emails",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    setProgress(0);
    setProcessed(0);
    setTotal(companyList.length);
    setStartTime(Date.now());
    setEstimatedTimeRemaining('');

    // Reset statistics
    setRemovedCompanies(0);
    setTotalWebsitesVisited(0);
    setCurrentlyProcessing(0);

    // Initialize results
    const initialResults: EmailResult[] = companyList.map(company => ({
      company,
      emails: [],
      visitedWebsites: [],
      status: 'pending'
    }));
    setResults(initialResults);

    toast({
      title: "Email extraction started",
      description: `Processing ${companyList.length} companies with 100 concurrent workers and distributed API keys...`
    });

    try {
      // Increased concurrent processing to 100 for faster processing
      const concurrentLimit = 100;
      let currentIndex = 0;
      const completedTimes: number[] = [];

      const processCompany = async (companyIndex: number): Promise<void> => {
        const company = companyList[companyIndex];
        const companyStartTime = Date.now();

        // Update status to processing
        setResults(prev => prev.map((result, idx) => idx === companyIndex ? {
          ...result,
          status: 'processing'
        } : result));
        setCurrentlyProcessing(prev => prev + 1);

        try {
          // Use regular extraction with live email and website updates
          const data = await EmailExtractionService.extractEmailsForCompany(
            company, 
            (foundEmail) => {
              // Update results immediately when email is found
              setResults(prev => prev.map((result, idx) => {
                if (idx === companyIndex && !result.emails.includes(foundEmail)) {
                  return {
                    ...result,
                    emails: [...result.emails, foundEmail]
                  };
                }
                return result;
              }));
            },
            (visitedWebsite) => {
              // Update results immediately when website is visited
              setResults(prev => prev.map((result, idx) => {
                if (idx === companyIndex && !result.visitedWebsites.includes(visitedWebsite)) {
                  return {
                    ...result,
                    visitedWebsites: [...result.visitedWebsites, visitedWebsite]
                  };
                }
                return result;
              }));
              // Update total websites visited counter
              setTotalWebsitesVisited(prev => prev + 1);
            }
          );
          const processingTime = Date.now() - companyStartTime;
          completedTimes.push(processingTime);

          if (data.success) {
            setResults(prev => prev.map((result, idx) => idx === companyIndex ? {
              ...result,
              emails: data.emails || [],
              visitedWebsites: data.visitedWebsites || [],
              status: 'completed',
              processingTime
            } : result));

            // Update total websites visited
            setTotalWebsitesVisited(prev => prev + (data.visitedWebsites?.length || 0));
          } else {
            const status = data.error?.includes('Timed out after') ? 'timeout' : 'failed';
            if (status === 'timeout') {
              setRemovedCompanies(prev => prev + 1);
            }
            setResults(prev => prev.map((result, idx) => idx === companyIndex ? {
              ...result,
              visitedWebsites: data.visitedWebsites || [],
              status,
              error: data.error,
              processingTime
            } : result));
            setTotalWebsitesVisited(prev => prev + (data.visitedWebsites?.length || 0));
          }
        } catch (error) {
          console.error(`Error processing ${company}:`, error);
          setResults(prev => prev.map((result, idx) => idx === companyIndex ? {
            ...result,
            status: 'failed',
            processingTime: Date.now() - companyStartTime
          } : result));
        }

        setCurrentlyProcessing(prev => prev - 1);
        setProcessed(prev => {
          const newProcessed = prev + 1;

          // Calculate time estimation based on completed companies only
          if (completedTimes.length > 0) {
            const avgTimePerCompany = completedTimes.reduce((a, b) => a + b, 0) / completedTimes.length;
            const remainingCompanies = companyList.length - newProcessed;
            const estimatedTimeMs = remainingCompanies * avgTimePerCompany;
            if (remainingCompanies > 0) {
              const minutes = Math.floor(estimatedTimeMs / 60000);
              const seconds = Math.floor(estimatedTimeMs % 60000 / 1000);
              setEstimatedTimeRemaining(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
            } else {
              setEstimatedTimeRemaining('Complete!');
            }
          }
          return newProcessed;
        });
        setProgress((companyIndex + 1) / companyList.length * 100);
      };

      // Start concurrent processing with proper queue management
      const activePromises = new Map<number, Promise<void>>();

      // Function to start a new company processing
      const startNextCompany = () => {
        if (currentIndex < companyList.length) {
          const companyIndex = currentIndex++;
          const promise = processCompany(companyIndex);
          activePromises.set(companyIndex, promise);

          // Remove from active when done and start next if available
          promise.finally(() => {
            activePromises.delete(companyIndex);
            if (currentIndex < companyList.length) {
              startNextCompany();
            }
          });
        }
      };

      // Start initial batch of concurrent processes
      for (let i = 0; i < Math.min(concurrentLimit, companyList.length); i++) {
        startNextCompany();
      }

      // Wait for all companies to complete
      while (activePromises.size > 0 || currentIndex < companyList.length) {
        if (activePromises.size > 0) {
          await Promise.race(Array.from(activePromises.values()));
        }
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      toast({
        title: "Extraction completed",
        description: "All companies have been processed!"
      });
    } catch (error) {
      console.error('Extraction error:', error);
      toast({
        title: "Extraction failed",
        description: "An error occurred during processing",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
      setCurrentlyProcessing(0);
    }
  };

  const downloadCSV = () => {
    const allEmails = results.flatMap(result => result.emails);
    
    if (allEmails.length === 0) {
      toast({
        title: "No emails to download",
        description: "No emails have been extracted yet",
        variant: "destructive"
      });
      return;
    }
    
    // Optimized deduplication using a Map for O(n) performance while preserving original casing
    const uniqueMap = new Map<string, string>();
    allEmails.forEach(email => {
      const lower = email.toLowerCase();
      if (!uniqueMap.has(lower)) {
        uniqueMap.set(lower, email);
      }
    });
    const uniqueEmails = Array.from(uniqueMap.values());

    const csvContent = uniqueEmails.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `email-extraction-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: "CSV downloaded",
      description: `Downloaded ${uniqueEmails.length} unique emails to your downloads folder`
    });
  };

  // Memoize comprehensive statistics to avoid O(n) calculations on every re-render
  const stats = useMemo(() => {
    return results.reduce((acc, r) => {
      const isCompleted = r.status === 'completed';
      const isFailed = r.status === 'failed';
      const isTimeout = r.status === 'timeout';

      if (isCompleted && r.emails.length > 0) acc.withEmails++;
      if (isCompleted && r.emails.length === 0) acc.withoutEmails++;
      if (isFailed) acc.failed++;
      if (isTimeout) acc.timeout++;
      if (isCompleted || isFailed || isTimeout) acc.totalCompleted++;

      acc.totalEmails += r.emails.length;
      if (r.status === 'processing') acc.currentlyProcessing++;

      return acc;
    }, {
      withEmails: 0,
      withoutEmails: 0,
      failed: 0,
      timeout: 0,
      totalCompleted: 0,
      totalEmails: 0,
      currentlyProcessing: 0
    });
  }, [results]);

  const successRate = stats.totalCompleted > 0 ? Math.round(stats.withEmails / stats.totalCompleted * 100) : 0;
  const noEmailRate = stats.totalCompleted > 0 ? Math.round(stats.withoutEmails / stats.totalCompleted * 100) : 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-8 animate-slide-up">
        <div className="flex justify-between items-start mb-4">
          
          <Link to="/api-keys">
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Manage API Keys
            </Button>
          </Link>
        </div>
        
        {/* Demo Info Banner */}
        <Card className="max-w-3xl mx-auto bg-primary/5 border-primary/20">
          
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <Card className="shadow-card bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              Company Input
            </CardTitle>
            <CardDescription>
              Enter company names separated by new lines, commas, or tabs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Textarea 
                value={companies} 
                onChange={e => setCompanies(e.target.value)} 
                placeholder="Enter company names here...&#10;&#10;Example:&#10;Tata Steel&#10;Infosys&#10;HDFC Bank&#10;Wipro&#10;Microsoft" 
                className="min-h-[200px] resize-none" 
                disabled={isProcessing} 
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{companyList.length} companies detected</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => fileInputRef.current?.click()} 
                  disabled={isProcessing}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload File
                </Button>
              </div>
              <input 
                ref={fileInputRef} 
                type="file" 
                accept=".txt,.csv" 
                onChange={handleFileUpload} 
                className="hidden" 
              />
            </div>

            <Button 
              onClick={startExtraction} 
              disabled={isProcessing || companyList.length === 0}
              className="w-full" 
              variant="hero" 
              size="lg"
            >
              {isProcessing ? (
                <>
                  <Clock className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4 mr-2" />
                  Start Email Extraction
                </>
              )}
            </Button>

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{processed}/{total} companies</span>
                </div>
                <Progress value={progress} className="w-full" />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Preview */}
        <Card className="shadow-card bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              Progress Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center space-x-8">
              {/* Circular Progress */}
              <div className="flex flex-col items-center space-y-4">
                <CircularProgress value={progress} size={120} />
                <div className="text-center">
                  <div className="text-sm font-medium text-muted-foreground">
                    Completion Progress
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {processed}/{total} companies
                  </div>
                  {estimatedTimeRemaining && isProcessing && (
                    <div className="text-xs text-primary font-semibold mt-1">
                      Est. time: {estimatedTimeRemaining}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 flex-1 max-w-sm">
                <div className="text-center p-3 bg-primary/10 rounded-lg">
                  <div className="text-xl font-bold text-primary">
                    {companyList.length}
                  </div>
                  <div className="text-xs text-muted-foreground">Unique Companies</div>
                </div>
                <div className="text-center p-3 bg-success/10 rounded-lg">
                  <div className="text-xl font-bold text-success">
                    {stats.totalEmails}
                  </div>
                  <div className="text-xs text-muted-foreground">Emails Found</div>
                </div>
                <div className="text-center p-3 bg-warning/10 rounded-lg">
                  <div className="text-xl font-bold text-warning">
                    {stats.currentlyProcessing}
                  </div>
                  <div className="text-xs text-muted-foreground">Processing</div>
                </div>
                <div className="text-center p-3 bg-destructive/10 rounded-lg">
                  <div className="text-xl font-bold text-destructive">
                    {stats.failed}
                  </div>
                  <div className="text-xs text-muted-foreground">Failed</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comprehensive Statistics Dashboard */}
      {isProcessing || results.length > 0 ? (
        <Card className="mt-6 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              Detailed Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {/* Time Statistics */}
              <div className="text-center p-4 bg-primary/10 rounded-lg">
                <div className="text-2xl font-bold text-primary">{elapsedTime}</div>
                <div className="text-xs text-muted-foreground">Elapsed Time</div>
              </div>
              
              <div className="text-center p-4 bg-blue-500/10 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{currentlyProcessing}</div>
                <div className="text-xs text-muted-foreground">Currently Processing</div>
              </div>
              
              {/* Success Statistics */}
              <div className="text-center p-4 bg-success/10 rounded-lg">
                <div className="text-2xl font-bold text-success">{stats.withEmails}</div>
                <div className="text-xs text-muted-foreground">With Emails</div>
              </div>
              
              <div className="text-center p-4 bg-orange-500/10 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{stats.withoutEmails}</div>
                <div className="text-xs text-muted-foreground">No Emails</div>
              </div>
              
              {/* Error Statistics */}
              <div className="text-center p-4 bg-warning/10 rounded-lg">
                <div className="text-2xl font-bold text-warning">{stats.timeout}</div>
                <div className="text-xs text-muted-foreground">Timed Out (10s)</div>
              </div>
              
              <div className="text-center p-4 bg-destructive/10 rounded-lg">
                <div className="text-2xl font-bold text-destructive">{stats.failed}</div>
                <div className="text-xs text-muted-foreground">Failed</div>
              </div>
            </div>
            
            {/* Additional Statistics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="text-center p-4 bg-purple-500/10 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{totalWebsitesVisited}</div>
                <div className="text-xs text-muted-foreground">Total Websites Visited</div>
              </div>
              
              <div className="text-center p-4 bg-green-500/10 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{successRate}%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
              
              <div className="text-center p-4 bg-yellow-500/10 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{noEmailRate}%</div>
                <div className="text-xs text-muted-foreground">No Email Rate</div>
              </div>
              
              <div className="text-center p-4 bg-indigo-500/10 rounded-lg">
                <div className="text-2xl font-bold text-indigo-600">{stats.totalEmails}</div>
                <div className="text-xs text-muted-foreground">Total Emails Found</div>
              </div>
            </div>
            
            {/* Processing Information */}
            {isProcessing && (
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Processing Status:</span>
                  <span className="text-primary">100 concurrent processes • Load-balanced API keys • 10 second timeout</span>
                </div>
                {estimatedTimeRemaining && estimatedTimeRemaining !== 'Complete!' && (
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="font-medium">Estimated Time Remaining:</span>
                    <span className="text-primary font-mono">{estimatedTimeRemaining}</span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ) : null}

      {/* Results Table */}
      {results.length > 0 && (
        <Card className="mt-8 shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Extraction Results</CardTitle>
              <Button 
                onClick={downloadCSV} 
                variant="outline" 
                disabled={results.flatMap(r => r.emails).length === 0}
              >
                <Download className="h-4 w-4 mr-2" />
                Download CSV ({results.flatMap(r => r.emails).length} emails)
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border max-h-96 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Company Name</TableHead>
                    <TableHead>Extracted Emails</TableHead>
                    <TableHead>Websites Visited</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.map((result, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(result.status)}
                          {getStatusBadge(result.status)}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{result.company}</TableCell>
                      <TableCell>
                        {result.emails.length > 0 ? (
                          <div className="space-y-1">
                            {result.emails.map((email, emailIndex) => (
                              <Badge key={emailIndex} variant="outline" className="mr-1">
                                {email}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">
                            {result.status === 'completed' ? 'No email found' : '-'}
                          </span>
                        )}
                        {result.error && (
                          <div className="text-sm text-destructive mt-1">
                            Error: {result.error}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {result.visitedWebsites.length > 0 ? (
                          <div className="space-y-1 max-w-xs">
                            {result.visitedWebsites.map((website, websiteIndex) => (
                              <div key={websiteIndex} className="text-xs text-muted-foreground truncate" title={website}>
                                {website.includes('(failed)') ? (
                                  <span className="text-destructive">{website}</span>
                                ) : (
                                  website
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-xs">No websites visited</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
