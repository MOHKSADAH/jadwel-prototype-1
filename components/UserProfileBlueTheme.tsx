import { useNavigate, useLocation } from 'react-router';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import {
    ArrowLeft,
    User,
    MapPin,
    Calendar,
    Camera,
    Settings,
    CreditCard,
    Bell,
    Shield,
    Star,
    Clock,
    Edit3,
    Save,
    X,
    Accessibility,
    Volume2,
    Award,
    Plane,
    Eye,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';
import { useTheme } from './ThemeContext';

const upcomingTrips = [
    {
        id: 1,
        destination: 'Tropical Paradise, Maldives',
        dates: 'Mar 15 - Mar 22, 2025',
        status: 'Confirmed',
        image: 'https://images.unsplash.com/photo-1729826753161-23da6fe74c6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzU2NTYzMjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        price: '$2,899',
    },
    {
        id: 2,
        destination: 'Swiss Alps Adventure',
        dates: 'Jul 10 - Jul 17, 2025',
        status: 'Pending',
        image: 'https://images.unsplash.com/photo-1647291718042-676c0428fc25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY0OTE3OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        price: '$1,850',
    },
];

const tripHistory = [
    {
        id: 1,
        destination: 'Desert Expedition, Morocco',
        dates: 'Nov 5 - Nov 12, 2024',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1541789094913-f3809a8f3ba5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkZXNlcnQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU2NTc0MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    {
        id: 2,
        destination: 'Urban Explorer, Dubai',
        dates: 'Aug 20 - Aug 25, 2024',
        rating: 4,
        image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY1NjA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
];

export function UserProfile() {
    const navigate = useNavigate();
    const { darkMode, accessibilitySettings, updateAccessibilitySettings } = useTheme();
    const [isEditing, setIsEditing] = useState(false);
    const [userInfo, setUserInfo] = useState({
        name: 'Sarah Johnson',
        email: 'sarah.johnson@email.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        bio: 'Adventure seeker and culture enthusiast. Love exploring new destinations and trying local cuisines.',
        travelStyle: 'Adventure & Culture',
        notifications: {
            email: true,
            sms: false,
            push: true,
        },
    });

    const handleSave = () => {
        setIsEditing(false);
        // Here you would typically save to backend
    };

    const handleCancel = () => {
        setIsEditing(false);
        // Reset any changes
    };

    return (
        <div
            className={`min-h-screen bg-background transition-all duration-300 ${
                accessibilitySettings.largeText ? 'text-lg' : ''
            } ${accessibilitySettings.highContrast ? 'contrast-125 brightness-110' : ''}`}
        >
            {/* Header */}
            <div className="bg-background/90 border-b border-border backdrop-blur-sm sticky top-0 z-40">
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
                                Back to Home
                            </Button>
                            <div>
                                <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-500">
                                    My Profile
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Manage your account and travel preferences
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Badge className="bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700">
                                <User className="h-3 w-3 mr-1" />
                                Premium Member
                            </Badge>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Profile Sidebar */}
                        <div className="lg:col-span-1">
                            <Card className="bg-card border-border shadow-lg">
                                <CardContent className="p-6 text-center">
                                    <div className="relative inline-block mb-4">
                                        <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl mx-auto">
                                            SJ
                                        </div>
                                        <Button
                                            size="sm"
                                            className="absolute -bottom-1 -right-1 rounded-full w-8 h-8 p-0 bg-blue-600 hover:bg-blue-700"
                                        >
                                            <Camera className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    <h2 className="text-xl mb-1 text-foreground">
                                        {userInfo.name}
                                    </h2>
                                    <p className="mb-2 text-muted-foreground">{userInfo.email}</p>
                                    <Badge variant="secondary" className="mb-4">
                                        {userInfo.travelStyle}
                                    </Badge>

                                    <div className="text-sm text-muted-foreground space-y-2">
                                        <div className="flex items-center justify-center space-x-1">
                                            <MapPin className="h-4 w-4" />
                                            <span>{userInfo.location}</span>
                                        </div>
                                        <div className="flex items-center justify-center space-x-1">
                                            <Calendar className="h-4 w-4" />
                                            <span>Member since 2022</span>
                                        </div>
                                    </div>

                                    <Separator className="my-4" />

                                    <div className="text-sm">
                                        <div className="flex justify-between mb-2">
                                            <span>Trips Completed</span>
                                            <span className="font-medium">12</span>
                                        </div>
                                        <div className="flex justify-between mb-2">
                                            <span>Countries Visited</span>
                                            <span className="font-medium">8</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Travel Points</span>
                                            <span className="font-medium text-blue-600">2,840</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-3">
                            <Tabs defaultValue="overview" className="w-full">
                                <TabsList className="grid w-full grid-cols-4 bg-muted">
                                    <TabsTrigger
                                        value="overview"
                                        className="flex items-center space-x-2"
                                    >
                                        <User className="h-4 w-4" />
                                        <span className="hidden sm:inline">Overview</span>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="trips"
                                        className="flex items-center space-x-2"
                                    >
                                        <Plane className="h-4 w-4" />
                                        <span className="hidden sm:inline">My Trips</span>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="accessibility"
                                        className="flex items-center space-x-2"
                                    >
                                        <Accessibility className="h-4 w-4" />
                                        <span className="hidden sm:inline">Access</span>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="settings"
                                        className="flex items-center space-x-2"
                                    >
                                        <Settings className="h-4 w-4" />
                                        <span className="hidden sm:inline">Settings</span>
                                    </TabsTrigger>
                                </TabsList>

                                {/* Overview Tab */}
                                <TabsContent value="overview" className="mt-6">
                                    <div className="space-y-6">
                                        {/* Profile Information */}
                                        <Card className="bg-card border-border shadow-lg">
                                            <CardHeader className="flex flex-row items-center justify-between">
                                                <CardTitle className="text-foreground">
                                                    Profile Information
                                                </CardTitle>
                                                {!isEditing ? (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => setIsEditing(true)}
                                                        className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                                                    >
                                                        <Edit3 className="h-4 w-4 mr-2" />
                                                        Edit
                                                    </Button>
                                                ) : (
                                                    <div className="flex space-x-2">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={handleCancel}
                                                        >
                                                            <X className="h-4 w-4 mr-2" />
                                                            Cancel
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            onClick={handleSave}
                                                            className="bg-blue-600 hover:bg-blue-700"
                                                        >
                                                            <Save className="h-4 w-4 mr-2" />
                                                            Save
                                                        </Button>
                                                    </div>
                                                )}
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div>
                                                        <Label htmlFor="name">Full Name</Label>
                                                        <Input
                                                            id="name"
                                                            value={userInfo.name}
                                                            onChange={(e) =>
                                                                setUserInfo((prev) => ({
                                                                    ...prev,
                                                                    name: e.target.value,
                                                                }))
                                                            }
                                                            disabled={!isEditing}
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="email">Email</Label>
                                                        <Input
                                                            id="email"
                                                            value={userInfo.email}
                                                            onChange={(e) =>
                                                                setUserInfo((prev) => ({
                                                                    ...prev,
                                                                    email: e.target.value,
                                                                }))
                                                            }
                                                            disabled={!isEditing}
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="phone">Phone</Label>
                                                        <Input
                                                            id="phone"
                                                            value={userInfo.phone}
                                                            onChange={(e) =>
                                                                setUserInfo((prev) => ({
                                                                    ...prev,
                                                                    phone: e.target.value,
                                                                }))
                                                            }
                                                            disabled={!isEditing}
                                                        />
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="location">Location</Label>
                                                        <Input
                                                            id="location"
                                                            value={userInfo.location}
                                                            onChange={(e) =>
                                                                setUserInfo((prev) => ({
                                                                    ...prev,
                                                                    location: e.target.value,
                                                                }))
                                                            }
                                                            disabled={!isEditing}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <Label htmlFor="bio">Bio</Label>
                                                    <Textarea
                                                        id="bio"
                                                        value={userInfo.bio}
                                                        onChange={(e) =>
                                                            setUserInfo((prev) => ({
                                                                ...prev,
                                                                bio: e.target.value,
                                                            }))
                                                        }
                                                        disabled={!isEditing}
                                                        rows={3}
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {/* Upcoming Trips */}
                                        <Card className="bg-card border-border">
                                            <CardHeader>
                                                <CardTitle>Upcoming Trips</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="space-y-4">
                                                    {upcomingTrips.map((trip) => (
                                                        <div
                                                            key={trip.id}
                                                            className="flex items-center space-x-4 p-4 border border-border rounded-lg"
                                                        >
                                                            <ImageWithFallback
                                                                src={trip.image}
                                                                alt={trip.destination}
                                                                className="w-16 h-16 object-cover rounded-lg"
                                                            />
                                                            <div className="flex-1">
                                                                <h3 className="font-medium">
                                                                    {trip.destination}
                                                                </h3>
                                                                <p className="text-sm text-muted-foreground flex items-center space-x-1">
                                                                    <Calendar className="h-3 w-3" />
                                                                    <span>{trip.dates}</span>
                                                                </p>
                                                            </div>
                                                            <div className="text-right">
                                                                <Badge
                                                                    variant={
                                                                        trip.status === 'Confirmed'
                                                                            ? 'default'
                                                                            : 'secondary'
                                                                    }
                                                                    className={
                                                                        trip.status === 'Confirmed'
                                                                            ? 'bg-green-600 hover:bg-green-700'
                                                                            : ''
                                                                    }
                                                                >
                                                                    {trip.status}
                                                                </Badge>
                                                                <p className="text-sm font-medium text-blue-600 mt-2">
                                                                    {trip.price}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </TabsContent>

                                {/* Trips Tab */}
                                <TabsContent value="trips" className="mt-6">
                                    <div className="space-y-6">
                                        {/* Trip History */}
                                        <Card className="bg-card border-border">
                                            <CardHeader>
                                                <CardTitle>Trip History</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="space-y-4">
                                                    {tripHistory.map((trip) => (
                                                        <div
                                                            key={trip.id}
                                                            className="flex items-center space-x-4 p-4 border border-border rounded-lg"
                                                        >
                                                            <ImageWithFallback
                                                                src={trip.image}
                                                                alt={trip.destination}
                                                                className="w-16 h-16 object-cover rounded-lg"
                                                            />
                                                            <div className="flex-1">
                                                                <h3 className="font-medium">
                                                                    {trip.destination}
                                                                </h3>
                                                                <p className="text-sm text-muted-foreground flex items-center space-x-1">
                                                                    <Clock className="h-3 w-3" />
                                                                    <span>{trip.dates}</span>
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center space-x-1">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        className={`h-4 w-4 ${
                                                                            i < trip.rating
                                                                                ? 'text-yellow-400 fill-yellow-400'
                                                                                : 'text-gray-300'
                                                                        }`}
                                                                    />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {/* Travel Stats */}
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <Card className="bg-card border-border">
                                                <CardContent className="p-6 text-center">
                                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                                        12
                                                    </div>
                                                    <p className="text-muted-foreground">
                                                        Trips Completed
                                                    </p>
                                                </CardContent>
                                            </Card>
                                            <Card className="bg-card border-border">
                                                <CardContent className="p-6 text-center">
                                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                                        8
                                                    </div>
                                                    <p className="text-muted-foreground">
                                                        Countries Visited
                                                    </p>
                                                </CardContent>
                                            </Card>
                                            <Card className="bg-card border-border">
                                                <CardContent className="p-6 text-center">
                                                    <div className="text-2xl font-bold text-blue-600 mb-2">
                                                        2,840
                                                    </div>
                                                    <p className="text-muted-foreground">
                                                        Travel Points
                                                    </p>
                                                </CardContent>
                                            </Card>
                                        </div>
                                    </div>
                                </TabsContent>

                                {/* Accessibility Tab */}
                                <TabsContent value="accessibility" className="mt-6">
                                    <div className="space-y-6">
                                        <Card className="bg-card border-border shadow-lg">
                                            <CardHeader>
                                                <CardTitle className="flex items-center space-x-2">
                                                    <Accessibility className="h-5 w-5 text-blue-500" />
                                                    <span>Accessibility Options</span>
                                                </CardTitle>
                                                <p className="text-sm text-muted-foreground">
                                                    Customize your experience to make Jadwala more
                                                    accessible and comfortable for you.
                                                </p>
                                            </CardHeader>
                                            <CardContent className="space-y-6">
                                                {/* Visual Accessibility */}
                                                <div className="space-y-4">
                                                    <h4 className="font-medium text-foreground flex items-center space-x-2">
                                                        <Eye className="h-4 w-4 text-blue-500" />
                                                        <span>Visual Accessibility</span>
                                                    </h4>

                                                    <div
                                                        className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                                                            accessibilitySettings.highContrast
                                                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                                                : 'border-border'
                                                        }`}
                                                    >
                                                        <div>
                                                            <p className="font-medium text-foreground">
                                                                High Contrast
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                Increase contrast for better
                                                                visibility
                                                            </p>
                                                            {accessibilitySettings.highContrast && (
                                                                <p className="text-xs text-blue-600 mt-1">
                                                                    ✓ High contrast mode is active
                                                                </p>
                                                            )}
                                                        </div>
                                                        <Switch
                                                            checked={
                                                                accessibilitySettings.highContrast
                                                            }
                                                            onCheckedChange={(checked) =>
                                                                updateAccessibilitySettings({
                                                                    highContrast: checked,
                                                                })
                                                            }
                                                        />
                                                    </div>

                                                    <div
                                                        className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                                                            accessibilitySettings.largeText
                                                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                                                : 'border-border'
                                                        }`}
                                                    >
                                                        <div>
                                                            <p className="font-medium text-foreground">
                                                                Large Text
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                Increase text size throughout the
                                                                app
                                                            </p>
                                                            {accessibilitySettings.largeText && (
                                                                <p className="text-xs text-blue-600 mt-1">
                                                                    ✓ Large text is enabled
                                                                </p>
                                                            )}
                                                        </div>
                                                        <Switch
                                                            checked={
                                                                accessibilitySettings.largeText
                                                            }
                                                            onCheckedChange={(checked) =>
                                                                updateAccessibilitySettings({
                                                                    largeText: checked,
                                                                })
                                                            }
                                                        />
                                                    </div>

                                                    <div
                                                        className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                                                            accessibilitySettings.colorBlind
                                                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                                                : 'border-border'
                                                        }`}
                                                    >
                                                        <div>
                                                            <p className="font-medium text-foreground">
                                                                Color Blind Support
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                Enhanced color patterns and
                                                                indicators
                                                            </p>
                                                            {accessibilitySettings.colorBlind && (
                                                                <div className="flex items-center space-x-2 mt-2">
                                                                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                                                                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                                                                    <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                                                                    <p className="text-xs text-blue-600">
                                                                        Enhanced color patterns
                                                                        active
                                                                    </p>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <Switch
                                                            checked={
                                                                accessibilitySettings.colorBlind
                                                            }
                                                            onCheckedChange={(checked) =>
                                                                updateAccessibilitySettings({
                                                                    colorBlind: checked,
                                                                })
                                                            }
                                                        />
                                                    </div>
                                                </div>

                                                <Separator />

                                                {/* Screen Reader Support */}
                                                <div className="space-y-4">
                                                    <h4 className="font-medium text-foreground flex items-center space-x-2">
                                                        <Volume2 className="h-4 w-4 text-purple-500" />
                                                        <span>Screen Reader</span>
                                                    </h4>

                                                    <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                                                        <div>
                                                            <p className="font-medium text-foreground">
                                                                Screen Reader Support
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                Enhanced compatibility with screen
                                                                reading software
                                                            </p>
                                                        </div>
                                                        <Switch
                                                            checked={
                                                                accessibilitySettings.screenReader
                                                            }
                                                            onCheckedChange={(checked) =>
                                                                updateAccessibilitySettings({
                                                                    screenReader: checked,
                                                                })
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </TabsContent>

                                {/* Settings Tab */}
                                <TabsContent value="settings" className="mt-6">
                                    <div className="space-y-6">
                                        <Card className="bg-card border-border shadow-lg">
                                            <CardHeader>
                                                <CardTitle className="flex items-center space-x-2 text-foreground">
                                                    <Bell className="h-5 w-5 text-blue-500" />
                                                    <span>Notifications</span>
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-6">
                                                <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                                                    <div>
                                                        <p className="font-medium text-foreground">
                                                            Email Notifications
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Receive trip updates and offers via
                                                            email
                                                        </p>
                                                    </div>
                                                    <Switch
                                                        checked={userInfo.notifications.email}
                                                        onCheckedChange={(checked) =>
                                                            setUserInfo((prev) => ({
                                                                ...prev,
                                                                notifications: {
                                                                    ...prev.notifications,
                                                                    email: checked,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                                                    <div>
                                                        <p className="font-medium text-foreground">
                                                            SMS Notifications
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Receive urgent updates via SMS
                                                        </p>
                                                    </div>
                                                    <Switch
                                                        checked={userInfo.notifications.sms}
                                                        onCheckedChange={(checked) =>
                                                            setUserInfo((prev) => ({
                                                                ...prev,
                                                                notifications: {
                                                                    ...prev.notifications,
                                                                    sms: checked,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                                <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                                                    <div>
                                                        <p className="font-medium text-foreground">
                                                            Push Notifications
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Receive app notifications
                                                        </p>
                                                    </div>
                                                    <Switch
                                                        checked={userInfo.notifications.push}
                                                        onCheckedChange={(checked) =>
                                                            setUserInfo((prev) => ({
                                                                ...prev,
                                                                notifications: {
                                                                    ...prev.notifications,
                                                                    push: checked,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>

                                        <Card className="bg-card border-border">
                                            <CardHeader>
                                                <CardTitle className="flex items-center space-x-2">
                                                    <Shield className="h-5 w-5" />
                                                    <span>Privacy & Security</span>
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                <Button
                                                    variant="outline"
                                                    className="w-full justify-start border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                                                >
                                                    Change Password
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className="w-full justify-start border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                                                >
                                                    Two-Factor Authentication
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    className="w-full justify-start border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                                                >
                                                    Download My Data
                                                </Button>
                                                <Button
                                                    variant="destructive"
                                                    className="w-full justify-start"
                                                >
                                                    Delete Account
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
