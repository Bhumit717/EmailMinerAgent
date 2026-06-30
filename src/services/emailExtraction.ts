
// Email extraction service that handles Serper API integration
export interface SerperResult {
  title: string;
  link: string;
  snippet: string;
}

export interface SerperResponse {
  organic: SerperResult[];
  searchParameters: {
    q: string;
  };
}

export interface EmailExtractionResult {
  success: boolean;
  emails: string[];
  visitedWebsites: string[];
  error?: string;
}

interface ApiKey {
  id: string;
  key: string;
  label: string;
  isActive: boolean;
}

// Enhanced API key management with load balancing and failover
class ApiKeyManager {
  private static workingKeys: string[] = [];
  private static failedKeys: Set<string> = new Set();
  private static keyUsageCount: Map<string, number> = new Map();
  private static lastKeyCheck = 0;
  
  static getActiveApiKeys(): string[] {
    const savedKeys = localStorage.getItem('serper-api-keys');
    if (!savedKeys) return [];
    
    const apiKeys: ApiKey[] = JSON.parse(savedKeys);
    return apiKeys.filter(key => key.isActive).map(key => key.key);
  }

  static initializeKeys(): void {
    const allKeys = this.getActiveApiKeys();
    this.workingKeys = allKeys.filter(key => !this.failedKeys.has(key));
    
    // Reset usage count every hour
    const now = Date.now();
    if (now - this.lastKeyCheck > 3600000) { // 1 hour
      this.keyUsageCount.clear();
      this.failedKeys.clear();
      this.workingKeys = allKeys;
      this.lastKeyCheck = now;
    }
  }

  static getBalancedApiKey(): string {
    this.initializeKeys();
    
    if (this.workingKeys.length === 0) {
      throw new Error('No working API keys available. Please check your API keys or wait for rate limits to reset.');
    }

    // Find the key with least usage for load balancing
    let selectedKey = this.workingKeys[0];
    let minUsage = this.keyUsageCount.get(selectedKey) || 0;
    
    for (const key of this.workingKeys) {
      const usage = this.keyUsageCount.get(key) || 0;
      if (usage < minUsage) {
        minUsage = usage;
        selectedKey = key;
      }
    }
    
    // Increment usage count
    this.keyUsageCount.set(selectedKey, minUsage + 1);
    return selectedKey;
  }

  static markKeyAsFailed(apiKey: string): void {
    this.failedKeys.add(apiKey);
    this.workingKeys = this.workingKeys.filter(key => key !== apiKey);
    console.warn(`🔑 API key marked as failed. Working keys remaining: ${this.workingKeys.length}`);
  }

  static getWorkingKeysCount(): number {
    this.initializeKeys();
    return this.workingKeys.length;
  }
}

const SERPER_API_URL = 'https://google.serper.dev/search';

// Static excluded domains Set for O(1) lookups during email filtering
const EXCLUDED_DOMAINS = new Set([
  'example.com', 'test.com', 'sample.com', 'demo.com', 'placeholder.com',
  'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'facebook.com',
  'twitter.com', 'linkedin.com', 'instagram.com', 'youtube.com', 'google.com',
  'microsoft.com', 'apple.com', 'amazon.com'
]);

