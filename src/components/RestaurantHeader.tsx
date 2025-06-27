
import React from 'react';
import { MapPin } from 'lucide-react';

export const RestaurantHeader = () => {
  return (
    <header className="gradient-primary text-white shadow-lg">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            🍽️ Warung Nusantara
          </h1>
          <p className="text-xl md:text-2xl mb-4 opacity-90">
            Cita Rasa Asli Indonesia, Pesan Online via WhatsApp
          </p>
          <div className="flex items-center justify-center gap-2 text-lg opacity-75 mb-6">
            <MapPin className="w-5 h-5" />
            <span>Jl. Merdeka No. 123, Jakarta Pusat</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 min-w-[150px]">
              <div className="text-3xl font-bold">⭐ 4.8</div>
              <div className="text-sm opacity-75">1,234+ reviews</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 min-w-[150px]">
              <div className="text-sm opacity-75">Waktu Buka</div>
              <div className="text-xl font-semibold">08:00 - 22:00</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 min-w-[150px]">
              <div className="text-sm opacity-75">Pengiriman</div>
              <div className="text-xl font-semibold">30-45 menit</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
