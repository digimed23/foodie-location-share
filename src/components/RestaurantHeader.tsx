
import React from 'react';
import { MapPin, Search } from 'lucide-react';

export const RestaurantHeader = () => {
  return (
    <header className="gradient-primary text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              🍽️ Warung Nusantara
            </h1>
            <p className="text-lg opacity-90">
              Cita Rasa Asli Indonesia, Pesan Online via WhatsApp
            </p>
            <div className="flex items-center justify-center md:justify-start gap-2 mt-2 text-sm opacity-75">
              <MapPin className="w-4 h-4" />
              <span>Jl. Merdeka No. 123, Jakarta Pusat</span>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold">⭐ 4.8</div>
              <div className="text-sm opacity-75">1,234+ reviews</div>
            </div>
            <div className="text-center">
              <div className="text-sm opacity-75">Waktu Buka</div>
              <div className="font-semibold">08:00 - 22:00</div>
            </div>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="mt-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari menu favorit..."
              className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-restaurant-accent focus:outline-none"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
