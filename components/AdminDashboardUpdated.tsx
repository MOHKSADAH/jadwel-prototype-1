import { useNavigate, useLocation } from 'react-router';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
    Users,
    MapPin,
    TrendingUp,
    DollarSign,
    Calendar,
    Settings,
    Plus,
    Search,
    Filter,
    Download,
    Eye,
    Edit,
    Trash2,
    Star,
    Globe,
    Plane,
    BarChart3,
    PieChart,
    Activity,
    AlertTriangle,
    CheckCircle,
    Clock,
    ArrowLeft,
    Bot,
} from 'lucide-react';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';

const mockStats = {
    totalUsers: 12547,
    activeTrips: 3421,
    totalRevenue: 892150,
    avgRating: 4.8,
    monthlyGrowth: 12.5,
    completedTrips: 8932,
};

const mockUsers = [
    {
        id: 1,
        name: 'Sarah Johnson',
        email: 'sarah@email.com',
        trips: 5,
        spent: 8450,
        status: 'Premium',
        joined: '2024-01-15',
    },
    {
        id: 2,
        name: 'Mike Chen',
        email: 'mike@email.com',
        trips: 2,
        spent: 3200,
        status: 'Basic',
        joined: '2024-03-22',
    },
    {
        id: 3,
        name: 'Emma Wilson',
        email: 'emma@email.com',
        trips: 8,
        spent: 15600,
        status: 'VIP',
        joined: '2023-11-08',
    },
    {
        id: 4,
        name: 'David Brown',
        email: 'david@email.com',
        trips: 3,
        spent: 4800,
        status: 'Premium',
        joined: '2024-02-10',
    },
];

const mockDestinations = [
    {
        id: 1,
        name: 'Maldives Paradise',
        bookings: 234,
        revenue: 125400,
        rating: 4.9,
        status: 'Active',
    },
    {
        id: 2,
        name: 'Swiss Alps Adventure',
        bookings: 187,
        revenue: 89300,
        rating: 4.7,
        status: 'Active',
    },
    { id: 3, name: 'Dubai Luxury', bookings: 312, revenue: 198700, status: 'Active', rating: 4.8 },
    { id: 4, name: 'Bali Cultural', bookings: 156, revenue: 78200, rating: 4.6, status: 'Draft' },
];

const mockBookings = [
    {
        id: 'JT-2025-001',
        user: 'Sarah Johnson',
        destination: 'Maldives Paradise',
        amount: 2899,
        status: 'Confirmed',
        date: '2025-02-15',
    },
    {
        id: 'JT-2025-002',
        user: 'Mike Chen',
        destination: 'Swiss Alps',
        amount: 1599,
        status: 'Pending',
        date: '2025-01-28',
    },
    {
        id: 'JT-2025-003',
        user: 'Emma Wilson',
        destination: 'Dubai Luxury',
        amount: 3450,
        status: 'Completed',
        date: '2025-01-10',
    },
    {
        id: 'JT-2025-004',
        user: 'David Brown',
        destination: 'Bali Cultural',
        amount: 1850,
        status: 'Cancelled',
        date: '2025-01-05',
    },
];

