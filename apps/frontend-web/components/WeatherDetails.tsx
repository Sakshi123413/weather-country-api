'use client';

import { motion } from 'framer-motion';
import { Droplets, Wind, MapPin } from 'lucide-react';
import { WeatherData } from '@/lib/api';

interface WeatherDetailsProps {
  data: WeatherData;
}

export default function WeatherDetails({ data }: WeatherDetailsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* City and Temperature */}
      <div className="text-center space-y-2">
        <h3 className="text-3xl font-bold text-white">{data.city}</h3>
        <div className="text-7xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          {data.temperature}°C
        </div>
        <p className="text-xl text-white/80 capitalize">{data.description}</p>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 space-y-2"
        >
          <Droplets className="w-6 h-6 text-blue-400" />
          <p className="text-white/60 text-sm">Humidity</p>
          <p className="text-2xl font-bold text-white">{data.humidity}%</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4 space-y-2"
        >
          <Wind className="w-6 h-6 text-cyan-400" />
          <p className="text-white/60 text-sm">Wind Speed</p>
          <p className="text-2xl font-bold text-white">{data.windSpeed} km/h</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4 space-y-2 col-span-2"
        >
          <MapPin className="w-6 h-6 text-purple-400" />
          <p className="text-white/60 text-sm">Coordinates</p>
          <p className="text-lg font-semibold text-white">
            {data.latitude.toFixed(4)}, {data.longitude.toFixed(4)}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
