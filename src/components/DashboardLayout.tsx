
import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Category, 
  UtensilsCrossed, 
  ShoppingBag, 
  Star, 
  Truck, 
  CreditCard, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  Menu,
  X,
  ChevronRight,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, profile, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-restaurant-primary"></div>
          <p className="mt-4 text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const isSuperuser = profile?.role === 'superuser';

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Category, label: 'Category', path: '/dashboard/categories' },
    { 
      icon: UtensilsCrossed, 
      label: 'Food', 
      path: '/dashboard/food',
      submenu: [
        { label: 'All Foods', path: '/dashboard/food' },
        { label: 'Add Food', path: '/dashboard/food/add' }
      ]
    },
    { 
      icon: ShoppingBag, 
      label: 'Orders', 
      path: '/dashboard/orders',
      badge: '1',
      submenu: [
        { label: 'All Orders', path: '/dashboard/orders' },
        { label: 'Active Orders', path: '/dashboard/orders/active', badge: '20' },
        { label: 'Processing Orders', path: '/dashboard/orders/processing' },
        { label: 'On Delivery Orders', path: '/dashboard/orders/delivery' },
        { label: 'Delivered Orders', path: '/dashboard/orders/delivered' },
        { label: 'Completed Orders', path: '/dashboard/orders/completed' },
        { label: 'Cancelled Orders', path: '/dashboard/orders/cancelled' }
      ]
    },
    { icon: Star, label: 'Reviews', path: '/dashboard/reviews' },
    { icon: Truck, label: 'Delivery', path: '/dashboard/delivery' },
    { icon: BarChart3, label: 'Plans', path: '/dashboard/plans' },
    { 
      icon: CreditCard, 
      label: 'Deposit', 
      path: '/dashboard/deposit',
      submenu: [
        { label: 'Deposit Now', path: '/dashboard/deposit/new' },
        { label: 'Deposit History', path: '/dashboard/deposit/history' }
      ]
    },
    { icon: Users, label: 'Withdraw', path: '/dashboard/withdraw' },
    { icon: Settings, label: 'Transactions', path: '/dashboard/transactions' },
    { icon: Settings, label: 'Support', path: '/dashboard/support' }
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const isActivePath = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0 transition-transform duration-300 ease-in-out`}>
        <div className="flex items-center justify-between h-16 px-6 bg-gray-900">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-restaurant-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">🍽️</span>
            </div>
            <span className="text-white font-semibold">HungryHub</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {menuItems.map((item) => (
            <div key={item.path}>
              <button
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-lg transition-colors ${
                  isActivePath(item.path)
                    ? 'bg-restaurant-primary text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  {item.submenu && (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </div>
              </button>
              
              {item.submenu && isActivePath(item.path) && (
                <div className="ml-8 mt-2 space-y-1">
                  {item.submenu.map((subItem) => (
                    <button
                      key={subItem.path}
                      onClick={() => navigate(subItem.path)}
                      className={`w-full flex items-center justify-between px-4 py-2 text-left rounded-lg transition-colors ${
                        location.pathname === subItem.path
                          ? 'bg-restaurant-primary/20 text-restaurant-primary'
                          : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      <span className="text-sm">{subItem.label}</span>
                      {subItem.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                          {subItem.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-gray-600 hover:text-gray-900"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">
                Restaurant Dashboard
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3 bg-gray-50 rounded-full px-4 py-2">
                <div className="w-8 h-8 bg-restaurant-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">
                    {profile?.full_name?.charAt(0) || user.email?.charAt(0)}
                  </span>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-gray-900">
                    {profile?.full_name || user.email}
                  </div>
                  <div className="flex items-center space-x-1 text-gray-500">
                    {isSuperuser && <Shield className="w-3 h-3" />}
                    <span>{isSuperuser ? 'Superuser' : 'Employee'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};
