'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import SearchBar from './SearchBar';
import LoadingSpinner from './LoadingSpinner';
import CountryDetails from './CountryDetails';
import { useCountry } from '@/hooks/useCountry';

export default function CountryCard() {
  const { countryData, loading, error, fetchCountry } = useCountry();

  const handleSearch = (name: string) => {
    fetchCountry(name);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-8 space-y-6"
    >
      {/* Header */}
      <div className="text-center space-y-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          <Globe className="w-20 h-20 mx-auto text-blue-400" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white">Country Explorer</h2>
        <p className="text-white/60">Discover detailed information about any country</p>
      </div>

      {/* Search */}
      <SearchBar
        placeholder="Enter country name (e.g., France, Japan, Brazil)"
        onSearch={handleSearch}
        loading={loading}
      />

      {/* Loading State */}
      {loading && <LoadingSpinner />}

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-4 bg-red-500/20 border-red-500/50"
        >
          <p className="text-red-300 text-center">{error}</p>
        </motion.div>
      )}

      {/* Country Details */}
      {countryData && <CountryDetails data={countryData} />}
    </motion.div>
  );
}
