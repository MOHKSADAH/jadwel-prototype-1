import { useNavigate, useLocation } from 'react-router';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
    Star,
    MapPin,
    Clock,
    Users,
    Calendar,
    Camera,
    Utensils,
    Wifi,
    Car,
    Plane,
    ArrowLeft,
    Heart,
    Share2,
    Check,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';

export function DestinationDetail() {
    const navigate = useNavigate();
    const { state: pageData } = useLocation();

    // Use passed data or fallback to default
    const destination = pageData || {
        id: 1,
        name: 'AlUla Heritage Oasis',
        location: 'AlUla, Northern Region',
        image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8YWx1bGElMjBzYXVkaSUyMGFyYWJpYXxlbnwxfHx8fDE3NTY1NjMyNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 2847,
        duration: '7 days',
        price: 'SAR 10,896',
        category: 'Heritage',
        description:
            "Discover the ancient wonders of AlUla with its remarkable rock formations, historic tombs, and UNESCO World Heritage sites. This journey through time offers the perfect blend of cultural immersion and natural beauty in Saudi Arabia's most captivating destination.",
    };

    const activities = [
        {
            name: 'Hegra Archaeological Site Tour',
            image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8YXJjaGFlb2xvZ3klMjBzaXRlfGVufDF8fHx8fDE3NTY1NzQ5NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            duration: '3 hours',
            price: 'SAR 334',
        },
        {
            name: 'Desert Safari & Stargazing',
            image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZGVzZXJ0JTIwc2FmYXJpfGVufDF8fHx8fDE3NTY1NzEzNDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            duration: 'Full day',
            price: 'SAR 1,123',
        },
    ];

    const amenities = [
        { icon: Wifi, name: 'Free WiFi' },
        { icon: Car, name: 'Airport Transfer' },
        { icon: Utensils, name: 'Traditional Meals' },
        { icon: Camera, name: 'Guided Tours' },
    ];

    const highlights = [
        'Ancient Nabatean rock-cut tombs at Hegra',
        'UNESCO World Heritage Site exploration',
        'Traditional Saudi hospitality experiences',
        'Authentic Arabian cuisine',
        'Desert landscape photography',
        'Stargazing in pristine night skies',
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="relative h-96 overflow-hidden">
                <ImageWithFallback
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Navigation */}
                <div className="absolute top-6 left-6">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate('/')}
                        className="bg-background/90 hover:bg-background text-foreground border-blue-600 hover:border-blue-700"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                    </Button>
                </div>

                {/* Actions */}
                <div className="absolute top-6 right-6 flex space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="bg-background/90 hover:bg-background text-foreground border-blue-600 hover:border-blue-700"
                    >
                        <Heart className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="bg-background/90 hover:bg-background text-foreground border-blue-600 hover:border-blue-700"
                    >
                        <Share2 className="h-4 w-4" />
                    </Button>
                </div>

                {/* Title */}
                <div className="absolute bottom-6 left-6 text-white">
                    <Badge className="mb-2 bg-white/20 text-white border-white/30">
                        {destination.category}
                    </Badge>
                    <h1 className="text-4xl mb-2">{destination.name}</h1>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{destination.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{destination.rating}</span>
                            <span>({destination.reviews} reviews)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Content */}
                    <div className="lg:col-span-2">
                        <Tabs defaultValue="overview" className="w-full">
                            <TabsList className="grid w-full grid-cols-3 bg-muted">
                                <TabsTrigger value="overview">Overview</TabsTrigger>
                                <TabsTrigger value="activities">Activities</TabsTrigger>
                                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                            </TabsList>

                            <TabsContent value="overview" className="mt-6">
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-2xl mb-4 text-foreground">
                                            About This Destination
                                        </h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {destination.description} Whether you're seeking
                                            adventure, relaxation, or cultural immersion, this
                                            destination offers something extraordinary for every
                                            type of traveler. From pristine beaches to luxurious
                                            accommodations, every moment is designed to create
                                            lasting memories.
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-xl mb-4 text-foreground">Highlights</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {highlights.map((highlight, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center space-x-3"
                                                >
                                                    <Check className="h-5 w-5 text-green-600" />
                                                    <span className="text-foreground">
                                                        {highlight}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xl mb-4 text-foreground">
                                            Included Amenities
                                        </h3>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                            {amenities.map((amenity, index) => {
                                                const Icon = amenity.icon;
                                                return (
                                                    <div
                                                        key={index}
                                                        className="text-center p-4 border border-border rounded-lg bg-card hover:shadow-md transition-shadow"
                                                    >
                                                        <Icon className="h-8 w-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                                                        <span className="text-sm text-foreground">
                                                            {amenity.name}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xl mb-4 text-foreground">
                                            Best Time to Visit
                                        </h3>
                                        <p className="text-muted-foreground">
                                            The best time to visit AlUla is during the cooler months
                                            from October to March when you'll enjoy pleasant
                                            weather, clear skies, and perfect conditions for outdoor
                                            exploration. The temperature ranges from 15°C to 25°C
                                            during these months, ideal for hiking and sightseeing.
                                        </p>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="activities" className="mt-6">
                                <div className="space-y-6">
                                    <h2 className="text-2xl text-foreground">
                                        Available Activities
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {activities.map((activity, index) => (
                                            <Card
                                                key={index}
                                                className="overflow-hidden hover:shadow-lg transition-shadow bg-card border-border"
                                            >
                                                <ImageWithFallback
                                                    src={activity.image}
                                                    alt={activity.name}
                                                    className="w-full h-48 object-cover"
                                                />
                                                <CardContent className="p-4">
                                                    <h3 className="mb-2 text-foreground">
                                                        {activity.name}
                                                    </h3>
                                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                                        <div className="flex items-center space-x-1">
                                                            <Clock className="h-4 w-4" />
                                                            <span>{activity.duration}</span>
                                                        </div>
                                                        <span className="text-blue-600 dark:text-blue-400">
                                                            {activity.price}
                                                        </span>
                                                    </div>
                                                    <Button
                                                        size="sm"
                                                        className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white"
                                                    >
                                                        Book Activity
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="reviews" className="mt-6">
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-2xl text-foreground">Guest Reviews</h2>
                                        <div className="flex items-center space-x-2">
                                            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                            <span className="text-xl text-foreground">
                                                {destination.rating}
                                            </span>
                                            <span className="text-muted-foreground">
                                                ({destination.reviews} reviews)
                                            </span>
                                        </div>
                                    </div>

                                    {/* Sample Reviews */}
                                    <div className="space-y-4">
                                        {[1, 2, 3].map((review) => (
                                            <Card key={review} className="bg-card border-border">
                                                <CardContent className="p-4">
                                                    <div className="flex items-center space-x-3 mb-3">
                                                        <div className="w-10 h-10 bg-muted rounded-full"></div>
                                                        <div>
                                                            <p className="text-sm text-foreground">
                                                                Sarah M.
                                                            </p>
                                                            <div className="flex items-center">
                                                                {[1, 2, 3, 4, 5].map((star) => (
                                                                    <Star
                                                                        key={star}
                                                                        className="h-3 w-3 fill-yellow-400 text-yellow-400"
                                                                    />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <p className="text-muted-foreground text-sm">
                                                        "Absolutely incredible experience! The
                                                        overwater bungalow was a dream come true,
                                                        and the staff went above and beyond to make
                                                        our stay memorable."
                                                    </p>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>

                    {/* Booking Sidebar */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-6 bg-card border-border">
                            <CardContent className="p-6">
                                <div className="mb-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-2xl text-blue-600 dark:text-blue-400">
                                            {destination.price}
                                        </span>
                                        <span className="text-muted-foreground">per person</span>
                                    </div>
                                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                                        <Clock className="h-4 w-4" />
                                        <span>{destination.duration}</span>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm mb-1 text-foreground">
                                            Check-in Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full p-2 border border-border rounded-lg bg-background text-foreground"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm mb-1 text-foreground">
                                            Check-out Date
                                        </label>
                                        <input
                                            type="date"
                                            className="w-full p-2 border border-border rounded-lg bg-background text-foreground"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm mb-1 text-foreground">
                                            Guests
                                        </label>
                                        <select className="w-full p-2 border border-border rounded-lg bg-background text-foreground">
                                            <option>1 Guest</option>
                                            <option>2 Guests</option>
                                            <option>3 Guests</option>
                                            <option>4+ Guests</option>
                                        </select>
                                    </div>
                                </div>

                                <Button
                                    className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white"
                                    onClick={() =>
                                        navigate('/trip-planner', {
                                            state: { location: destination.name },
                                        })
                                    }
                                >
                                    Book Now
                                </Button>

                                <p className="text-center text-sm text-muted-foreground mt-3">
                                    Free cancellation up to 24 hours before
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