// Enhanced email regex patterns for better extraction
// Note: Global regexes shared across calls should have lastIndex reset if needed,
// but here they are used within loops that already handle it or per-call.
const COMPREHENSIVE_EMAIL_REGEX = [
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi,
  /mailto:([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi,
  /email[:\s]*([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi,
  /contact[:\s]*([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi
];

export class EmailExtractionService {
  
  /**
   * Enhanced search with automatic API key balancing and failover
   */
  static async searchCompany(companyName: string): Promise<SerperResult[]> {
    const workingKeysCount = ApiKeyManager.getWorkingKeysCount();
    
    if (workingKeysCount === 0) {
      throw new Error('No active API keys found. Please add API keys in the settings.');
    }

    console.log(`🔑 Using load-balanced API keys. Working keys: ${workingKeysCount}`);

    // Comprehensive search query for maximum efficiency
    const comprehensiveQuery = `"${companyName}" (email OR contact OR support OR info OR sales OR "customer service" OR "contact us" OR "about us" OR team OR staff) (email OR address OR directory OR contacts)`;

    const maxRetries = Math.min(workingKeysCount, 5); // Try up to 5 keys
    let lastError: Error | null = null;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const apiKey = ApiKeyManager.getBalancedApiKey();
        
        console.log(`🔍 Attempt ${attempt + 1}/${maxRetries}: Searching for "${companyName}" with load-balanced key`);
        
        const response = await fetch(SERPER_API_URL, {
          method: 'POST',
          headers: {
            'X-API-KEY': apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            q: comprehensiveQuery,
            num: 20, // Get more results in single call
          }),
        });

        if (!response.ok) {
          if (response.status === 400 || response.status === 401 || response.status === 403) {
            try {
              const errorData = await response.json();
              if (errorData.message?.includes('credits') || errorData.message?.includes('Credit') || errorData.message?.includes('Invalid API key')) {
                console.warn(`⚠️ API key failed (${response.status}), marking as failed and trying next key...`);
                ApiKeyManager.markKeyAsFailed(apiKey);
                continue; // Try next key
              }
            } catch (e) {
              console.warn(`⚠️ API key failed (${response.status}), marking as failed and trying next key...`);
              ApiKeyManager.markKeyAsFailed(apiKey);
              continue;
            }
          }
          throw new Error(`Serper API error: ${response.status}`);
        }

        const data: SerperResponse = await response.json();
        const results = data.organic || [];
        
        console.log(`✅ Search successful! Found ${results.length} results for ${companyName}`);
        return results;
        
      } catch (error) {
        console.error(`❌ Search attempt ${attempt + 1} failed:`, error);
        lastError = error instanceof Error ? error : new Error('Unknown error');
        
        // If it's a network error or timeout, try next key
        if (error instanceof Error && (
          error.message.includes('fetch') || 
          error.message.includes('network') ||
          error.message.includes('timeout')
        )) {
          continue;
        }
      }
    }

    if (lastError) {
      throw new Error(`All API key attempts failed. Last error: ${lastError.message}`);
    }

    return [];
  }

  /**
   * Enhanced email extraction with comprehensive patterns
   */
  static extractEmailsFromText(text: string): string[] {
    if (!text) return [];

    const allEmails: string[] = [];
    
    // Use all regex patterns to extract emails comprehensively
    COMPREHENSIVE_EMAIL_REGEX.forEach(regex => {
      // Reset lastIndex for global regexes to ensure consistent matching
      regex.lastIndex = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        const email = match[1] || match[0]; // Use captured group if available
        if (email) {
          allEmails.push(email.toLowerCase());
        }
      }
    });
    
    // Filter out common non-useful emails and invalid patterns
    const filteredEmails = allEmails.filter(email => {
      // Use lastIndexOf and substring to avoid array allocation from split()
      const atIndex = email.lastIndexOf('@');
      if (atIndex === -1) return false;

      const domain = email.substring(atIndex + 1).toLowerCase();
      
      // Additional validation and O(1) domain exclusion check
      return domain && 
             !EXCLUDED_DOMAINS.has(domain) &&
             email.length > 5 &&
             email.includes('.') &&
             !email.includes('..') &&
             !email.startsWith('.') &&
             !email.endsWith('.');
    });

    // Remove duplicates and return
    return [...new Set(filteredEmails)];
  }

  /**
   * Advanced URL fetching with multiple fallback strategies
   */
  static async extractEmailsFromUrl(url: string, retryCount = 0): Promise<string[]> {
    const maxRetries = 2;
    
    // Multiple proxy services for better reliability
    const proxyServices = [
      {
        url: `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
        type: 'allorigins',
        timeout: 10000,
        headers: {
          'Accept': 'application/json, text/html, */*',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        }
      },
      {
        url: `https://corsproxy.io/?${encodeURIComponent(url)}`,
        type: 'corsproxy',
        timeout: 8000,
        headers: {
          'Accept': 'text/html, application/json, */*',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        }
      },
      {
        url: `https://proxy.cors.sh/${url}`,
        type: 'cors-sh',
        timeout: 8000,
        headers: {
          'Accept': 'text/html, */*',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        }
      }
    ];
    
    for (let proxyIndex = 0; proxyIndex < proxyServices.length; proxyIndex++) {
      const proxy = proxyServices[proxyIndex];
      
      try {
        console.log(`🌐 Fetching ${url} using ${proxy.type} (attempt ${retryCount + 1}/${maxRetries + 1}, proxy ${proxyIndex + 1}/${proxyServices.length})`);
        
        // Create timeout using AbortController
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
          controller.abort();
        }, proxy.timeout);
        
        const response = await fetch(proxy.url, {
          method: 'GET',
          headers: proxy.headers,
          signal: controller.signal,
        });
        
        clearTimeout(timeoutId);

        if (!response.ok) {
          console.warn(`⚠️ ${proxy.type} responded with ${response.status} for ${url}`);
          continue; // Try next proxy
        }

        let content = '';
        const contentType = response.headers.get('content-type') || '';
        
        try {
          if (proxy.type === 'allorigins' || contentType.includes('application/json')) {
            const data = await response.json();
            content = data.contents || data.data || data.body || '';
          } else {
            content = await response.text();
          }
        } catch (parseError) {
          console.warn(`⚠️ Failed to parse response from ${proxy.type} for ${url}`);
          content = await response.text();
        }
        
        if (!content || content.length < 50) {
          console.warn(`⚠️ Minimal content (${content.length} chars) from ${proxy.type} for ${url}`);
          continue; // Try next proxy
        }
        
        const emails = this.extractEmailsFromText(content);
        console.log(`✅ Extracted ${emails.length} emails from ${url} using ${proxy.type}`);
        return emails;
        
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        console.warn(`⚠️ ${proxy.type} failed for ${url}:`, errorMsg);
        continue; // Try next proxy
      }
    }
    
    // Retry with exponential backoff if all proxies failed
    if (retryCount < maxRetries) {
      const delay = Math.min(1000 * Math.pow(2, retryCount), 5000);
      console.log(`🔄 Retrying ${url} after ${delay}ms delay...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return this.extractEmailsFromUrl(url, retryCount + 1);
    }
    
    console.warn(`❌ All proxies and retries failed for ${url}`);
    return [];
  }

  /**
   * Extract emails from alternative URL patterns
   */
  static async extractEmailsFromAlternativeUrls(baseUrl: string): Promise<string[]> {
    const alternativePatterns = [
      '/contact',
      '/contact-us',
      '/about',
      '/about-us',
      '/team',
      '/staff',
      '/people',
      '/directory',
      '/support',
      '/help',
      '/info'
    ];
    
    const emails: string[] = [];
    const domain = new URL(baseUrl).origin;
    
    for (const pattern of alternativePatterns) {
      try {
        const alternativeUrl = `${domain}${pattern}`;
        const foundEmails = await this.extractEmailsFromUrl(alternativeUrl);
        emails.push(...foundEmails);
        
        if (emails.length > 0) {
          console.log(`✅ Found ${foundEmails.length} emails from alternative URL: ${alternativeUrl}`);
        }
      } catch (error) {
        // Silent fail for alternative URLs
      }
    }
    
    return [...new Set(emails)]; // Remove duplicates
  }

  /**
   * Deep extraction from search results with comprehensive fallbacks
   */
  static async extractEmailsFromSearchResultsDeep(searchResults: SerperResult[], onEmailFound?: (email: string) => void, onWebsiteVisited?: (website: string) => void): Promise<{emails: string[], visitedUrls: string[]}> {
    const allEmails: string[] = [];
    const visitedUrls: string[] = [];
    
    // Process URLs in optimized batches
    const batchSize = 4;
    const maxUrls = 12; // Increased from 8
    const urlsToProcess = searchResults.slice(0, maxUrls);
    
    for (let i = 0; i < urlsToProcess.length; i += batchSize) {
      const batch = urlsToProcess.slice(i, i + batchSize);
      
      const batchPromises = batch.map(async (result) => {
        const emails: string[] = [];
        
        try {
          // Extract from main URL
          const mainEmails = await this.extractEmailsFromUrl(result.link);
          emails.push(...mainEmails);
          visitedUrls.push(result.link);
          
          // Report website visit immediately
          if (onWebsiteVisited) {
            onWebsiteVisited(result.link);
          }
          
          // Report found emails immediately
          if (onEmailFound) {
            mainEmails.forEach(email => onEmailFound(email));
          }
          
          // If no emails found, try alternative URLs
          if (emails.length === 0) {
            const altEmails = await this.extractEmailsFromAlternativeUrls(result.link);
            emails.push(...altEmails);
            visitedUrls.push(`${result.link} (alternatives)`);
            
            // Report alternative website visits
            if (onWebsiteVisited) {
              onWebsiteVisited(`${result.link} (alternatives)`);
            }
            
            // Report alternative emails immediately
            if (onEmailFound) {
              altEmails.forEach(email => onEmailFound(email));
            }
          }
          
          return emails;
        } catch (error) {
          visitedUrls.push(`${result.link} (failed)`);
          
          // Report failed website visit
          if (onWebsiteVisited) {
            onWebsiteVisited(`${result.link} (failed)`);
          }
          
          return [];
        }
      });

      const batchResults = await Promise.all(batchPromises);
      batchResults.forEach(emails => allEmails.push(...emails));
      
      // Small delay between batches to avoid overwhelming servers
      if (i + batchSize < urlsToProcess.length) {
        await new Promise(resolve => setTimeout(resolve, 800));
      }
    }
    
    return {
      emails: [...new Set(allEmails)],
      visitedUrls
    };
  }

  /**
   * Wrapper to add timeout functionality to any promise
   */
  static async withTimeout<T>(promise: Promise<T>, timeoutMs: number, abortController?: AbortController): Promise<T> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (abortController) {
          abortController.abort();
        }
        reject(new Error('Operation timed out'));
      }, timeoutMs);

      promise
        .then(resolve)
        .catch(reject)
        .finally(() => clearTimeout(timeout));
    });
  }

  /**
   * Main function to extract emails for a company with optimized processing
   */
  static async extractEmailsForCompany(companyName: string, onEmailFound?: (email: string) => void, onWebsiteVisited?: (website: string) => void): Promise<EmailExtractionResult> {
    const abortController = new AbortController();
    
    try {
      return await this.withTimeout(
        this._extractEmailsForCompanyInternal(companyName, abortController, onEmailFound, onWebsiteVisited),
        10000, // 10 seconds timeout
        abortController
      );
    } catch (error) {
      if (error instanceof Error && error.message === 'Operation timed out') {
        return {
          success: false,
          emails: [],
          visitedWebsites: [],
          error: 'Timed out after 10 seconds',
        };
      }
      throw error;
    }
  }

  /**
   * Advanced internal extraction logic with comprehensive retry and fallback mechanisms
   */
  private static async _extractEmailsForCompanyInternal(companyName: string, abortController: AbortController, onEmailFound?: (email: string) => void, onWebsiteVisited?: (website: string) => void): Promise<EmailExtractionResult> {
    try {
      console.log(`🔍 Starting advanced email extraction for: ${companyName}`);
      
      // Step 1: Search for the company
      const searchResults = await this.searchCompany(companyName);
      
      if (searchResults.length === 0) {
        return {
          success: true,
          emails: [],
          visitedWebsites: [],
        };
      }

      // Step 2: Extract emails from search snippets first (fast and comprehensive)
      console.log(`📄 Extracting emails from ${searchResults.length} search result snippets...`);
      const snippetEmails = this.extractEmailsFromSnippets(searchResults);
      console.log(`✅ Found ${snippetEmails.length} emails from search snippets`);
      
      // Report found emails immediately
      if (onEmailFound) {
        snippetEmails.forEach(email => onEmailFound(email));
      }
      
      // Step 3: Deep extraction from websites with comprehensive fallbacks
      console.log(`🌐 Starting deep website extraction...`);
      const deepExtractionResult = await this.extractEmailsFromSearchResultsDeep(searchResults, onEmailFound, onWebsiteVisited);
      
      // Combine all email sources
      const allEmails = [...snippetEmails, ...deepExtractionResult.emails];
      const visitedWebsites = [...deepExtractionResult.visitedUrls];
      
      // Deduplicate emails
      const uniqueEmails = [...new Set(allEmails)];
      console.log(`✅ Total unique emails found: ${uniqueEmails.length}`);
      
      // Step 4: Advanced retry logic if no emails found
      if (uniqueEmails.length === 0) {
        console.log(`🔄 No emails found for ${companyName}, trying advanced retry strategies...`);
        
        // Try alternative search queries
        const alternativeQueries = [
          `"${companyName}" contact email`,
          `"${companyName}" "email address"`,
          `"${companyName}" "customer service" email`,
          `"${companyName}" support contact`,
          `"${companyName}" info@ OR contact@ OR admin@ OR sales@`
        ];
        
        for (const query of alternativeQueries) {
          if (abortController.signal.aborted) break;
          
          try {
            console.log(`🔍 Trying alternative search: ${query}`);
            const apiKey = ApiKeyManager.getBalancedApiKey();
            const altResponse = await fetch(SERPER_API_URL, {
              method: 'POST',
              headers: {
                'X-API-KEY': apiKey,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                q: query,
                num: 10,
              }),
            });
            
            if (altResponse.ok) {
              const altData: SerperResponse = await altResponse.json();
              const altResults = altData.organic || [];
              
              // Extract from alternative search snippets
              const altSnippetEmails = this.extractEmailsFromSnippets(altResults);
              allEmails.push(...altSnippetEmails);
              
              // Try to extract from top 3 alternative URLs
              const topAltUrls = altResults.slice(0, 3);
              for (const result of topAltUrls) {
                if (abortController.signal.aborted) break;
                
                try {
                  const urlEmails = await this.extractEmailsFromUrl(result.link);
                  allEmails.push(...urlEmails);
                  visitedWebsites.push(`${result.link} (alternative search)`);
                  
                  // Report found emails immediately
                  if (onEmailFound) {
                    urlEmails.forEach(email => onEmailFound(email));
                  }
                  
                  if (urlEmails.length > 0) {
                    console.log(`✅ Found ${urlEmails.length} emails from alternative search URL: ${result.link}`);
                    break; // Stop if we found emails
                  }
                } catch (error) {
                  visitedWebsites.push(`${result.link} (alternative search - failed)`);
                }
              }
              
              // If we found emails, stop trying alternative queries
              const currentUniqueEmails = [...new Set(allEmails)];
              if (currentUniqueEmails.length > 0) {
                console.log(`✅ Alternative search successful! Found ${currentUniqueEmails.length} emails`);
                break;
              }
            }
          } catch (error) {
            console.warn(`⚠️ Alternative query failed: ${query}`, error);
          }
          
          // Small delay between alternative queries
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
        
        // Final attempt: Try to extract from domain variations if we have any URL
        if (allEmails.length === 0 && searchResults.length > 0) {
          console.log(`🔄 Final attempt: trying domain variations...`);
          
          for (const result of searchResults.slice(0, 3)) {
            if (abortController.signal.aborted) break;
            
            try {
              const domain = new URL(result.link).origin;
              const domainVariations = [
                `${domain}/contact`,
                `${domain}/contact-us`,
                `${domain}/about`,
                `${domain}/team`,
                `${domain}/support`
              ];
              
              for (const variation of domainVariations) {
                try {
                  const variationEmails = await this.extractEmailsFromUrl(variation);
                  if (variationEmails.length > 0) {
                    allEmails.push(...variationEmails);
                    visitedWebsites.push(`${variation} (domain variation)`);
                    
                    // Report found emails immediately
                    if (onEmailFound) {
                      variationEmails.forEach(email => onEmailFound(email));
                    }
                    
                    console.log(`✅ Found ${variationEmails.length} emails from domain variation: ${variation}`);
                    break; // Stop if we found emails
                  }
                } catch (error) {
                  // Silent fail for domain variations
                }
              }
              
              if (allEmails.length > 0) break; // Stop if we found emails
            } catch (error) {
              // Silent fail for domain parsing
            }
          }
        }
      }
      
      // Final deduplication
      const finalUniqueEmails = [...new Set(allEmails)];
      
      console.log(`🎯 Final result for ${companyName}: ${finalUniqueEmails.length} unique emails, ${visitedWebsites.length} websites visited`);

      return {
        success: true,
        emails: finalUniqueEmails,
        visitedWebsites,
      };
    } catch (error) {
      console.error(`❌ Error extracting emails for ${companyName}:`, error);
      return {
        success: false,
        emails: [],
        visitedWebsites: [],
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  /**
   * Extract emails from search result snippets (faster alternative)
   */
  static extractEmailsFromSnippets(searchResults: SerperResult[]): string[] {
    const allText = searchResults
      .map(result => `${result.title} ${result.snippet}`)
      .join(' ');
    
    return this.extractEmailsFromText(allText);
  }

  /**
   * Fast extraction that only looks at snippets (for rate limiting scenarios)
   */
  static async extractEmailsForCompanyFast(companyName: string): Promise<EmailExtractionResult> {
    try {
      console.log(`Starting fast email extraction for: ${companyName}`);
      
      const searchResults = await this.searchCompany(companyName);
      
      if (searchResults.length === 0) {
        return {
          success: true,
          emails: [],
          visitedWebsites: [],
        };
      }

      // Extract emails from snippets only
      const emails = this.extractEmailsFromSnippets(searchResults);

      return {
        success: true,
        emails,
        visitedWebsites: ['Search snippets only'],
      };
    } catch (error) {
      console.error(`Error in fast extraction for ${companyName}:`, error);
      return {
        success: false,
        emails: [],
        visitedWebsites: [],
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}
