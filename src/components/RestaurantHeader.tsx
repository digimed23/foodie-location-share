
import React from 'react';
import { MapPin, Clock, Star, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const RestaurantHeader = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-restaurant-primary via-restaurant-secondary to-restaurant-accent opacity-90"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/5 rounded-full blur-lg"></div>
      
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main Title */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <span className="text-4xl">🍽️</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Warung Nusantara
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl mb-6 opacity-90 font-light">
              Cita Rasa Asli Indonesia
            </p>
            <p className="text-lg md:text-xl opacity-75 max-w-2xl mx-auto">
              Nikmati kelezatan masakan tradisional Indonesia dengan resep turun temurun. 
              Pesan online via WhatsApp untuk kemudahan Anda.
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-300" />
                </div>
              </div>
              <div className="text-3xl font-bold mb-2">4.8</div>
              <div className="text-sm opacity-75">1,234+ Reviews</div>
            </div>

            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
              </div>
              <div className="text-lg font-semibold mb-2">08:00 - 22:00</div>
              <div className="text-sm opacity-75">Buka Setiap Hari</div>
            </div>

            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6" />
                </div>
              </div>
              <div className="text-lg font-semibold mb-2">30-45 Menit</div>
              <div className="text-sm opacity-75">Pengiriman Cepat</div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center gap-2 text-lg opacity-90 mb-8">
            <MapPin className="w-5 h-5" />
            <span>Jl. Merdeka No. 123, Jakarta Pusat</span>
          </div>

          {/* Call to Action */}
          <div className="space-y-4">
            <Button
              onClick={scrollToMenu}
              size="lg"
              className="bg-white text-restaurant-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Lihat Menu Kami 🍽️
            </Button>
            <p className="text-sm opacity-75">
              💡 Tidak perlu daftar untuk memesan - langsung via WhatsApp!
            </p>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 md:h-20">
          <path d="M1200 120L0 16.48V120z" fill="white"></path>
        </svg>
      </div>
    </header>
  );
};
