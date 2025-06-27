
import React, { useEffect, useRef, useState } from 'react';
import { CustomerData } from '@/pages/Index';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, MapPin, Clock, CheckCircle } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface LocationTrackerProps {
  customerData: CustomerData;
  orderTotal: number;
  onBack: () => void;
}

export const LocationTracker: React.FC<LocationTrackerProps> = ({
  customerData,
  orderTotal,
  onBack
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const [deliveryStatus, setDeliveryStatus] = useState('confirmed');
  const [estimatedTime, setEstimatedTime] = useState(45);

  const statusSteps = [
    { id: 'confirmed', label: 'Pesanan Dikonfirmasi', icon: '✅' },
    { id: 'preparing', label: 'Sedang Dimasak', icon: '👨‍🍳' },
    { id: 'ready', label: 'Siap Diantar', icon: '📦' },
    { id: 'delivery', label: 'Dalam Perjalanan', icon: '🛵' },
    { id: 'delivered', label: 'Pesanan Tiba', icon: '🎉' }
  ];

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map
    map.current = L.map(mapContainer.current).setView([-6.2088, 106.8456], 13);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map.current);

    // Restaurant location (example)
    const restaurantLocation = L.latLng(-6.2088, 106.8456);
    L.marker(restaurantLocation)
      .addTo(map.current)
      .bindPopup('🍽️ Warung Nusantara<br/>Jl. Merdeka No. 123')
      .openPopup();

    // Customer location (if available)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        const customerLocation = L.latLng(latitude, longitude);
        
        L.marker(customerLocation)
          .addTo(map.current!)
          .bindPopup(`📍 Lokasi Pengiriman<br/>${customerData.name}`);

        // Draw route line
        const routeLine = L.polyline([restaurantLocation, customerLocation], {
          color: '#FF6B35',
          weight: 4,
          opacity: 0.7
        }).addTo(map.current!);

        // Fit map to show both markers
        map.current!.fitBounds(routeLine.getBounds(), { padding: [20, 20] });
      });
    }

    // Simulate status updates
    const statusInterval = setInterval(() => {
      setDeliveryStatus(currentStatus => {
        const currentIndex = statusSteps.findIndex(step => step.id === currentStatus);
        if (currentIndex < statusSteps.length - 1) {
          return statusSteps[currentIndex + 1].id;
        }
        return currentStatus;
      });
    }, 10000); // Change status every 10 seconds for demo

    // Simulate countdown
    const timeInterval = setInterval(() => {
      setEstimatedTime(prev => Math.max(0, prev - 1));
    }, 60000); // Decrease every minute

    return () => {
      clearInterval(statusInterval);
      clearInterval(timeInterval);
      map.current?.remove();
    };
  }, []);

  const getCurrentStatusIndex = () => {
    return statusSteps.findIndex(step => step.id === deliveryStatus);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-restaurant-light to-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={onBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
            <h1 className="text-2xl font-bold text-gradient">Tracking Pesanan</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Order Status */}
            <div className="space-y-6">
              {/* Order Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Pesanan Berhasil Dikirim
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Total Pesanan:</span>
                    <span className="font-bold text-restaurant-primary">
                      Rp {orderTotal.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Nama Pemesan:</span>
                    <span className="font-semibold">{customerData.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Nomor WhatsApp:</span>
                    <span className="font-semibold">{customerData.phone}</span>
                  </div>
                  <div className="flex items-start justify-between">
                    <span>Alamat Pengiriman:</span>
                    <span className="font-semibold text-right max-w-xs">
                      {customerData.address}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Estimated Time */}
              <Card>
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-restaurant-primary" />
                  <h3 className="text-xl font-bold mb-1">Estimasi Waktu</h3>
                  <div className="text-3xl font-bold text-restaurant-primary mb-2">
                    {estimatedTime} menit
                  </div>
                  <p className="text-sm text-gray-600">
                    Pesanan Anda sedang dalam proses
                  </p>
                </CardContent>
              </Card>

              {/* Status Steps */}
              <Card>
                <CardHeader>
                  <CardTitle>Status Pesanan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {statusSteps.map((step, index) => {
                      const isActive = index <= getCurrentStatusIndex();
                      const isCurrent = step.id === deliveryStatus;
                      
                      return (
                        <div
                          key={step.id}
                          className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                            isActive
                              ? isCurrent
                                ? 'bg-restaurant-primary text-white animate-pulse'
                                : 'bg-green-50 text-green-800'
                              : 'bg-gray-50 text-gray-500'
                          }`}
                        >
                          <div className={`text-2xl ${isCurrent ? 'animate-bounce' : ''}`}>
                            {step.icon}
                          </div>
                          <div className="flex-1">
                            <span className="font-semibold">{step.label}</span>
                            {isCurrent && (
                              <div className="text-sm opacity-90">Sedang berlangsung...</div>
                            )}
                          </div>
                          {isActive && (
                            <CheckCircle className="w-5 h-5" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Peta Pengiriman
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div
                    ref={mapContainer}
                    className="w-full h-96 rounded-b-lg"
                    style={{ minHeight: '400px' }}
                  />
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Butuh Bantuan?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">📱</div>
                    <div>
                      <div className="font-semibold">WhatsApp Restoran</div>
                      <div className="text-sm text-gray-600">+62 812-3456-7890</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">⏰</div>
                    <div>
                      <div className="font-semibold">Jam Operasional</div>
                      <div className="text-sm text-gray-600">08:00 - 22:00 WIB</div>
                    </div>
                  </div>
                  <Button
                    className="w-full gradient-primary text-white"
                    onClick={() => window.open('https://wa.me/6281234567890', '_blank')}
                  >
                    Hubungi via WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
