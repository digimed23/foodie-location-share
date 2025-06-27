
import React, { useState } from 'react';
import { RestaurantHeader } from '@/components/RestaurantHeader';
import { MenuSection } from '@/components/MenuSection';
import { Cart } from '@/components/Cart';
import { CheckoutForm } from '@/components/CheckoutForm';
import { LocationTracker } from '@/components/LocationTracker';
import { menuData } from '@/data/menuData';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  customizations?: string[];
  notes?: string;
  image: string;
}

export interface CustomerData {
  name: string;
  phone: string;
  address: string;
  coordinates?: { lat: number; lng: number };
}

const Index = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [showLocationTracker, setShowLocationTracker] = useState(false);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => 
        cartItem.id === item.id && 
        JSON.stringify(cartItem.customizations) === JSON.stringify(item.customizations)
      );
      
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === existingItem.id && 
          JSON.stringify(cartItem.customizations) === JSON.stringify(existingItem.customizations)
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
    console.log("Item added to cart:", item);
  };

  const updateCartItem = (id: string, updates: Partial<CartItem>) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const removeFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = (data: CustomerData) => {
    setCustomerData(data);
    console.log("Customer data received:", data);
    
    // Generate WhatsApp message
    const message = generateWhatsAppMessage(cart, data, getTotalPrice());
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Show location tracker
    setShowLocationTracker(true);
  };

  const generateWhatsAppMessage = (cart: CartItem[], customer: CustomerData, total: number) => {
    let message = `🍽️ *PESANAN BARU RESTORAN*\n\n`;
    message += `👤 *Data Pelanggan:*\n`;
    message += `Nama: ${customer.name}\n`;
    message += `Telepon: ${customer.phone}\n`;
    message += `Alamat: ${customer.address}\n\n`;
    
    message += `🛒 *Detail Pesanan:*\n`;
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} x${item.quantity}\n`;
      message += `   Harga: Rp ${item.price.toLocaleString('id-ID')}\n`;
      if (item.customizations && item.customizations.length > 0) {
        message += `   Kustomisasi: ${item.customizations.join(', ')}\n`;
      }
      if (item.notes) {
        message += `   Catatan: ${item.notes}\n`;
      }
      message += `\n`;
    });
    
    message += `💰 *Total Pembayaran: Rp ${total.toLocaleString('id-ID')}*\n\n`;
    message += `📱 Pesanan dikirim melalui sistem pemesanan online\n`;
    message += `⏰ ${new Date().toLocaleString('id-ID')}`;
    
    return message;
  };

  if (showLocationTracker && customerData) {
    return (
      <LocationTracker
        customerData={customerData}
        orderTotal={getTotalPrice()}
        onBack={() => setShowLocationTracker(false)}
      />
    );
  }

  if (showCheckout) {
    return (
      <CheckoutForm
        cart={cart}
        total={getTotalPrice()}
        onSubmit={handleCheckout}
        onBack={() => setShowCheckout(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-restaurant-light to-white">
      <RestaurantHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2">
            <MenuSection 
              menuData={menuData} 
              onAddToCart={addToCart}
            />
          </div>
          
          {/* Cart Section */}
          <div className="lg:col-span-1">
            <Cart
              cart={cart}
              onUpdateItem={updateCartItem}
              onRemoveItem={removeFromCart}
              total={getTotalPrice()}
              onCheckout={() => setShowCheckout(true)}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
