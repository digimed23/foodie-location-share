
import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  CreditCard, 
  ShoppingCart, 
  ShoppingBag, 
  X, 
  Truck, 
  CheckCircle, 
  Clock,
  TrendingUp,
  TrendingDown,
  AlertCircle
} from 'lucide-react';

const Dashboard = () => {
  const statsCards = [
    {
      title: 'Balance',
      value: '$5.60 USD',
      icon: CreditCard,
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      borderColor: 'border-yellow-200'
    },
    {
      title: 'Total Orders',
      value: '54',
      icon: ShoppingCart,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'border-green-200'
    },
    {
      title: 'Active Orders',
      value: '20',
      icon: ShoppingBag,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Cancelled Orders',
      value: '7',
      icon: X,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'border-red-200'
    },
    {
      title: 'On Delivery Orders',
      value: '2',
      icon: Truck,
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
      borderColor: 'border-yellow-200'
    },
    {
      title: 'Delivered Orders',
      value: '17',
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'border-green-200'
    },
    {
      title: 'Processing Orders',
      value: '1',
      icon: Clock,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Pending Withdraws',
      value: '1',
      icon: AlertCircle,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'border-red-200'
    }
  ];

  const soldAmountCards = [
    {
      title: 'Last 7 Days',
      value: '$0.00 USD',
      number: '7',
      bgColor: 'bg-yellow-50',
      numberColor: 'text-yellow-600'
    },
    {
      title: 'Last 15 Days',
      value: '$0.00 USD',
      number: '15',
      bgColor: 'bg-green-50',
      numberColor: 'text-green-600'
    },
    {
      title: 'Last 30 Days',
      value: '$0.00 USD',
      number: '30',
      bgColor: 'bg-blue-50',
      numberColor: 'text-blue-600'
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Notification Alert */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900">Please Allow / Reset Browser Notification</h3>
              <p className="text-blue-700 text-sm mt-1">
                If you want to get push notification then you have to allow notification from your browser
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsCards.map((stat, index) => (
            <Card key={index} className={`${stat.bgColor} ${stat.borderColor} border-2`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-2">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Sold Amount Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Sold Amount</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {soldAmountCards.map((item, index) => (
              <Card key={index} className={`${item.bgColor} border-2`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-2">{item.title}</p>
                      <p className="text-xl font-bold text-gray-900">{item.value}</p>
                    </div>
                    <div className={`text-4xl font-bold ${item.numberColor}`}>
                      {item.number}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Sales Report (Last 30 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Chart akan ditampilkan di sini</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Deposit & Withdraw Report (Last 12 Month)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Chart akan ditampilkan di sini</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Latest Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Latest Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">User</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Address</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Total Price</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Payment Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      user: 'John Doe',
                      email: 'john@example.com',
                      address: 'Jl. Merdeka No. 123',
                      total: '$28.81 USD',
                      date: '27/06/25 @ 02 PM',
                      payment: 'Online',
                      status: 'Initiated'
                    },
                    {
                      user: 'Jane Smith',
                      email: 'jane@example.com',
                      address: 'Jl. Sudirman No. 456',
                      total: '$19.81 USD',
                      date: '27/06/25 @ 01 PM',
                      payment: 'Cash on Delivery',
                      status: 'Delivered'
                    }
                  ].map((order, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium">{order.user}</div>
                          <div className="text-sm text-gray-500">{order.email}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">{order.address}</td>
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium">{order.total}</div>
                          <div className="text-sm text-red-500">{order.date}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={order.payment === 'Online' ? 'default' : 'secondary'}>
                          {order.payment}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>
                          {order.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
