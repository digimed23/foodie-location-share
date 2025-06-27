
import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Users, Settings, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">
                Selamat datang kembali, {profile?.full_name || user.email}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge 
                variant={isSuperuser ? "default" : "secondary"}
                className={isSuperuser ? "bg-yellow-500 hover:bg-yellow-600" : ""}
              >
                {isSuperuser && <Shield className="w-3 h-3 mr-1" />}
                {isSuperuser ? 'Superuser' : 'Employee'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pesanan Hari Ini</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">
                +12% dari kemarin
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendapatan Hari Ini</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Rp 2,450,000</div>
              <p className="text-xs text-muted-foreground">
                +8% dari kemarin
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Menu Terlaris</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Nasi Gudeg</div>
              <p className="text-xs text-muted-foreground">
                15 porsi terjual
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status Server</CardTitle>
              <div className="h-2 w-2 bg-green-500 rounded-full"></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Online</div>
              <p className="text-xs text-muted-foreground">
                Semua sistem berjalan normal
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
              <CardDescription>
                Kelola operasional restoran dengan mudah
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <div className="font-medium">Kelola Menu</div>
                  <div className="text-sm text-gray-600">Tambah, edit, hapus menu</div>
                </button>
                <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <div className="font-medium">Lihat Pesanan</div>
                  <div className="text-sm text-gray-600">Monitor pesanan aktif</div>
                </button>
                <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <div className="font-medium">Laporan</div>
                  <div className="text-sm text-gray-600">Analisis penjualan</div>
                </button>
                <button className="p-4 border rounded-lg hover:bg-gray-50 transition-colors text-left">
                  <div className="font-medium">Pengaturan</div>
                  <div className="text-sm text-gray-600">Konfigurasi sistem</div>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Pesanan Terbaru</CardTitle>
              <CardDescription>
                5 pesanan terakhir yang masuk
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((order) => (
                  <div key={order} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Pesanan #{order.toString().padStart(3, '0')}</div>
                      <div className="text-sm text-gray-600">
                        {order === 1 ? 'Nasi Gudeg, Es Teh' : 
                         order === 2 ? 'Soto Ayam, Es Jeruk' :
                         order === 3 ? 'Rendang, Nasi Putih' :
                         order === 4 ? 'Gado-gado, Es Kelapa' :
                         'Bakso, Es Teh'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">
                        Rp {(Math.random() * 100000 + 50000).toLocaleString('id-ID', {maximumFractionDigits: 0})}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {order <= 2 ? 'Baru' : order <= 4 ? 'Diproses' : 'Selesai'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Superuser Only Section */}
        {isSuperuser && (
          <div className="mt-8">
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-yellow-600" />
                  <span>Panel Superuser</span>
                </CardTitle>
                <CardDescription>
                  Fitur khusus untuk superuser
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button className="p-4 border border-yellow-300 rounded-lg hover:bg-yellow-100 transition-colors text-left">
                    <Users className="w-6 h-6 text-yellow-600 mb-2" />
                    <div className="font-medium">Kelola Staff</div>
                    <div className="text-sm text-gray-600">Tambah, edit, hapus karyawan</div>
                  </button>
                  <button className="p-4 border border-yellow-300 rounded-lg hover:bg-yellow-100 transition-colors text-left">
                    <Settings className="w-6 h-6 text-yellow-600 mb-2" />
                    <div className="font-medium">Sistem Settings</div>
                    <div className="text-sm text-gray-600">Konfigurasi lanjutan</div>
                  </button>
                  <button className="p-4 border border-yellow-300 rounded-lg hover:bg-yellow-100 transition-colors text-left">
                    <BarChart3 className="w-6 h-6 text-yellow-600 mb-2" />
                    <div className="font-medium">Analytics</div>
                    <div className="text-sm text-gray-600">Data komprehensif</div>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
