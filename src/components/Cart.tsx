
import React from 'react';
import { CartItem } from '@/pages/Index';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';

interface CartProps {
  cart: CartItem[];
  onUpdateItem: (id: string, updates: Partial<CartItem>) => void;
  onRemoveItem: (id: string) => void;
  total: number;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({
  cart,
  onUpdateItem,
  onRemoveItem,
  total,
  onCheckout
}) => {
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      onRemoveItem(id);
    } else {
      onUpdateItem(id, { quantity });
    }
  };

  if (cart.length === 0) {
    return (
      <Card className="sticky top-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-restaurant-dark">
            <ShoppingCart className="w-5 h-5" />
            Keranjang Belanja
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-500 mb-4">Keranjang masih kosong</p>
          <p className="text-sm text-gray-400">
            Pilih menu favorit Anda untuk mulai memesan
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-restaurant-dark">
          <ShoppingCart className="w-5 h-5" />
          Keranjang Belanja ({cart.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Cart Items */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {cart.map((item) => (
            <div key={`${item.id}-${JSON.stringify(item.customizations)}`} className="border rounded-lg p-3 space-y-2">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-500">
                    Rp {item.price.toLocaleString('id-ID')}
                  </p>
                  
                  {/* Customizations */}
                  {item.customizations && item.customizations.length > 0 && (
                    <div className="mt-1">
                      <p className="text-xs text-restaurant-primary">
                        + {item.customizations.join(', ')}
                      </p>
                    </div>
                  )}
                  
                  {/* Notes */}
                  {item.notes && (
                    <p className="text-xs text-gray-400 italic mt-1">
                      "{item.notes}"
                    </p>
                  )}
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveItem(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 p-0"
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-8 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 p-0"
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                
                <div className="font-semibold text-restaurant-primary">
                  Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Total */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total:</span>
            <span className="text-restaurant-primary">
              Rp {total.toLocaleString('id-ID')}
            </span>
          </div>
          
          <div className="text-xs text-gray-500 text-center">
            💡 Pesanan akan dikirim melalui WhatsApp
          </div>
        </div>

        {/* Checkout Button */}
        <Button
          onClick={onCheckout}
          className="w-full gradient-primary text-white hover:opacity-90 transition-opacity"
          size="lg"
        >
          Lanjut ke Checkout 🚀
        </Button>
      </CardContent>
    </Card>
  );
};
