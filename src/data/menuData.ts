
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  customizations?: {
    name: string;
    options: string[];
    required?: boolean;
  }[];
  popular?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: 'appetizers',
    name: 'Appetizers',
    description: 'Pembuka selera yang menggugah',
    items: [
      {
        id: 'spring-rolls',
        name: 'Lumpia Goreng',
        description: 'Lumpia crispy berisi sayuran segar dengan saus kacang',
        price: 25000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'appetizers',
        popular: true,
        customizations: [
          {
            name: 'Saus',
            options: ['Saus Kacang', 'Saus Cabai', 'Saus Manis'],
            required: true
          }
        ]
      },
      {
        id: 'chicken-satay',
        name: 'Sate Ayam',
        description: 'Sate ayam bakar dengan bumbu kacang khas Indonesia',
        price: 35000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'appetizers',
        customizations: [
          {
            name: 'Tingkat Kepedasan',
            options: ['Tidak Pedas', 'Sedang', 'Pedas', 'Extra Pedas']
          }
        ]
      }
    ]
  },
  {
    id: 'main-courses',
    name: 'Main Courses',
    description: 'Hidangan utama yang mengenyangkan',
    items: [
      {
        id: 'nasi-gudeg',
        name: 'Nasi Gudeg Yogya',
        description: 'Gudeg Yogyakarta autentik dengan ayam, telur, dan krecek',
        price: 45000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'main-courses',
        popular: true,
        customizations: [
          {
            name: 'Tingkat Kemanisan',
            options: ['Manis', 'Sedang', 'Gurih']
          },
          {
            name: 'Extra Topping',
            options: ['Telur Pindang', 'Ayam Kampung', 'Krecek', 'Tahu Bacem']
          }
        ]
      },
      {
        id: 'rendang',
        name: 'Rendang Daging Sapi',
        description: 'Rendang daging sapi Padang dengan bumbu rempah yang kaya',
        price: 55000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'main-courses',
        popular: true,
        customizations: [
          {
            name: 'Tingkat Kepedasan',
            options: ['Sedang', 'Pedas', 'Extra Pedas']
          }
        ]
      },
      {
        id: 'ayam-penyet',
        name: 'Ayam Penyet',
        description: 'Ayam goreng geprek dengan sambal terasi yang pedas',
        price: 40000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'main-courses',
        customizations: [
          {
            name: 'Tingkat Kepedasan',
            options: ['Tidak Pedas', 'Sedang', 'Pedas', 'Extra Pedas'],
            required: true
          },
          {
            name: 'Extra Lalapan',
            options: ['Timun', 'Kol', 'Tomat', 'Kemangi']
          }
        ]
      }
    ]
  },
  {
    id: 'beverages',
    name: 'Beverages',
    description: 'Minuman segar untuk menemani makanan',
    items: [
      {
        id: 'es-teh-manis',
        name: 'Es Teh Manis',
        description: 'Teh manis dingin yang menyegarkan',
        price: 8000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'beverages',
        customizations: [
          {
            name: 'Tingkat Kemanisan',
            options: ['Tawar', 'Sedikit Manis', 'Manis', 'Extra Manis']
          }
        ]
      },
      {
        id: 'jus-alpukat',
        name: 'Jus Alpukat',
        description: 'Jus alpukat segar dengan susu kental manis',
        price: 18000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'beverages',
        popular: true,
        customizations: [
          {
            name: 'Es',
            options: ['Dengan Es', 'Tanpa Es']
          },
          {
            name: 'Tingkat Kemanisan',
            options: ['Sedikit Manis', 'Manis', 'Extra Manis']
          }
        ]
      },
      {
        id: 'kopi-tubruk',
        name: 'Kopi Tubruk',
        description: 'Kopi tubruk tradisional dengan gula aren',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'beverages',
        customizations: [
          {
            name: 'Tingkat Kemanisan',
            options: ['Pahit', 'Sedikit Manis', 'Manis']
          },
          {
            name: 'Suhu',
            options: ['Panas', 'Dingin']
          }
        ]
      }
    ]
  },
  {
    id: 'desserts',
    name: 'Desserts',
    description: 'Penutup manis untuk melengkapi makan',
    items: [
      {
        id: 'es-campur',
        name: 'Es Campur',
        description: 'Es campur lengkap dengan berbagai topping tradisional',
        price: 22000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'desserts',
        popular: true,
        customizations: [
          {
            name: 'Extra Topping',
            options: ['Kelapa Muda', 'Cincau', 'Agar-agar', 'Mutiara', 'Nangka']
          }
        ]
      },
      {
        id: 'pisang-goreng',
        name: 'Pisang Goreng Crispy',
        description: 'Pisang goreng crispy dengan taburan keju dan coklat',
        price: 18000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=300&h=200&fit=crop',
        category: 'desserts',
        customizations: [
          {
            name: 'Topping',
            options: ['Keju', 'Coklat', 'Madu', 'Susu Kental Manis']
          }
        ]
      }
    ]
  }
];

// Export for backward compatibility
export const menuCategories = menuData;
