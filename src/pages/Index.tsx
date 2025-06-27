
import { RestaurantHeader } from "@/components/RestaurantHeader";
import { MenuSection } from "@/components/MenuSection";
import { Cart } from "@/components/Cart";
import { LocationTracker } from "@/components/LocationTracker";
import { menuCategories } from "@/data/menuData";
import { useState } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

const Index = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity: number = 1, notes?: string) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id && cartItem.notes === notes);
      
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id && cartItem.notes === notes
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      }
      
      return [...prev, { ...item, quantity, notes }];
    });
  };

  const updateCartItem = (id: string, quantity: number, notes?: string) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(item => !(item.id === id && item.notes === notes)));
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.id === id && item.notes === notes
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  const removeFromCart = (id: string, notes?: string) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.notes === notes)));
  };

  const clearCart = () => {
    setCartItems([]);
  };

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
          
          <div className="grid gap-8">
            {menuCategories.map((category) => (
              <MenuSection
                key={category.id}
                category={category}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </section>

        {/* Cart and Location Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Cart
            items={cartItems}
            onUpdateItem={updateCartItem}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
          />
          <LocationTracker />
        </div>
      </main>
    </div>
  );
};

export default Index;
