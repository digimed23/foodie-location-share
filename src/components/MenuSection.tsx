
import React, { useState } from 'react';
import { MenuCategory } from '@/data/menuData';
import { MenuItemCard } from './MenuItemCard';
import { CartItem } from '@/pages/Index';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';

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

  const activeMenuCategory = menuData.find(cat => cat.id === activeCategory);

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Cari menu favorit Anda..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-3 rounded-full border-2 border-gray-200 focus:border-restaurant-primary"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-restaurant-primary rounded-full flex items-center justify-center">
            <Filter className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Kategori Menu</h2>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {menuData.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 border-2 ${
                activeCategory === category.id
                  ? 'bg-restaurant-primary text-white border-restaurant-primary shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-restaurant-primary hover:text-restaurant-primary hover:shadow-md'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active Category Header */}
      {activeMenuCategory && (
        <div className="bg-gradient-to-r from-restaurant-light via-white to-restaurant-light rounded-2xl p-8 shadow-lg border border-restaurant-primary/20 animate-fade-in">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-restaurant-dark mb-4">
              {activeMenuCategory.name}
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              {activeMenuCategory.description}
            </p>
            <div className="mt-4 inline-flex items-center px-4 py-2 bg-restaurant-primary/10 rounded-full">
              <span className="text-restaurant-primary font-medium">
                {filteredItems.length} menu tersedia
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <div className="text-8xl mb-6">🔍</div>
          <h3 className="text-2xl font-bold text-gray-600 mb-4">
            Menu tidak ditemukan
          </h3>
          <p className="text-gray-500 text-lg max-w-md mx-auto">
            Coba cari dengan kata kunci yang berbeda atau pilih kategori lain
          </p>
          <button
            onClick={() => setSearchTerm('')}
            className="mt-6 px-6 py-3 bg-restaurant-primary text-white rounded-full hover:bg-restaurant-primary/90 transition-colors"
          >
            Reset Pencarian
          </button>
        </div>
      )}
    </div>
  );
};
