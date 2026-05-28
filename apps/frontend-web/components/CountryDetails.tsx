'use client';

import { motion } from 'framer-motion';
import { MapPin, Users, Globe2, Languages, Coins, Calendar, Expand } from 'lucide-react';
import { CountryData } from '@/lib/api';

interface CountryDetailsProps {
  data: CountryData;
}

export default function CountryDetails({ data }: CountryDetailsProps) {
  const languages = Object.values(data.languages || {}).join(', ');
  const currencies = Object.values(data.currencies || {})
    .map((c) => `${c.name} (${c.symbol})`)
    .join(', ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Flag and Name */}
      <div className="text-center space-y-3">
        <div className="text-8xl animate-float">{data.flag}</div>
        <h3 className="text-3xl font-bold text-white">{data.name.common}</h3>
        <p className="text-white/60 italic">{data.name.official}</p>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.capitals && data.capitals.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-4 space-y-2"
          >
            <MapPin className="w-6 h-6 text-red-400" />
            <p className="text-white/60 text-sm">Capital</p>
            <p className="text-xl font-bold text-white">{data.capitals.join(', ')}</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4 space-y-2"
        >
          <Users className="w-6 h-6 text-green-400" />
          <p className="text-white/60 text-sm">Population</p>
          <p className="text-xl font-bold text-white">{data.population.toLocaleString()}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4 space-y-2"
        >
          <Globe2 className="w-6 h-6 text-blue-400" />
          <p className="text-white/60 text-sm">Region</p>
          <p className="text-lg font-semibold text-white">
            {data.region}
            {data.subregion && <span className="text-white/60"> - {data.subregion}</span>}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4 space-y-2"
        >
          <Languages className="w-6 h-6 text-yellow-400" />
          <p className="text-white/60 text-sm">Languages</p>
          <p className="text-lg font-semibold text-white">{languages}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-4 space-y-2"
        >
          <Coins className="w-6 h-6 text-amber-400" />
          <p className="text-white/60 text-sm">Currency</p>
          <p className="text-lg font-semibold text-white">{currencies}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-4 space-y-2"
        >
          <Expand className="w-6 h-6 text-orange-400" />
          <p className="text-white/60 text-sm">Area</p>
          <p className="text-xl font-bold text-white">{data.area.toLocaleString()} km²</p>
        </motion.div>

        {data.timezones && data.timezones.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card p-4 space-y-2 md:col-span-2"
          >
            <Calendar className="w-6 h-6 text-purple-400" />
            <p className="text-white/60 text-sm">Timezones</p>
            <p className="text-lg font-semibold text-white">{data.timezones.join(', ')}</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
