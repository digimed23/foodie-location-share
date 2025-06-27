
import React, { useState } from 'react';
import { MenuCategory } from '@/data/menuData';
import { MenuItemCard } from './MenuItemCard';
import { CartItem } from '@/pages/Index';

interface MenuSectionProps {
  menuData: MenuCategory[];
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ menuData, onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState(menuData[0]?.id || '');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = menuData
    .find(category => category.id === activeCategory)
    ?.items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <h2 className="text-2xl font-bold text-gradient mb-4">Menu Kami</h2>
        <div className="flex flex-wrap gap-2">
          {menuData.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'gradient-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active Category Info */}
      {menuData.find(cat => cat.id === activeCategory) && (
        <div className="bg-gradient-to-r from-restaurant-light to-white rounded-lg p-6 shadow-md animate-fade-in">
          <h3 className="text-2xl font-bold text-restaurant-dark mb-2">
            {menuData.find(cat => cat.id === activeCategory)?.name}
          </h3>
          <p className="text-gray-600">
            {menuData.find(cat => cat.id === activeCategory)?.description}
          </p>
        </div>
      )}

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            Tidak ada menu yang ditemukan
          </h3>
          <p className="text-gray-500">
            Coba cari dengan kata kunci yang berbeda
          </p>
        </div>
      )}
    </div>
  );
};
