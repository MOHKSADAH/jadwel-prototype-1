import { useNavigate, useLocation } from 'react-router';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star, MapPin, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const destinations = [
    {
        id: 1,
        name: 'Capital Discovery',
        location: 'Riyadh',
        image: 'https://images.unsplash.com/photo-1492763204268-fa0b1a55f143?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSaXlhZGglMjBTYXVkaSUyMEFyYWJpYSUyMGNpdHklMjBza3lsaW5lfGVufDF8fHx8MTc1NzE1MTkxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.8,
        reviews: 2347,
        duration: '5 days',
        price: 'SAR 3,500',
        category: 'City',
        description:
            "Modern skylines, traditional souks, and the heart of Saudi Arabia's transformation.",
    },
    {
        id: 2,
        name: 'Red Sea Gateway',
        location: 'Jeddah',
        image: 'https://images.unsplash.com/photo-1714570629600-a16f4534634e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxKZWRkYWglMjBTYXVkaSUyMEFyYWJpYSUyMFJlZCUyMFNlYSUyMGNvYXN0fGVufDF8fHx8MTc1NzE1MTkyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 1853,
        duration: '4 days',
        price: 'SAR 2,800',
        category: 'Beach',
        description: 'Historic Al-Balad district, Red Sea diving, and coastal beauty.',
    },
    {
        id: 3,
        name: 'Ancient Heritage',
        location: 'AlUla',
        image: 'https://images.unsplash.com/photo-1716747713184-147ea0e811be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBbFVsYSUyMFNhdWRpJTIwQXJhYmlhJTIwYW5jaWVudCUyMHJvY2slMjBmb3JtYXRpb25zfGVufDF8fHx8MTc1NzE1MTkyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 1247,
        duration: '3 days',
        price: 'SAR 2,200',
        category: 'Culture',
        description:
            'UNESCO World Heritage sites, Nabataean tombs, and stunning desert landscapes.',
    },
    {
        id: 4,
        name: 'Mountain Retreat',
        location: 'Abha',
        image: 'https://images.unsplash.com/photo-1644479871394-62417a585e08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBYmhhJTIwU2F1ZGklMjBBcmFiaWElMjBtb3VudGFpbnMlMjBncmVlbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NTcxNTE5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.7,
        reviews: 892,
        duration: '4 days',
        price: 'SAR 1,950',
        category: 'Mountain',
        description: 'Cool mountain climate, lush forests, and traditional Asiri architecture.',
    },
];

const categories = ['All', 'Beach', 'City', 'Culture', 'Mountain', 'Adventure'];

export function FeaturedDestinations() {
    const navigate = useNavigate();
    return (
        <section className="py-20 bg-gradient-to-br from-blue-50/30 to-blue-100/30 dark:from-blue-950/30 dark:to-blue-900/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl mb-4 text-foreground">
                        Featured Destinations in the Kingdom
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Discover our curated selection of exceptional destinations throughout Saudi
                        Arabia
                    </p>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((category) => (
                        <Badge
                            key={category}
                            variant={category === 'All' ? 'default' : 'secondary'}
                            className={`px-4 py-2 cursor-pointer transition-colors ${
                                category === 'All'
                                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                    : 'hover:bg-accent'
                            }`}
                        >
                            {category}
                        </Badge>
                    ))}
                </div>

                {/* Destination Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {destinations.map((destination) => (
                        <Card
                            key={destination.id}
                            className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border bg-card cursor-pointer"
                            onClick={() =>
                                navigate(
                                    `/destinations/${destination.name.toLowerCase().replace(/\s+/g, '-')}`
                                )
                            }
                        >
                            <div className="relative overflow-hidden">
                                <ImageWithFallback
                                    src={destination.image}
                                    alt={destination.name}
                                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background">
                                    {destination.category}
                                </Badge>
                                <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                    <span className="text-xs text-foreground">
                                        {destination.rating}
                                    </span>
                                </div>
                            </div>

                            <CardContent className="p-6">
                                <h3 className="mb-2 text-foreground">{destination.name}</h3>
                                <div className="flex items-center space-x-1 mb-3 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    <span className="text-sm">{destination.location}</span>
                                </div>

                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                    {destination.description}
                                </p>

                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                                        <Clock className="h-4 w-4" />
                                        <span>{destination.duration}</span>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        {destination.reviews} reviews
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-lg text-blue-600 dark:text-blue-400">
                                            {destination.price}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            {' '}
                                            per person
                                        </span>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="bg-blue-600 hover:bg-blue-700 text-white"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(
                                                `/destinations/${destination.name.toLowerCase().replace(/\s+/g, '-')}`
                                            );
                                        }}
                                    >
                                        View Details
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Button
                        variant="outline"
                        size="lg"
                        className="px-8 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                        onClick={() => navigate('/destinations')}
                    >
                        View All Destinations
                    </Button>
                </div>
            </div>
        </section>
    );
}