export function AdminDashboard() {
    const navigate = useNavigate();
    const { darkMode } = useTheme();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [searchQuery, setSearchQuery] = useState('');

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
            case 'confirmed':
            case 'vip':
                return 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/50 dark:text-green-200 dark:border-green-700';
            case 'pending':
            case 'premium':
                return 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-200 dark:border-yellow-700';
            case 'draft':
            case 'basic':
                return 'bg-muted text-muted-foreground border-border';
            case 'cancelled':
                return 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/50 dark:text-red-200 dark:border-red-700';
            case 'completed':
                return 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-200 dark:border-blue-700';
            default:
                return 'bg-muted text-muted-foreground border-border';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
            case 'confirmed':
                return <CheckCircle className="h-3 w-3" />;
            case 'pending':
                return <Clock className="h-3 w-3" />;
            case 'cancelled':
                return <AlertTriangle className="h-3 w-3" />;
            case 'completed':
                return <CheckCircle className="h-3 w-3" />;
            default:
                return <Activity className="h-3 w-3" />;
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="bg-background/90 backdrop-blur-sm border-b border-border shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate('/')}
                                className="hover:scale-105 transition-transform duration-200 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back to Site
                            </Button>
                            <div>
                                <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">
                                    Admin Dashboard
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Manage your Jadwala travel platform
                                </p>
                            </div>
                        </div>
                        <Badge className="bg-red-100 text-red-700 border-red-200 dark:bg-red-900/50 dark:text-red-200 dark:border-red-700">
                            <Settings className="h-3 w-3 mr-1" />
                            Administrator
                        </Badge>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
                    <TabsList className="grid grid-cols-4 lg:grid-cols-6 bg-muted backdrop-blur-sm border border-border shadow-sm">
                        <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                            <BarChart3 className="h-4 w-4" />
                            <span className="hidden sm:inline">Dashboard</span>
                        </TabsTrigger>
                        <TabsTrigger value="users" className="flex items-center space-x-2">
                            <Users className="h-4 w-4" />
                            <span className="hidden sm:inline">Users</span>
                        </TabsTrigger>
                        <TabsTrigger value="destinations" className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span className="hidden sm:inline">Destinations</span>
                        </TabsTrigger>
                        <TabsTrigger value="bookings" className="flex items-center space-x-2">
                            <Plane className="h-4 w-4" />
                            <span className="hidden sm:inline">Bookings</span>
                        </TabsTrigger>
                        <TabsTrigger value="analytics" className="flex items-center space-x-2">
                            <PieChart className="h-4 w-4" />
                            <span className="hidden sm:inline">Analytics</span>
                        </TabsTrigger>
                        <TabsTrigger value="settings" className="flex items-center space-x-2">
                            <Settings className="h-4 w-4" />
                            <span className="hidden sm:inline">Settings</span>
                        </TabsTrigger>
                    </TabsList>

                    {/* Dashboard Overview */}
                    <TabsContent value="dashboard" className="space-y-8">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                                        Total Users
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center space-x-2">
                                        <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                        <div>
                                            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                                                {mockStats.totalUsers.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-blue-600 dark:text-blue-400">
                                                +{mockStats.monthlyGrowth}% this month
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">
                                        Active Trips
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center space-x-2">
                                        <Plane className="h-8 w-8 text-green-600 dark:text-green-400" />
                                        <div>
                                            <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                                                {mockStats.activeTrips.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-green-600 dark:text-green-400">
                                                Currently in progress
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-blue-50 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-800/20 border-blue-200 dark:border-blue-800">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
                                        Total Revenue
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center space-x-2">
                                        <DollarSign className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                                        <div>
                                            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                                                ${mockStats.totalRevenue.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-blue-600 dark:text-blue-400">
                                                This year
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-yellow-50 to-orange-100 dark:from-yellow-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">
                                        Avg Rating
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center space-x-2">
                                        <Star className="h-8 w-8 text-orange-600 dark:text-orange-400 fill-orange-600 dark:fill-orange-400" />
                                        <div>
                                            <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">
                                                {mockStats.avgRating}
                                            </p>
                                            <p className="text-xs text-orange-600 dark:text-orange-400">
                                                {mockStats.completedTrips} reviews
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Recent Activity */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <Activity className="h-5 w-5 text-blue-600" />
                                        <span>Recent Bookings</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {mockBookings.slice(0, 4).map((booking) => (
                                            <div
                                                key={booking.id}
                                                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                                            >
                                                <div>
                                                    <p className="font-medium text-sm text-foreground">
                                                        {booking.user}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {booking.destination}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-sm text-foreground">
                                                        ${booking.amount}
                                                    </p>
                                                    <Badge
                                                        className={`text-xs ${getStatusColor(booking.status)}`}
                                                    >
                                                        {getStatusIcon(booking.status)}
                                                        <span className="ml-1">
                                                            {booking.status}
                                                        </span>
                                                    </Badge>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <TrendingUp className="h-5 w-5 text-green-600" />
                                        <span>Top Destinations</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {mockDestinations.slice(0, 4).map((destination) => (
                                            <div
                                                key={destination.id}
                                                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                                            >
                                                <div>
                                                    <p className="font-medium text-sm text-foreground">
                                                        {destination.name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {destination.bookings} bookings
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-sm text-foreground">
                                                        ${destination.revenue.toLocaleString()}
                                                    </p>
                                                    <div className="flex items-center space-x-1">
                                                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                                        <span className="text-xs text-foreground">
                                                            {destination.rating}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Users Management */}
                    <TabsContent value="users" className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-foreground">
                                Users Management
                            </h2>
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                    <Input
                                        placeholder="Search users..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-10 w-64"
                                    />
                                </div>
                                <Button size="sm">
                                    <Download className="h-4 w-4 mr-2" />
                                    Export
                                </Button>
                            </div>
                        </div>

                        <Card className="bg-card border-border">
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-muted border-b border-border">
                                            <tr>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    User
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Status
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Trips
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Total Spent
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Joined
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {mockUsers.map((user) => (
                                                <tr
                                                    key={user.id}
                                                    className="border-b border-border hover:bg-muted/50"
                                                >
                                                    <td className="p-4">
                                                        <div>
                                                            <p className="font-medium text-foreground">
                                                                {user.name}
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                {user.email}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <Badge
                                                            className={getStatusColor(user.status)}
                                                        >
                                                            {user.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="p-4 text-foreground">
                                                        {user.trips}
                                                    </td>
                                                    <td className="p-4 text-foreground">
                                                        ${user.spent.toLocaleString()}
                                                    </td>
                                                    <td className="p-4 text-sm text-muted-foreground">
                                                        {new Date(user.joined).toLocaleDateString()}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center space-x-2">
                                                            <Button variant="ghost" size="sm">
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            <Button variant="ghost" size="sm">
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Destinations Management */}
                    <TabsContent value="destinations" className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-foreground">
                                Destinations Management
                            </h2>
                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                    <Input
                                        placeholder="Search destinations..."
                                        className="pl-10 w-64"
                                    />
                                </div>
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                    <Plus className="h-4 w-4 mr-2" />
                                    AI Create Destination
                                </Button>
                            </div>
                        </div>

                        {/* AI Creation Card */}
                        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-blue-200 dark:border-blue-800">
                            <CardHeader>
                                <CardTitle className="flex items-center space-x-2">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                                        <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-blue-800 dark:text-blue-200">
                                        AI-Powered Destination Creator
                                    </span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-blue-700 dark:text-blue-300 text-sm">
                                    Describe your destination idea and let AI generate complete
                                    destination details, itineraries, and pricing.
                                </p>
                                <div className="flex items-center space-x-3">
                                    <Input
                                        placeholder="E.g., 'Luxury safari experience in Kenya with cultural immersion'"
                                        className="flex-1"
                                    />
                                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                        Generate with AI
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Destinations Table */}
                        <Card className="bg-card border-border">
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-muted border-b border-border">
                                            <tr>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Destination
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Status
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Bookings
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Revenue
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Rating
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {mockDestinations.map((destination) => (
                                                <tr
                                                    key={destination.id}
                                                    className="border-b border-border hover:bg-muted/50"
                                                >
                                                    <td className="p-4">
                                                        <div>
                                                            <p className="font-medium text-foreground">
                                                                {destination.name}
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                Created with AI Assistant
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <Badge
                                                            className={getStatusColor(
                                                                destination.status
                                                            )}
                                                        >
                                                            {getStatusIcon(destination.status)}
                                                            <span className="ml-1">
                                                                {destination.status}
                                                            </span>
                                                        </Badge>
                                                    </td>
                                                    <td className="p-4 text-foreground">
                                                        {destination.bookings}
                                                    </td>
                                                    <td className="p-4 text-foreground">
                                                        ${destination.revenue.toLocaleString()}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center space-x-1">
                                                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                                            <span className="text-foreground">
                                                                {destination.rating}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center space-x-2">
                                                            <Button variant="ghost" size="sm">
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            <Button variant="ghost" size="sm">
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                className="text-red-600 hover:text-red-700"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Bookings Management */}
                    <TabsContent value="bookings" className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-foreground">
                                Bookings Management
                            </h2>
                            <div className="flex items-center space-x-4">
                                <Badge className="bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700">
                                    {mockBookings.length} Total Bookings
                                </Badge>
                                <Button variant="outline" size="sm">
                                    <Filter className="h-4 w-4 mr-2" />
                                    Filters
                                </Button>
                                <Button size="sm">
                                    <Download className="h-4 w-4 mr-2" />
                                    Export
                                </Button>
                            </div>
                        </div>

                        {/* Booking Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                                        <div>
                                            <p className="text-lg font-bold text-green-900 dark:text-green-100">
                                                {
                                                    mockBookings.filter(
                                                        (b) => b.status === 'Confirmed'
                                                    ).length
                                                }
                                            </p>
                                            <p className="text-xs text-green-600 dark:text-green-400">
                                                Confirmed
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800">
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                                        <div>
                                            <p className="text-lg font-bold text-yellow-900 dark:text-yellow-100">
                                                {
                                                    mockBookings.filter(
                                                        (b) => b.status === 'Pending'
                                                    ).length
                                                }
                                            </p>
                                            <p className="text-xs text-yellow-600 dark:text-yellow-400">
                                                Pending
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <CheckCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                        <div>
                                            <p className="text-lg font-bold text-blue-900 dark:text-blue-100">
                                                {
                                                    mockBookings.filter(
                                                        (b) => b.status === 'Completed'
                                                    ).length
                                                }
                                            </p>
                                            <p className="text-xs text-blue-600 dark:text-blue-400">
                                                Completed
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-800">
                                <CardContent className="p-4">
                                    <div className="flex items-center space-x-2">
                                        <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
                                        <div>
                                            <p className="text-lg font-bold text-red-900 dark:text-red-100">
                                                {
                                                    mockBookings.filter(
                                                        (b) => b.status === 'Cancelled'
                                                    ).length
                                                }
                                            </p>
                                            <p className="text-xs text-red-600 dark:text-red-400">
                                                Cancelled
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Bookings Table */}
                        <Card className="bg-card border-border">
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-muted border-b border-border">
                                            <tr>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Booking ID
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Customer
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Destination
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Amount
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Date
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Status
                                                </th>
                                                <th className="text-left p-4 font-medium text-foreground">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {mockBookings.map((booking) => (
                                                <tr
                                                    key={booking.id}
                                                    className="border-b border-border hover:bg-muted/50"
                                                >
                                                    <td className="p-4">
                                                        <p className="font-mono text-sm text-blue-600 dark:text-blue-400">
                                                            {booking.id}
                                                        </p>
                                                    </td>
                                                    <td className="p-4">
                                                        <p className="font-medium text-foreground">
                                                            {booking.user}
                                                        </p>
                                                    </td>
                                                    <td className="p-4">
                                                        <p className="text-foreground">
                                                            {booking.destination}
                                                        </p>
                                                    </td>
                                                    <td className="p-4">
                                                        <p className="font-medium text-foreground">
                                                            ${booking.amount.toLocaleString()}
                                                        </p>
                                                    </td>
                                                    <td className="p-4">
                                                        <p className="text-sm text-muted-foreground">
                                                            {new Date(
                                                                booking.date
                                                            ).toLocaleDateString()}
                                                        </p>
                                                    </td>
                                                    <td className="p-4">
                                                        <Badge
                                                            className={getStatusColor(
                                                                booking.status
                                                            )}
                                                        >
                                                            {getStatusIcon(booking.status)}
                                                            <span className="ml-1">
                                                                {booking.status}
                                                            </span>
                                                        </Badge>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center space-x-2">
                                                            <Button variant="ghost" size="sm">
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            <Button variant="ghost" size="sm">
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Analytics */}
                    <TabsContent value="analytics" className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-foreground">
                                Analytics & Reports
                            </h2>
                            <div className="flex items-center space-x-4">
                                <select className="px-3 py-2 border border-border rounded-lg bg-background text-foreground">
                                    <option>Last 30 days</option>
                                    <option>Last 3 months</option>
                                    <option>Last 6 months</option>
                                    <option>Last year</option>
                                </select>
                                <Button size="sm">
                                    <Download className="h-4 w-4 mr-2" />
                                    Export Report
                                </Button>
                            </div>
                        </div>

                        {/* Analytics Cards */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <BarChart3 className="h-5 w-5 text-blue-600" />
                                        <span>Revenue Trends</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">
                                                This Month
                                            </span>
                                            <span className="font-bold text-green-600">+15.2%</span>
                                        </div>
                                        <div className="w-full bg-muted rounded-full h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full"
                                                style={{ width: '75%' }}
                                            ></div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <p className="text-muted-foreground">Target</p>
                                                <p className="font-bold text-foreground">
                                                    $120,000
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-muted-foreground">Achieved</p>
                                                <p className="font-bold text-blue-600">$90,000</p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <PieChart className="h-5 w-5 text-green-600" />
                                        <span>Destination Performance</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {mockDestinations.slice(0, 3).map((dest, index) => (
                                            <div
                                                key={dest.id}
                                                className="flex items-center justify-between"
                                            >
                                                <div className="flex items-center space-x-3">
                                                    <div
                                                        className={`w-3 h-3 rounded-full ${
                                                            index === 0
                                                                ? 'bg-blue-500'
                                                                : index === 1
                                                                  ? 'bg-green-500'
                                                                  : 'bg-yellow-500'
                                                        }`}
                                                    ></div>
                                                    <span className="text-sm text-foreground">
                                                        {dest.name}
                                                    </span>
                                                </div>
                                                <span className="text-sm font-medium text-foreground">
                                                    {dest.bookings}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <Users className="h-5 w-5 text-purple-600" />
                                        <span>Customer Insights</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">
                                                Avg. Trip Value
                                            </span>
                                            <span className="font-bold text-foreground">
                                                $2,450
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">
                                                Customer Retention
                                            </span>
                                            <span className="font-bold text-green-600">78%</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">
                                                Satisfaction Score
                                            </span>
                                            <div className="flex items-center space-x-1">
                                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                                <span className="font-bold text-foreground">
                                                    4.8
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <TrendingUp className="h-5 w-5 text-orange-600" />
                                        <span>Growth Metrics</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">New Users</span>
                                            <span className="font-bold text-blue-600">+12.5%</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">
                                                Booking Rate
                                            </span>
                                            <span className="font-bold text-green-600">+8.2%</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">
                                                Revenue Growth
                                            </span>
                                            <span className="font-bold text-purple-600">
                                                +15.7%
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Settings */}
                    <TabsContent value="settings" className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-foreground">
                                System Settings
                            </h2>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                Save All Changes
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <Globe className="h-5 w-5 text-blue-600" />
                                        <span>Platform Configuration</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Platform Name
                                        </label>
                                        <Input defaultValue="Jadwala Travel" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Support Email
                                        </label>
                                        <Input defaultValue="support@jadwala.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Default Currency
                                        </label>
                                        <select className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground">
                                            <option>USD ($)</option>
                                            <option>EUR (€)</option>
                                            <option>GBP (£)</option>
                                        </select>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <Settings className="h-5 w-5 text-green-600" />
                                        <span>AI Configuration</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            AI Model Provider
                                        </label>
                                        <select className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground">
                                            <option>OpenAI GPT-4</option>
                                            <option>Claude-3</option>
                                            <option>Gemini Pro</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            API Key Status
                                        </label>
                                        <div className="flex items-center space-x-2">
                                            <Badge className="bg-green-100 text-green-700 border-green-200 dark:bg-green-900/50 dark:text-green-200 dark:border-green-700">
                                                <CheckCircle className="h-3 w-3 mr-1" />
                                                Connected
                                            </Badge>
                                            <Button variant="outline" size="sm">
                                                Update Key
                                            </Button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Monthly API Usage
                                        </label>
                                        <div className="text-sm text-muted-foreground">
                                            15,420 / 50,000 requests used this month
                                        </div>
                                        <div className="w-full bg-muted rounded-full h-2 mt-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full"
                                                style={{ width: '30%' }}
                                            ></div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <DollarSign className="h-5 w-5 text-purple-600" />
                                        <span>Payment Settings</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Payment Processor
                                        </label>
                                        <select className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground">
                                            <option>Stripe</option>
                                            <option>PayPal</option>
                                            <option>Square</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Commission Rate (%)
                                        </label>
                                        <Input defaultValue="5.5" type="number" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Refund Policy (days)
                                        </label>
                                        <Input defaultValue="14" type="number" />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="bg-card border-border">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <Calendar className="h-5 w-5 text-orange-600" />
                                        <span>Booking Settings</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Advance Booking (days)
                                        </label>
                                        <Input defaultValue="30" type="number" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Auto-confirmation
                                        </label>
                                        <select className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground">
                                            <option>Enabled</option>
                                            <option>Manual Review</option>
                                            <option>Disabled</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Waitlist Management
                                        </label>
                                        <select className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground">
                                            <option>Automatic</option>
                                            <option>Manual</option>
                                        </select>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
