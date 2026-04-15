// API Configuration
// Store API keys securely - NEVER commit these to version control

export interface ApiConfig {
  openai: {
    apiKey: string;
    model: string;
    endpoint: string;
  };
  meaningCloud: {
    apiKey: string;
    endpoint: string;
  };
}

// Get API configuration from localStorage
export const getApiConfig = (): ApiConfig | null => {
  try {
    const config = localStorage.getItem('apiConfig');
    return config ? JSON.parse(config) : null;
  } catch {
    return null;
  }
};

// Save API configuration to localStorage
export const saveApiConfig = (config: ApiConfig): void => {
  localStorage.setItem('apiConfig', JSON.stringify(config));
};

// Check if APIs are configured
export const isApiConfigured = (): boolean => {
  const config = getApiConfig();
  return !!(config?.openai?.apiKey && config?.meaningCloud?.apiKey);
};

// Default configuration
export const getDefaultConfig = (): ApiConfig => ({
  openai: {
    apiKey: '',
    model: 'gpt-4o-mini',
    endpoint: 'https://api.openai.com/v1/chat/completions',
  },
  meaningCloud: {
    apiKey: '',
    endpoint: 'https://api.meaningcloud.com/sentiment-2.1',
  },
});
