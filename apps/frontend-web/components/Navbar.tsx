'use client';

import { CloudSun, Globe } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center gap-3">
          <div className="flex items-center gap-2">
            <CloudSun className="w-8 h-8 text-purple-400" />
            <Globe className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Weather & Country Explorer
          </h1>
        </div>
      </div>
    </nav>
  );
}
