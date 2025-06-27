
import React, { useState } from 'react';
import { MenuItem } from '@/data/menuData';
import { CartItem } from '@/pages/Index';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onAddToCart }) => {
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [showCustomization, setShowCustomization] = useState(false);
  const { toast } = useToast();

  const handleCustomizationChange = (customization: string, isChecked: boolean) => {
    if (isChecked) {
      setSelectedCustomizations(prev => [...prev, customization]);
    } else {
      setSelectedCustomizations(prev => prev.filter(c => c !== customization));
    }
  };

  const handleAddToCart = () => {
    const cartItem: Omit<CartItem, 'quantity'> = {
      id: item.id,
      name: item.name,
      price: item.price,
      customizations: selectedCustomizations,
      notes: notes || undefined,
      image: item.image
    };

    onAddToCart(cartItem);
    
    toast({
      title: "Berhasil ditambahkan!",
      description: `${item.name} telah ditambahkan ke keranjang`,
    });

    // Reset customizations
    setSelectedCustomizations([]);
    setNotes('');
    setShowCustomization(false);
  };

  return (
    <Card className="card-hover overflow-hidden animate-fade-in">
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover"
        />
        {item.popular && (
          <Badge className="absolute top-2 left-2 gradient-primary text-white border-0">
            ⭐ Populer
          </Badge>
        )}
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
          <span className="text-lg font-bold text-restaurant-primary">
            Rp {item.price.toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      <CardHeader>
        <h3 className="text-xl font-bold text-restaurant-dark">{item.name}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Customization Options */}
        {item.customizations && item.customizations.length > 0 && (
          <div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCustomization(!showCustomization)}
              className="w-full"
            >
              {showCustomization ? 'Sembunyikan' : 'Kustomisasi'} ⚙️
            </Button>

            {showCustomization && (
              <div className="mt-4 space-y-4 p-4 bg-gray-50 rounded-lg animate-fade-in">
                {item.customizations.map((customization) => (
                  <div key={customization.name} className="space-y-2">
                    <h4 className="font-semibold text-sm text-restaurant-dark">
                      {customization.name}
                      {customization.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {customization.options.map((option) => (
                        <label
                          key={option}
                          className="flex items-center space-x-2 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedCustomizations.includes(option)}
                            onChange={(e) => handleCustomizationChange(option, e.target.checked)}
                            className="w-4 h-4 text-restaurant-primary focus:ring-restaurant-primary"
                          />
                          <span className="text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-restaurant-dark">
                    Catatan Khusus
                  </h4>
                  <Textarea
                    placeholder="Contoh: Tidak pakai MSG, extra pedas, dll..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="text-sm"
                    rows={2}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button
          onClick={handleAddToCart}
          className="w-full gradient-primary text-white hover:opacity-90 transition-opacity"
          size="lg"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Tambah ke Keranjang
        </Button>
      </CardFooter>
    </Card>
  );
};
