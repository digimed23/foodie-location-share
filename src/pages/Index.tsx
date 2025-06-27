
import { RestaurantHeader } from "@/components/RestaurantHeader";
import { MenuSection } from "@/components/MenuSection";
import { Cart } from "@/components/Cart";
import { CheckoutForm } from "@/components/CheckoutForm";
import { LocationTracker } from "@/components/LocationTracker";
import { menuData } from "@/data/menuData";
import { useState } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  customizations?: string[];
  notes?: string;
  image?: string;
}

export interface CustomerData {
  name: string;
  phone: string;
  address: string;
}

const Index = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showTracking, setShowTracking] = useState(false);
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(cartItem => 
        cartItem.id === item.id && 
        JSON.stringify(cartItem.customizations) === JSON.stringify(item.customizations) &&
        cartItem.notes === item.notes
      );
      
      if (existingItemIndex !== -1) {
        return prev.map((cartItem, index) =>
          index === existingItemIndex
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateCartItem = (id: string, updates: Partial<CartItem>) => {
    if (updates.quantity !== undefined && updates.quantity <= 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.id === id ? { ...item, ...updates } : item
        )
      );
    }
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setShowCheckout(true);
  };

  const handleCheckoutSubmit = (data: CustomerData) => {
    setCustomerData(data);
    
    // Generate WhatsApp message
    const orderItems = cartItems.map(item => {
      let itemText = `${item.quantity}x ${item.name} - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}`;
      if (item.customizations && item.customizations.length > 0) {
        itemText += `\n   + ${item.customizations.join(', ')}`;
      }
      if (item.notes) {
        itemText += `\n   Catatan: ${item.notes}`;
      }
      return itemText;
    }).join('\n\n');

    const message = `🍽️ *PESANAN BARU WARUNG NUSANTARA*\n\n` +
      `👤 *Data Pelanggan:*\n` +
      `Nama: ${data.name}\n` +
      `No. WhatsApp: ${data.phone}\n` +
      `Alamat: ${data.address}\n\n` +
      `📋 *Detail Pesanan:*\n${orderItems}\n\n` +
      `💰 *Total: Rp ${calculateTotal().toLocaleString('id-ID')}*\n\n` +
      `Terima kasih telah memesan! Kami akan segera menghubungi Anda untuk konfirmasi.`;

    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Show tracking
    setShowCheckout(false);
    setShowTracking(true);
  };

  if (showTracking && customerData) {
    return (
      <LocationTracker 
        customerData={customerData}
        orderTotal={calculateTotal()}
        onBack={() => {
          setShowTracking(false);
          setCustomerData(null);
          clearCart();
        }}
      />
    );
  }

  if (showCheckout) {
    return (
      <CheckoutForm
        cart={cartItems}
        total={calculateTotal()}
        onSubmit={handleCheckoutSubmit}
        onBack={() => setShowCheckout(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <RestaurantHeader />
      
      <main className="container mx-auto px-4 py-8">
        {/* Menu Section */}
        <section id="menu" className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Menu Spesial Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Nikmati cita rasa autentik Indonesia dengan bahan-bahan pilihan dan resep turun temurun
            </p>
          </div>
          
          <MenuSection
            menuData={menuData}
            onAddToCart={addToCart}
          />
        </section>

        {/* Cart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Cart
            cart={cartItems}
            onUpdateItem={updateCartItem}
            onRemoveItem={removeFromCart}
            total={calculateTotal()}
            onCheckout={handleCheckout}
          />
          
          {/* Info Section */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-restaurant-light to-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-restaurant-dark mb-4">
                📱 Cara Memesan
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Pilih menu favorit Anda</li>
                <li>Tambahkan ke keranjang belanja</li>
                <li>Klik "Lanjut ke Checkout"</li>
                <li>Isi data pengiriman</li>
                <li>Pesanan akan dikirim ke WhatsApp</li>
              </ol>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-green-800 mb-4">
                🚚 Info Pengiriman
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Gratis ongkir untuk pembelian min. Rp 50.000</li>
                <li>• Estimasi waktu: 30-45 menit</li>
                <li>• Area Jakarta & sekitarnya</li>
                <li>• Pembayaran: Cash/Transfer</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
