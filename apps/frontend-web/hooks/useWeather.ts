'use client';

import { useState, useCallback } from 'react';
import { weatherApi, WeatherData } from '@/lib/api';

interface UseWeatherReturn {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  fetchWeather: (city: string) => Promise<void>;
  clearData: () => void;
}

export function useWeather(): UseWeatherReturn {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const data = await weatherApi.getWeather(city);
      setWeatherData(data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearData = useCallback(() => {
    setWeatherData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    weatherData,
    loading,
    error,
    fetchWeather,
    clearData,
  };
}
