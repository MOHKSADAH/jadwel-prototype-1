import { useNavigate, useLocation } from 'react-router';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star, MapPin, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';

const destinations = [
    {
        id: 1,
        name: 'Tropical Paradise',
        location: 'Maldives',
        image: 'https://images.unsplash.com/photo-1729826753161-23da6fe74c6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzU2NTYzMjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 2847,
        duration: '7 days',
        price: '$2,899',
        category: 'Beach',
        description: 'Crystal clear waters, overwater bungalows, and pristine coral reefs.',
    },
    {
        id: 2,
        name: 'Urban Explorer',
        location: 'Dubai, UAE',
        image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY1NjA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.8,
        reviews: 1653,
        duration: '5 days',
        price: '$1,599',
        category: 'City',
        description: 'Modern architecture, luxury shopping, and desert adventures.',
    },
    {
        id: 3,
        name: 'Desert Expedition',
        location: 'Sahara, Morocco',
        image: 'https://images.unsplash.com/photo-1541789094913-f3809a8f3ba5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU2NTc0MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.7,
        reviews: 892,
        duration: '6 days',
        price: '$1,299',
        category: 'Adventure',
        description: 'Camel trekking, starlit camping, and ancient kasbahs.',
    },
    {
        id: 4,
        name: 'Cultural Heritage',
        location: 'Angkor, Cambodia',
        image: 'https://images.unsplash.com/photo-1665332025142-54d6daee4173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwdGVtcGxlJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc1NjU3NDE5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 1247,
        duration: '4 days',
        price: '$899',
        category: 'Culture',
        description: 'Ancient temples, rich history, and spiritual experiences.',
    },
];

const categories = ['All', 'Beach', 'City', 'Adventure', 'Culture', 'Mountain'];

export function FeaturedDestinations() {
    const navigate = useNavigate();
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                        Featured Destinations
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover our handpicked collection of extraordinary destinations around the
                        world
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
                                    ? 'bg-blue-600 hover:bg-blue-700'
                                    : 'hover:bg-gray-200'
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
                            className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white cursor-pointer"
                            onClick={() => navigate(/destinations/, { state: destination })}
                        >
                            <div className="relative overflow-hidden">
                                <ImageWithFallback
                                    src={destination.image}
                                    alt={destination.name}
                                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <Badge className="absolute top-3 left-3 bg-white/90 text-gray-900 hover:bg-white">
                                    {destination.category}
                                </Badge>
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                    <span className="text-xs">{destination.rating}</span>
                                </div>
                            </div>

                            <CardContent className="p-6">
                                <h3 className="mb-2">{destination.name}</h3>
                                <div className="flex items-center space-x-1 mb-3 text-gray-600">
                                    <MapPin className="h-4 w-4" />
                                    <span className="text-sm">{destination.location}</span>
                                </div>

                                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                    {destination.description}
                                </p>

                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                                        <Clock className="h-4 w-4" />
                                        <span>{destination.duration}</span>
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {destination.reviews} reviews
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-lg text-blue-600">
                                            {destination.price}
                                        </span>
                                        <span className="text-sm text-gray-500"> per person</span>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="bg-blue-600 hover:bg-blue-700"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(/destinations/, { state: destination });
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
                        className="px-8"
                        onClick={() => navigate('/')}
                    >
                        View All Destinations
                    </Button>
                </div>
            </div>
        </section>
    );
}
