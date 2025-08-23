// Utility to set up default API keys
interface ApiKey {
  id: string;
  key: string;
  label: string;
  isActive: boolean;
}

export const setupDefaultApiKeys = () => {
  const existingKeys = localStorage.getItem('serper-api-keys');
  
  // Only set up if no keys exist
  if (!existingKeys) {
    const defaultKeys: ApiKey[] = [
      { id: '1', key: 'f0eb7aaa979d355a2d9b9d654f0c063f760a5e13', label: 'Primary API Key', isActive: true },
    ];
    
    localStorage.setItem('serper-api-keys', JSON.stringify(defaultKeys));
    return true; // Keys were set up
  }
  
  return false; // Keys already existed
};