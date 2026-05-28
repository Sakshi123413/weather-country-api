'use client';

import Navbar from '@/components/Navbar';
import WeatherCard from '@/components/WeatherCard';
import CountryCard from '@/components/CountryCard';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <WeatherCard />
          <CountryCard />
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
