
import React, { useState } from 'react';
import { CartItem, CustomerData } from '@/pages/Index';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CheckoutFormProps {
  cart: CartItem[];
  total: number;
  onSubmit: (data: CustomerData) => void;
  onBack: () => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({
  cart,
  total,
  onSubmit,
  onBack
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          
          // Use reverse geocoding to get address (simplified for demo)
          setFormData(prev => ({
            ...prev,
            address: prev.address || `Koordinat: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
          }));
          
          setIsLoading(false);
          toast({
            title: "Lokasi berhasil dideteksi",
            description: "Koordinat telah ditambahkan ke alamat",
          });
        },
        (error) => {
          setIsLoading(false);
          toast({
            title: "Gagal mengakses lokasi",
            description: "Silakan masukkan alamat secara manual",
            variant: "destructive"
          });
        }
      );
    } else {
      toast({
        title: "Geolocation tidak didukung",
        description: "Browser Anda tidak mendukung geolocation",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.address) {
      toast({
        title: "Data tidak lengkap",
        description: "Mohon lengkapi semua field yang wajib diisi",
        variant: "destructive"
      });
      return;
    }

    if (!/^[\d\+\-\s]+$/.test(formData.phone)) {
      toast({
        title: "Nomor telepon tidak valid",
        description: "Mohon masukkan nomor telepon yang benar",
        variant: "destructive"
      });
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-restaurant-light to-white">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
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
            <h1 className="text-2xl font-bold text-gradient">Checkout Pesanan</h1>
          </div>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan Pesanan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={`${item.id}-${JSON.stringify(item.customizations)}`} className="flex justify-between items-center">
                    <div className="flex-1">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-500 ml-2">x{item.quantity}</span>
                      {item.customizations && item.customizations.length > 0 && (
                        <div className="text-xs text-restaurant-primary">
                          + {item.customizations.join(', ')}
                        </div>
                      )}
                    </div>
                    <span className="font-semibold">
                      Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total Pembayaran:</span>
                <span className="text-restaurant-primary">
                  Rp {total.toLocaleString('id-ID')}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Customer Information Form */}
          <Card>
            <CardHeader>
              <CardTitle>Data Pelanggan</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Nomor WhatsApp *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="08xxxxxxxxxx atau +62xxxxxxxxxx"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                  <p className="text-xs text-gray-500">
                    Nomor ini akan digunakan untuk konfirmasi pesanan
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Alamat Pengiriman *</Label>
                  <div className="flex gap-2">
                    <Input
                      id="address"
                      type="text"
                      placeholder="Jl. Contoh No. 123, Kelurahan, Kecamatan, Kota"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      required
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGetLocation}
                      disabled={isLoading}
                      className="whitespace-nowrap"
                    >
                      <MapPin className="w-4 h-4 mr-1" />
                      {isLoading ? 'Mencari...' : 'Lokasi'}
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Alamat lengkap untuk memudahkan pengiriman
                  </p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">
                    📱 Informasi Pemesanan
                  </h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Pesanan akan dikirim ke WhatsApp restoran</li>
                    <li>• Staff akan menghubungi untuk konfirmasi</li>
                    <li>• Pembayaran bisa cash on delivery atau transfer</li>
                    <li>• Lokasi Anda akan dilacak untuk memudahkan pengiriman</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="w-full gradient-primary text-white hover:opacity-90 transition-opacity"
                  size="lg"
                >
                  Kirim Pesanan via WhatsApp 📱
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
