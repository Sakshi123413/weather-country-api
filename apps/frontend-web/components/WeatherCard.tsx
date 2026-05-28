'use client';

import { motion } from 'framer-motion';
import { CloudSun } from 'lucide-react';
import SearchBar from './SearchBar';
import LoadingSpinner from './LoadingSpinner';
import WeatherDetails from './WeatherDetails';
import { useWeather } from '@/hooks/useWeather';

export default function WeatherCard() {
  const { weatherData, loading, error, fetchWeather } = useWeather();

  const handleSearch = (city: string) => {
    fetchWeather(city);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-8 space-y-6"
    >
      {/* Header */}
      <div className="text-center space-y-4">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="inline-block"
        >
          <CloudSun className="w-20 h-20 mx-auto text-yellow-400" />
        </motion.div>
        <h2 className="text-3xl font-bold text-white">Weather Forecast</h2>
        <p className="text-white/60">Get real-time weather information for any city</p>
      </div>

      {/* Search */}
      <SearchBar
        placeholder="Enter city name (e.g., London, Paris, Tokyo)"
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

      {/* Weather Details */}
      {weatherData && <WeatherDetails data={weatherData} />}
    </motion.div>
  );
}
