import axios, { AxiosError } from 'axios';
import { logApiCall } from './logger';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Weather API Response Interfaces
export interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  description: string;
  latitude: number;
  longitude: number;
}

export interface WeatherResponse {
  success: boolean;
  data: WeatherData;
  message?: string;
}

// Country API Response Interfaces
export interface CountryName {
  common: string;
  official: string;
}

export interface CountryCurrency {
  name: string;
  symbol: string;
}

export interface CountryData {
  name: CountryName;
  capitals: string[];
  population: number;
  region: string;
  subregion: string;
  languages: Record<string, string>;
  currencies: Record<string, CountryCurrency>;
  area: number;
  timezones: string[];
  flag: string;
}

// Error handling utility
const handleApiError = (error: unknown, context: string): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    
    if (axiosError.response) {
      const status = axiosError.response.status;
      const message = axiosError.response.data?.message;
      
      switch (status) {
        case 404:
          return context === 'weather' 
            ? 'City not found. Please check the spelling and try again.'
            : 'Country not found. Please check the spelling and try again.';
        case 400:
          return message || `Invalid request. Please provide a valid ${context}.`;
        case 500:
          return `Server error. Please try again later.`;
        default:
          return message || `Failed to fetch ${context} data. Please try again.`;
      }
    } else if (axiosError.request) {
      return `Unable to connect to server. Please ensure the backend is running.`;
    } else {
      return `An unexpected error occurred. Please try again.`;
    }
  }
  
  return 'An unexpected error occurred. Please try again.';
};

// Weather API Service
export const weatherApi = {
  getWeather: async (city: string): Promise<WeatherData> => {
    const startTime = Date.now();
    const url = `/weather?city=${city}`;
    
    logApiCall.request('GET', url);
    
    try {
      const response = await apiClient.get<WeatherData>('/weather', {
        params: { city },
      });
      
      logApiCall.success('GET', url, Date.now() - startTime, response.status);
      return response.data;
    } catch (error) {
      logApiCall.error('GET', url, error, Date.now() - startTime);
      throw new Error(handleApiError(error, 'weather'));
    }
  },
};

// Country API Service
export const countryApi = {
  getCountry: async (name: string): Promise<CountryData> => {
    const startTime = Date.now();
    const url = `/country/${name}`;
    
    logApiCall.request('GET', url);
    
    try {
      const response = await apiClient.get<CountryData[]>(`/country/${name}`);
      const data = response.data;
      
      // Backend returns an array, take the first match
      if (data && data.length > 0) {
        logApiCall.success('GET', url, Date.now() - startTime, response.status);
        return data[0];
      }
      
      throw new Error('Country not found. Please check the spelling and try again.');
    } catch (error) {
      logApiCall.error('GET', url, error, Date.now() - startTime);
      
      // If it's already our error, rethrow it
      if (error instanceof Error && error.message.includes('Country not found')) {
        throw error;
      }
      throw new Error(handleApiError(error, 'country'));
    }
  },
};
