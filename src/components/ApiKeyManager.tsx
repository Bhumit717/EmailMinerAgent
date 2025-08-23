import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, Key, CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ApiKey {
  id: string;
  key: string;
  label: string;
  isActive: boolean;
  credits?: number;
}

const ApiKeyManager = () => {
  const { toast } = useToast();
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [newKey, setNewKey] = useState('');
  const [newLabel, setNewLabel] = useState('');

  useEffect(() => {
    const savedKeys = localStorage.getItem('serper-api-keys');
    if (savedKeys) {
      setApiKeys(JSON.parse(savedKeys));
    }
  }, []);

  const saveApiKeys = (keys: ApiKey[]) => {
    localStorage.setItem('serper-api-keys', JSON.stringify(keys));
    setApiKeys(keys);
  };

  const addApiKey = () => {
    if (!newKey.trim() || !newLabel.trim()) {
      toast({
        title: "Invalid input",
        description: "Please enter both API key and label",
        variant: "destructive",
      });
      return;
    }

    const newApiKey: ApiKey = {
      id: Date.now().toString(),
      key: newKey.trim(),
      label: newLabel.trim(),
      isActive: true,
    };

    const updatedKeys = [...apiKeys, newApiKey];
    saveApiKeys(updatedKeys);
    setNewKey('');
    setNewLabel('');

    toast({
      title: "API key added",
      description: "New API key has been added successfully",
    });
  };

  const removeApiKey = (id: string) => {
    const updatedKeys = apiKeys.filter(key => key.id !== id);
    saveApiKeys(updatedKeys);

    toast({
      title: "API key removed",
      description: "API key has been removed successfully",
    });
  };

  const toggleApiKey = (id: string) => {
    const updatedKeys = apiKeys.map(key => 
      key.id === id ? { ...key, isActive: !key.isActive } : key
    );
    saveApiKeys(updatedKeys);
  };

  const clearAllAndAddNewKeys = () => {
    const newApiKeys: ApiKey[] = [
      { id: '1', key: 'f0eb7aaa979d355a2d9b9d654f0c063f760a5e13', label: 'Primary API Key', isActive: true },
    ];
    
    saveApiKeys(newApiKeys);
    
    toast({
      title: "API keys updated",
      description: "All old keys removed and primary key added successfully",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to Email Extractor
        </Link>
        
        <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-4">
          API Key Management
        </h1>
        <p className="text-xl text-muted-foreground">
          Manage your Serper.dev API keys for email extraction
        </p>
      </div>

      {/* Add New API Key */}
      <Card className="mb-8 shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-primary" />
            Add New API Key
          </CardTitle>
          <CardDescription>
            Add a new Serper.dev API key to enable email extraction
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">API Key</label>
              <Input
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                placeholder="Enter your Serper.dev API key"
                type="password"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Label</label>
              <Input
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="e.g., Main Account, Backup Key"
              />
            </div>
          </div>
          <Button onClick={addApiKey} className="w-full md:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Add API Key
          </Button>
        </CardContent>
      </Card>

      {/* Quick Setup */}
      <Card className="mb-8 shadow-card border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Key className="h-5 w-5" />
            Quick Setup
          </CardTitle>
          <CardDescription>
            Replace all keys with the primary API key
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={clearAllAndAddNewKeys} variant="outline" className="w-full">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All & Add Primary Key
          </Button>
        </CardContent>
      </Card>

      {/* API Keys List */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5 text-primary" />
            Your API Keys ({apiKeys.length})
          </CardTitle>
          <CardDescription>
            Manage your Serper.dev API keys. Keys are used in order and automatically switched on failure.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {apiKeys.length === 0 ? (
            <div className="text-center py-8">
              <Key className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No API keys added yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Add your first Serper.dev API key to start extracting emails
              </p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Label</TableHead>
                    <TableHead>API Key</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {apiKeys.map((apiKey) => (
                    <TableRow key={apiKey.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {apiKey.isActive ? (
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          ) : (
                            <XCircle className="h-4 w-4 text-muted-foreground" />
                          )}
                          <Badge variant={apiKey.isActive ? "success" : "secondary"}>
                            {apiKey.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{apiKey.label}</TableCell>
                      <TableCell>
                        <code className="text-sm bg-muted px-2 py-1 rounded">
                          {apiKey.key.substring(0, 8)}...{apiKey.key.substring(apiKey.key.length - 4)}
                        </code>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleApiKey(apiKey.id)}
                          >
                            {apiKey.isActive ? "Deactivate" : "Activate"}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeApiKey(apiKey.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info */}
      <Card className="mt-6 bg-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Key className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-primary mb-2">How it works</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• API keys are used in the order they appear in the list</li>
                <li>• If one key fails or runs out of credits, the system automatically switches to the next active key</li>
                <li>• You can deactivate keys temporarily without deleting them</li>
                <li>• Get your API keys from <a href="https://serper.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">serper.dev</a></li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ApiKeyManager;