import { RestaurantHeader } from "@/components/RestaurantHeader";
import { MenuSection } from "@/components/MenuSection";
import { Cart } from "@/components/Cart";
import { CheckoutForm } from "@/components/CheckoutForm";
import { LocationTracker } from "@/components/LocationTracker";
import { Navigation } from "@/components/Navigation";
import { menuData } from "@/data/menuData";
import { useState } from "react";
import { MapPin, Phone, Clock, Award, Users, Utensils } from "lucide-react";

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
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <RestaurantHeader />
      
      <main className="container mx-auto px-4 py-12">
        {/* Menu Section */}
        <section id="menu" className="mb-16">
          <MenuSection
            menuData={menuData}
            onAddToCart={addToCart}
          />
        </section>

        {/* Cart & Info Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-16">
          <div className="xl:col-span-2">
            <Cart
              cart={cartItems}
              onUpdateItem={updateCartItem}
              onRemoveItem={removeFromCart}
              total={calculateTotal()}
              onCheckout={handleCheckout}
            />
          </div>
          
          {/* Enhanced Info Section */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-restaurant-primary to-restaurant-secondary text-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Phone className="w-6 h-6 mr-2" />
                Cara Memesan
              </h3>
              <ol className="list-decimal list-inside space-y-3 text-white/90">
                <li>Pilih menu favorit Anda</li>
                <li>Tambahkan ke keranjang belanja</li>
                <li>Klik "Lanjut ke Checkout"</li>
                <li>Isi data pengiriman</li>
                <li>Pesanan dikirim ke WhatsApp</li>
              </ol>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
                <MapPin className="w-6 h-6 mr-2" />
                Info Pengiriman
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Gratis ongkir min. Rp 50.000
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Estimasi: 30-45 menit
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Area Jakarta & sekitarnya
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  Pembayaran: Cash/Transfer
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border">
              <h3 className="text-xl font-bold text-restaurant-dark mb-4 flex items-center">
                <Award className="w-6 h-6 mr-2" />
                Mengapa Pilih Kami?
              </h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3">
                  <Users className="w-8 h-8 mx-auto text-restaurant-primary mb-2" />
                  <div className="font-semibold text-sm">1,234+</div>
                  <div className="text-xs text-gray-600">Pelanggan Puas</div>
                </div>
                <div className="p-3">
                  <Utensils className="w-8 h-8 mx-auto text-restaurant-primary mb-2" />
                  <div className="font-semibold text-sm">50+</div>
                  <div className="text-xs text-gray-600">Menu Pilihan</div>
                </div>
                <div className="p-3">
                  <Clock className="w-8 h-8 mx-auto text-restaurant-primary mb-2" />
                  <div className="font-semibold text-sm">30 Min</div>
                  <div className="text-xs text-gray-600">Pengiriman</div>
                </div>
                <div className="p-3">
                  <Award className="w-8 h-8 mx-auto text-restaurant-primary mb-2" />
                  <div className="font-semibold text-sm">4.8★</div>
                  <div className="text-xs text-gray-600">Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Contact Section */}
      <section id="contact" className="bg-restaurant-dark text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Hubungi Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <Phone className="w-8 h-8 mx-auto mb-4 text-restaurant-secondary" />
              <h3 className="font-semibold mb-2">Telepon</h3>
              <p>+62 812-3456-7890</p>
            </div>
            <div>
              <MapPin className="w-8 h-8 mx-auto mb-4 text-restaurant-secondary" />
              <h3 className="font-semibold mb-2">Alamat</h3>
              <p>Jl. Merdeka No. 123<br />Jakarta Pusat</p>
            </div>
            <div>
              <Clock className="w-8 h-8 mx-auto mb-4 text-restaurant-secondary" />
              <h3 className="font-semibold mb-2">Jam Buka</h3>
              <p>Setiap Hari<br />08:00 - 22:00</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
