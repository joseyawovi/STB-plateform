import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Bus, Users, MapPin, DollarSign, BarChart, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const [routes, setRoutes] = useState([
    { id: '1', from: 'Kampala', to: 'Nairobi', distance: '650km', status: 'active' },
    { id: '2', from: 'Kampala', to: 'Kigali', distance: '380km', status: 'active' },
    { id: '3', from: 'Nairobi', to: 'Dar es Salaam', distance: '640km', status: 'active' }
  ]);

  const [operators, setOperators] = useState([
    { id: '1', name: 'Swift Safaris', buses: 15, routes: 8, rating: 4.5, status: 'active' },
    { id: '2', name: 'Gateway Bus Services', buses: 22, routes: 12, rating: 4.2, status: 'active' },
    { id: '3', name: 'Modern Coast', buses: 18, routes: 6, rating: 4.7, status: 'active' }
  ]);

  const stats = {
    totalBookings: 1247,
    totalRevenue: 45680000,
    totalOperators: 15,
    totalRoutes: 28,
    monthlyGrowth: 12.5
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your bus booking platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-2xl font-bold">{stats.totalBookings.toLocaleString()}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold">{(stats.totalRevenue / 1000000).toFixed(1)}M UGX</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Bus Operators</p>
                  <p className="text-2xl font-bold">{stats.totalOperators}</p>
                </div>
                <Bus className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Routes</p>
                  <p className="text-2xl font-bold">{stats.totalRoutes}</p>
                </div>
                <MapPin className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="routes" className="space-y-6">
          <TabsList>
            <TabsTrigger value="routes">Routes Management</TabsTrigger>
            <TabsTrigger value="operators">Bus Operators</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="routes" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Routes Management</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add New Route
              </Button>
            </div>

            <div className="grid gap-4">
              {routes.map((route) => (
                <Card key={route.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{route.from} → {route.to}</h3>
                        <p className="text-gray-600">Distance: {route.distance}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={route.status === 'active' ? 'default' : 'secondary'}>
                          {route.status}
                        </Badge>
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Deactivate</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="operators" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Bus Operators</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add New Operator
              </Button>
            </div>

            <div className="grid gap-4">
              {operators.map((operator) => (
                <Card key={operator.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{operator.name}</h3>
                        <div className="flex space-x-4 text-sm text-gray-600">
                          <span>{operator.buses} buses</span>
                          <span>{operator.routes} routes</span>
                          <span>★ {operator.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={operator.status === 'active' ? 'default' : 'secondary'}>
                          {operator.status}
                        </Badge>
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Suspend</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Booking management interface would be implemented here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Analytics & Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Revenue reports and analytics dashboard would be implemented here.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;