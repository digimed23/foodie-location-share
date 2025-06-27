
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { 
  Menu, 
  X, 
  User, 
  Settings, 
  LogOut, 
  Shield,
  Home,
  UtensilsCrossed,
  Phone,
  MapPin
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useNavigate } from 'react-router-dom';

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const menuItems = [
    { label: 'Beranda', href: '/', icon: Home },
    { label: 'Menu', href: '#menu', icon: UtensilsCrossed },
    { label: 'Kontak', href: '#contact', icon: Phone },
  ];

  return (
    <nav className="bg-white shadow-lg border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
              🍽️
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-2xl text-restaurant-primary">
                Warung Nusantara
              </span>
              <span className="text-xs text-gray-500 hidden sm:block">
                Cita Rasa Asli Indonesia
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center space-x-2 text-gray-700 hover:text-restaurant-primary transition-all duration-300 font-medium relative group"
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-restaurant-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </a>
            ))}
          </div>

          {/* Contact Info & Auth */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2 text-gray-600">
                <Phone className="w-4 h-4 text-restaurant-primary" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="w-4 h-4 text-restaurant-primary" />
                <span>Jakarta Pusat</span>
              </div>
            </div>

            <div className="w-px h-8 bg-gray-300"></div>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 hover:bg-restaurant-light">
                    <div className="w-8 h-8 bg-restaurant-primary rounded-full flex items-center justify-center text-white">
                      <User className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-sm font-medium">{profile?.full_name || user.email}</span>
                      {profile?.role === 'superuser' && (
                        <span className="text-xs text-yellow-600 flex items-center">
                          <Shield className="w-3 h-3 mr-1" />
                          Superuser
                        </span>
                      )}
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                    <Settings className="w-4 h-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Keluar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-3">
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/auth')}
                  className="text-restaurant-primary hover:bg-restaurant-light"
                >
                  Masuk
                </Button>
                <Button 
                  onClick={() => navigate('/auth?mode=signup')}
                  className="bg-restaurant-primary hover:bg-restaurant-primary/90 text-white px-6"
                >
                  Daftar Staff
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-restaurant-primary"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t bg-white absolute left-0 right-0 shadow-lg">
            <div className="px-4 py-6 space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-3 text-gray-700 hover:text-restaurant-primary hover:bg-restaurant-light rounded-lg transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </a>
              ))}
              
              <div className="border-t pt-4 mt-4">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600 px-3">
                    <Phone className="w-4 h-4 text-restaurant-primary" />
                    <span>+62 812-3456-7890</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 px-3">
                    <MapPin className="w-4 h-4 text-restaurant-primary" />
                    <span>Jakarta Pusat</span>
                  </div>
                </div>
                
                {user ? (
                  <div className="space-y-2">
                    <div className="px-3 py-2 text-sm text-gray-500 bg-gray-50 rounded-lg">
                      {profile?.full_name || user.email}
                      {profile?.role === 'superuser' && (
                        <span className="ml-2 text-yellow-500">👑</span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => {
                        navigate('/dashboard');
                        setIsMenuOpen(false);
                      }}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Dashboard
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={handleSignOut}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Keluar
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => {
                        navigate('/auth');
                        setIsMenuOpen(false);
                      }}
                    >
                      Masuk
                    </Button>
                    <Button
                      className="w-full justify-start bg-restaurant-primary hover:bg-restaurant-primary/90"
                      onClick={() => {
                        navigate('/auth?mode=signup');
                        setIsMenuOpen(false);
                      }}
                    >
                      Daftar Staff
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
