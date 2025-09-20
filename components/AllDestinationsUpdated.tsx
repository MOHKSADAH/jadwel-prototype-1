import { useNavigate, useLocation } from 'react-router';
import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import {
    Star,
    MapPin,
    Clock,
    Search,
    Filter,
    ArrowLeft,
    SlidersHorizontal,
    Globe,
    Camera,
    Navigation,
    RotateCcw,
    Map,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';
import { InteractiveGoogleMap } from './InteractiveGoogleMap';
import { MapSelector } from './MapSelector';
import { LoadingButton } from './LoadingButton';
import { SkipToContent } from './SkipToContent';
import { DestinationGridSkeleton } from './DestinationCardSkeleton';
import { DestinationErrorBoundary } from './DestinationErrorBoundary';

const allDestinations = [
    {
        id: 1,
        name: 'Red Sea Paradise',
        location: 'Jeddah, Saudi Arabia',
        image: 'https://images.unsplash.com/photo-1729826753161-23da6fe74c6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzU2NTYzMjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 2847,
        duration: '7 days',
        price: 10875,
        category: 'Beach',
        continent: 'Saudi Arabia',
        description:
            'Crystal clear Red Sea waters, luxury resorts, and pristine coral reefs along the beautiful Saudi coast.',
    },
    {
        id: 2,
        name: 'Capital City Explorer',
        location: 'Riyadh, Saudi Arabia',
        image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhjaXR5JTIwc2t5bGluZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY1NjA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.8,
        reviews: 1653,
        duration: '5 days',
        price: 5996,
        category: 'City',
        continent: 'Saudi Arabia',
        description:
            'Modern Kingdom Tower, traditional souks, cultural museums, and experience the heart of Saudi Arabia.',
    },
    {
        id: 3,
        name: 'Empty Quarter Adventure',
        location: "Rub' al Khali, Saudi Arabia",
        image: 'https://images.unsplash.com/photo-1541789094913-f3809a8f3ba5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkZXNlcnQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU2NTc0MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.7,
        reviews: 892,
        duration: '6 days',
        price: 4871,
        category: 'Adventure',
        continent: 'Saudi Arabia',
        description:
            "Camel trekking, starlit desert camping, and traditional Bedouin experiences in the world's largest sand desert.",
    },
    {
        id: 4,
        name: 'Mountain Retreat',
        location: 'Abha, Saudi Arabia',
        image: 'https://images.unsplash.com/photo-1647291718042-676c0428fc25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY0OTE3OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.6,
        reviews: 1247,
        duration: '4 days',
        price: 3371,
        category: 'Mountain',
        continent: 'Saudi Arabia',
        description:
            'Cool mountain air, traditional Asiri architecture, and stunning views in the Asir Mountains.',
    },
    {
        id: 5,
        name: 'Ancient Heritage Journey',
        location: 'Al Ula, Saudi Arabia',
        image: 'https://images.unsplash.com/photo-1696340951681-ce059f4b070d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3RlbCUyMHJlc29ydHxlbnwxfHx8fDE3NTY1NTMxODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.8,
        reviews: 3120,
        duration: '8 days',
        price: 6938,
        category: 'Culture',
        continent: 'Saudi Arabia',
        description:
            'Nabataean tombs, ancient rock formations, and UNESCO World Heritage sites in this archaeological wonder.',
    },
    {
        id: 6,
        name: 'Holy Cities Pilgrimage',
        location: 'Mecca & Medina, Saudi Arabia',
        image: 'https://images.unsplash.com/photo-1722409195473-d322e99621e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBwb29sfGVufDF8fHx8MTc1NjU3MTM0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 987,
        duration: '6 days',
        price: 8244,
        category: 'Religious',
        continent: 'Saudi Arabia',
        description:
            "Spiritual journey to Islam's holiest sites, with guided tours and comfortable accommodations.",
    },
];

const categories = ['All', 'Beach', 'City', 'Adventure', 'Mountain', 'Culture', 'Religious'];
const continents = ['All Regions', 'Saudi Arabia'];

export function AllDestinations() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedContinent, setSelectedContinent] = useState('All Regions');
    const [priceRange, setPriceRange] = useState([0, 15000]);
    const [sortBy, setSortBy] = useState('popular');
    const [isLoading, setIsLoading] = useState(false);
    const [showMap, setShowMap] = useState(true);
    const [selectedMapDestination, setSelectedMapDestination] = useState<any>(null);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [voiceSearchActive, setVoiceSearchActive] = useState(false);
    const [useMapSelector, setUseMapSelector] = useState(false);

    // Simulate initial loading
    React.useEffect(() => {
        const timer = setTimeout(() => {
            setIsInitialLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const filteredDestinations = allDestinations
        .filter((dest) => {
            const matchesSearch =
                dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                dest.location.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory =
                selectedCategory === 'All' || dest.category === selectedCategory;
            const matchesContinent =
                selectedContinent === 'All Regions' || dest.continent === selectedContinent;
            const matchesPrice = dest.price >= priceRange[0] && dest.price <= priceRange[1];

            return matchesSearch && matchesCategory && matchesContinent && matchesPrice;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'rating':
                    return b.rating - a.rating;
                default:
                    return b.reviews - a.reviews;
            }
        });

    const handleMapDestinationSelect = (destination: any) => {
        setSelectedMapDestination(destination);
        // Auto-filter to show similar destinations
        if (destination.category && destination.category !== selectedCategory) {
            setSelectedCategory(destination.category);
        }

        // Scroll to the destinations grid smoothly
        const destinationsGrid = document.getElementById('destinations-grid');
        if (destinationsGrid) {
            destinationsGrid.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleViewDestination = async (destination: any) => {
        setIsLoading(true);
        try {
            // Add a small delay to show loading state
            await new Promise((resolve) => setTimeout(resolve, 300));
            navigate(/destinations/, { state: destination });
        } catch (error) {
            console.error('Navigation error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <DestinationErrorBoundary>
            <div className="min-h-screen bg-background">
                <SkipToContent />

                {/* Enhanced Interactive Map Section */}
                {showMap && (
                    <section aria-label="Interactive destination map" className="relative">
                        {useMapSelector ? (
                            <MapSelector onDestinationSelect={handleMapDestinationSelect} />
                        ) : (
                            <InteractiveGoogleMap
                                onDestinationSelect={handleMapDestinationSelect}
                            />
                        )}

                        {/* Map Controls */}
                        <div className="absolute top-4 right-4 z-40 flex space-x-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setUseMapSelector(!useMapSelector)}
                                className="bg-white/90 backdrop-blur-sm border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:bg-gray-900/90 dark:border-blue-400 dark:text-blue-400"
                                aria-label={
                                    useMapSelector ? 'Use Google Maps' : 'Try different maps'
                                }
                            >
                                <Map className="h-4 w-4 mr-2" />
                                {useMapSelector ? 'Google Maps' : 'Try Maps'}
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowMap(false)}
                                className="bg-white/90 backdrop-blur-sm border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:bg-gray-900/90 dark:border-blue-400 dark:text-blue-400"
                                aria-label="Hide interactive map"
                            >
                                <Globe className="h-4 w-4 mr-2" />
                                Hide Map
                            </Button>
                        </div>
                    </section>
                )}

                {/* Enhanced Header */}
                <header className="bg-background border-b border-border sticky top-0 z-30 backdrop-blur-sm bg-background/95">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-4">
                                <LoadingButton
                                    variant="outline"
                                    size="sm"
                                    onClick={() => navigate('/')}
                                    className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                                    aria-label="Return to home page"
                                >
                                    <ArrowLeft className="h-4 w-4 mr-2" />
                                    Back
                                </LoadingButton>
                                <h1 className="text-2xl text-foreground">All Destinations</h1>
                                <Badge variant="secondary" className="animate-pulse-glow">
                                    {filteredDestinations.length} destinations
                                </Badge>
                                {selectedMapDestination && (
                                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 animate-float">
                                        Map: {selectedMapDestination.name}
                                    </Badge>
                                )}
                            </div>

                            {/* Map Toggle for when hidden */}
                            {!showMap && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setShowMap(true)}
                                    className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400"
                                    aria-label="Show interactive map"
                                >
                                    <Globe className="h-4 w-4 mr-2" />
                                    Show Map
                                </Button>
                            )}
                        </div>

                        {/* Enhanced Search and Filters */}
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                            {/* Enhanced Search with Voice Support Indicator */}
                            <div className="relative md:col-span-2">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                <Input
                                    type="text"
                                    placeholder="Search destinations... (Voice search ready)"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-blue-500/50"
                                    aria-label="Search destinations by name, location, or category"
                                    role="searchbox"
                                />
                                {/* Enhanced Voice Search Indicator */}
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                                    <div
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                            voiceSearchActive
                                                ? 'bg-red-500 animate-pulse'
                                                : 'bg-green-500'
                                        }`}
                                        title={
                                            voiceSearchActive
                                                ? 'Voice search active'
                                                : 'Voice search ready'
                                        }
                                        aria-label={
                                            voiceSearchActive
                                                ? 'Voice search is currently active'
                                                : 'Voice search is ready'
                                        }
                                    ></div>
                                    {voiceSearchActive && (
                                        <span className="text-xs text-red-600 font-medium animate-pulse">
                                            Listening...
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Category Filter */}
                            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem key={category} value={category}>
                                            {category}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Continent Filter */}
                            <Select value={selectedContinent} onValueChange={setSelectedContinent}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Region" />
                                </SelectTrigger>
                                <SelectContent>
                                    {continents.map((continent) => (
                                        <SelectItem key={continent} value={continent}>
                                            {continent}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Sort */}
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="popular">Most Popular</SelectItem>
                                    <SelectItem value="rating">Highest Rated</SelectItem>
                                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                                </SelectContent>
                            </Select>

                            {/* Advanced Filter Button */}
                            <LoadingButton
                                variant="outline"
                                className="md:col-span-1 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background btn-enhance"
                                aria-label="Open advanced filters"
                            >
                                <SlidersHorizontal className="h-4 w-4 mr-2" />
                                Filters
                            </LoadingButton>
                        </div>

                        {/* Enhanced Price Range */}
                        <div className="mt-4 max-w-md">
                            <label
                                className="block text-sm mb-2 text-foreground"
                                id="price-range-label"
                            >
                                Price Range: {priceRange[0].toLocaleString()} SAR -{' '}
                                {priceRange[1].toLocaleString()} SAR
                            </label>
                            <Slider
                                value={priceRange}
                                onValueChange={setPriceRange}
                                max={15000}
                                min={0}
                                step={100}
                                className="w-full transition-all duration-300"
                                aria-labelledby="price-range-label"
                                aria-valuetext={`Price range from ${priceRange[0]} to ${priceRange[1]}`}
                            />
                            <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                <span>Budget</span>
                                <span>Luxury</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Enhanced Destinations Grid */}
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Results Summary */}
                    <div className="mb-6 flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                            {searchQuery && (
                                <span>
                                    Search results for "<strong>{searchQuery}</strong>" •{' '}
                                </span>
                            )}
                            Showing {filteredDestinations.length} of {allDestinations.length}{' '}
                            destinations
                        </div>
                        <div className="flex items-center space-x-2">
                            {selectedMapDestination && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSelectedMapDestination(null)}
                                    className="text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                                >
                                    Clear map selection
                                </Button>
                            )}
                        </div>
                    </div>

                    {filteredDestinations.length === 0 ? (
                        <div className="text-center py-12" role="status" aria-live="polite">
                            <div className="animate-float mb-4">
                                <Globe className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                            </div>
                            <h3 className="text-lg mb-2 text-foreground">No destinations found</h3>
                            <p className="text-muted-foreground mb-6">
                                Try adjusting your search criteria or clearing the filters below.
                            </p>
                            <LoadingButton
                                variant="outline"
                                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background btn-enhance"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('All');
                                    setSelectedContinent('All Regions');
                                    setPriceRange([0, 15000]);
                                    setSelectedMapDestination(null);
                                }}
                                aria-label="Reset all search filters"
                            >
                                <RotateCcw className="h-4 w-4 mr-2" />
                                Clear All Filters
                            </LoadingButton>
                        </div>
                    ) : isInitialLoading ? (
                        <div role="status" aria-label="Loading destinations">
                            <DestinationGridSkeleton count={12} />
                            <span className="sr-only">Loading destinations...</span>
                        </div>
                    ) : (
                        <div
                            id="destinations-grid"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                            role="grid"
                            aria-label="Destinations list"
                        >
                            {filteredDestinations.map((destination, index) => (
                                <Card
                                    key={destination.id}
                                    className={`group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-border bg-card animate-float-slow ${
                                        selectedMapDestination?.id === destination.id
                                            ? 'ring-2 ring-blue-500 ring-offset-2 shadow-lg scale-105'
                                            : ''
                                    }`}
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                    onClick={() => handleViewDestination(destination)}
                                    role="gridcell"
                                    tabIndex={0}
                                    aria-label={`View details for ${destination.name} in ${destination.location}`}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            handleViewDestination(destination);
                                        }
                                    }}
                                >
                                    <div className="relative overflow-hidden">
                                        <ImageWithFallback
                                            src={destination.image}
                                            alt={`${destination.name} destination`}
                                            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 animate-ken-burns"
                                        />
                                        <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background transition-all duration-300">
                                            {destination.category}
                                        </Badge>
                                        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1 animate-pulse-glow">
                                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                            <span className="text-xs text-foreground">
                                                {destination.rating}
                                            </span>
                                        </div>

                                        {/* Enhanced overlay for selected map destination */}
                                        {selectedMapDestination?.id === destination.id && (
                                            <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                                                <Badge className="bg-blue-600 text-white animate-bounce">
                                                    <Navigation className="h-3 w-3 mr-1" />
                                                    Selected on Map
                                                </Badge>
                                            </div>
                                        )}
                                    </div>

                                    <CardContent className="p-4">
                                        <h3 className="mb-2 text-foreground group-hover:text-blue-600 transition-colors duration-300">
                                            {destination.name}
                                        </h3>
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
                                                <span className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                                                    {destination.price.toLocaleString()} SAR
                                                </span>
                                                <span className="text-sm text-muted-foreground">
                                                    {' '}
                                                    per person
                                                </span>
                                            </div>
                                            <LoadingButton
                                                size="sm"
                                                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white btn-enhance"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleViewDestination(destination);
                                                }}
                                                isLoading={isLoading}
                                                aria-label={`View details for ${destination.name}`}
                                            >
                                                <Camera className="h-3 w-3 mr-1" />
                                                View Details
                                            </LoadingButton>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </DestinationErrorBoundary>
    );
}
