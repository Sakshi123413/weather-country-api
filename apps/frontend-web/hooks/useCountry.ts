'use client';

import { useState, useCallback } from 'react';
import { countryApi, CountryData } from '@/lib/api';

interface UseCountryReturn {
  countryData: CountryData | null;
  loading: boolean;
  error: string | null;
  fetchCountry: (name: string) => Promise<void>;
  clearData: () => void;
}

export function useCountry(): UseCountryReturn {
  const [countryData, setCountryData] = useState<CountryData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCountry = useCallback(async (name: string) => {
    setLoading(true);
    setError(null);
    setCountryData(null);

    try {
      const data = await countryApi.getCountry(name);
      setCountryData(data);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch country data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearData = useCallback(() => {
    setCountryData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    countryData,
    loading,
    error,
    fetchCountry,
    clearData,
  };
}
