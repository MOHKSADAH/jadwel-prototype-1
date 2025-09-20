import { useNavigate, useLocation } from 'react-router';
import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
    MapPin,
    Star,
    Users,
    Camera,
    Plane,
    Globe,
    Navigation,
    ZoomIn,
    ZoomOut,
    RotateCcw,
    Layers,
    Search,
    Filter,
    Compass,
    Route,
    MapPinIcon,
    Navigation2,
    Satellite,
    Map,
    Mountain,
    Trees,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';

const mapDestinations = [
    {
        id: 1,
        name: 'Maldives',
        region: 'Indian Ocean',
        x: 73,
        y: 65,
        image: 'https://images.unsplash.com/photo-1729826753161-23da6fe74c6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwZGVzdGluYXRpb258ZW58MXx8fHwxNzU2NTYzMjY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        packages: 12,
        category: 'Beach Paradise',
        popular: true,
        price: '$2,899',
        description: 'Crystal clear waters and pristine beaches',
        coordinates: { lat: 1.9777, lng: 73.5362 },
        type: 'island',
    },
    {
        id: 2,
        name: 'Swiss Alps',
        region: 'Europe',
        x: 51,
        y: 25,
        image: 'https://images.unsplash.com/photo-1647291718042-676c0428fc25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY0OTE3OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.8,
        packages: 8,
        category: 'Mountain Adventure',
        popular: true,
        price: '$1,899',
        description: 'Breathtaking alpine views and winter sports',
        coordinates: { lat: 46.8182, lng: 8.2275 },
        type: 'mountain',
    },
    {
        id: 3,
        name: 'Dubai',
        region: 'Middle East',
        x: 56,
        y: 45,
        image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY1NjA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.7,
        packages: 15,
        category: 'Urban Luxury',
        popular: true,
        price: '$1,599',
        description: 'Modern architecture and luxury shopping',
        coordinates: { lat: 25.2048, lng: 55.2708 },
        type: 'city',
    },
    {
        id: 4,
        name: 'Bali',
        region: 'Indonesia',
        x: 85,
        y: 70,
        image: 'https://images.unsplash.com/photo-1696340951681-ce059f4b070d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3RlbCUyMHJlc29ydHxlbnwxfHx8fDE3NTY1NTMxODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.8,
        packages: 18,
        category: 'Cultural Beach',
        popular: true,
        price: '$1,850',
        description: 'Tropical paradise with rich culture',
        coordinates: { lat: -8.3405, lng: 115.092 },
        type: 'island',
    },
    {
        id: 5,
        name: 'Iceland',
        region: 'Nordic',
        x: 45,
        y: 15,
        image: 'https://images.unsplash.com/photo-1722409195473-d322e99621e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBwb29sfGVufDF8fHx8MTc1NjU3MTM0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        packages: 7,
        category: 'Nordic Adventure',
        popular: true,
        price: '$2,199',
        description: 'Land of fire and ice, Northern Lights',
        coordinates: { lat: 64.9631, lng: -19.0208 },
        type: 'country',
    },
    {
        id: 6,
        name: 'Sahara',
        region: 'Morocco',
        x: 48,
        y: 50,
        image: 'https://images.unsplash.com/photo-1541789094913-f3809a8f3ba5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkZXNlcnQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU2NTc0MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.6,
        packages: 6,
        category: 'Desert Expedition',
        popular: false,
        price: '$1,299',
        description: 'Vast desert landscapes and starry nights',
        coordinates: { lat: 25.0, lng: -5.0 },
        type: 'desert',
    },
    {
        id: 7,
        name: 'Tokyo',
        region: 'Japan',
        x: 90,
        y: 35,
        image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY1NjA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.7,
        packages: 22,
        category: 'Cultural City',
        popular: true,
        price: '$2,100',
        description: 'Modern technology meets ancient traditions',
        coordinates: { lat: 35.6762, lng: 139.6503 },
        type: 'city',
    },
    {
        id: 8,
        name: 'New York',
        region: 'USA',
        x: 25,
        y: 30,
        image: 'https://images.unsplash.com/photo-1742516014153-6cae2ae4a6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTY1NjA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.6,
        packages: 28,
        category: 'Urban Explorer',
        popular: true,
        price: '$1,800',
        description: 'The city that never sleeps',
        coordinates: { lat: 40.7128, lng: -74.006 },
        type: 'city',
    },
];

interface RealisticInteractiveMapProps {
    onDestinationSelect?: (destination: any) => void;
}

export function RealisticInteractiveMap({ onDestinationSelect }: RealisticInteractiveMapProps) {
    const navigate = useNavigate();
    const [selectedDestination, setSelectedDestination] = useState<any>(null);
    const [hoveredDestination, setHoveredDestination] = useState<any>(null);
    const [mapZoom, setMapZoom] = useState(1);
    const [mapPosition, setMapPosition] = useState({ x: 0, y: 0 });
    const [searchQuery, setSearchQuery] = useState('');
    const [showSidebar, setShowSidebar] = useState(true);
    const [mapType, setMapType] = useState('terrain');
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const mapRef = useRef<HTMLDivElement>(null);

    const handleDestinationClick = (destination: any) => {
        setSelectedDestination(destination);
        onDestinationSelect?.(destination);
    };

    const resetMapView = () => {
        setMapZoom(1);
        setMapPosition({ x: 0, y: 0 });
    };

    const zoomIn = () => {
        setMapZoom((prev) => Math.min(prev + 0.3, 3));
    };

    const zoomOut = () => {
        setMapZoom((prev) => Math.max(prev - 0.3, 0.5));
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragStart({ x: e.clientX - mapPosition.x, y: e.clientY - mapPosition.y });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging) {
            setMapPosition({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y,
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const filteredDestinations = mapDestinations.filter(
        (dest) =>
            dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dest.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dest.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getDestinationIcon = (type: string) => {
        switch (type) {
            case 'mountain':
                return Mountain;
            case 'island':
                return Plane;
            case 'city':
                return MapPin;
            case 'desert':
                return Navigation2;
            case 'country':
                return Globe;
            default:
                return MapPin;
        }
    };

    return (
        <div className="relative bg-background min-h-[800px] overflow-hidden rounded-2xl border border-border shadow-2xl">
            {/* Google Maps Style Header */}
            <div className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <Globe className="h-6 w-6 text-white" />
                            <h3 className="text-lg font-medium text-white">Jadwala Explorer</h3>
                        </div>
                        <Badge className="bg-white/20 text-white border-white/30">
                            <MapPinIcon className="h-3 w-3 mr-1" />
                            {filteredDestinations.length} destinations
                        </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowSidebar(!showSidebar)}
                            className="text-white hover:bg-white/20 border-white/30"
                        >
                            <Filter className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                                setMapType(mapType === 'satellite' ? 'terrain' : 'satellite')
                            }
                            className="text-white hover:bg-white/20 border-white/30"
                            title={`Switch to ${mapType === 'satellite' ? 'terrain' : 'satellite'} view`}
                        >
                            {mapType === 'satellite' ? (
                                <Map className="h-4 w-4" />
                            ) : (
                                <Satellite className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </div>

                {/* Enhanced Search Bar */}
                <div className="mt-4 max-w-md">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/70" />
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search destinations, regions, or activities..."
                            className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30 focus:border-white/50"
                        />
                    </div>
                </div>
            </div>

            {/* Map Controls */}
            <div className="absolute top-24 right-6 z-20 flex flex-col space-y-2">
                {/* Zoom Controls */}
                <div className="bg-white dark:bg-gray-800 border border-border rounded-lg shadow-lg overflow-hidden">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={zoomIn}
                        className="w-12 h-12 p-0 text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-none border-b border-border"
                    >
                        <ZoomIn className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={zoomOut}
                        className="w-12 h-12 p-0 text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-none border-b border-border"
                    >
                        <ZoomOut className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetMapView}
                        className="w-12 h-12 p-0 text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-none"
                    >
                        <RotateCcw className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            {/* Enhanced Sidebar Panel */}
            {showSidebar && (
                <div className="absolute top-20 left-4 bottom-4 z-20 w-80 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-border rounded-lg shadow-xl overflow-hidden">
                    <div className="h-full flex flex-col">
                        <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-b border-border">
                            <h4 className="font-medium text-foreground mb-2 flex items-center">
                                <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                                Explore Destinations
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                {searchQuery
                                    ? `Found ${filteredDestinations.length} results`
                                    : 'Click on any destination to learn more'}
                            </p>
                        </div>

                        <div className="flex-1 overflow-y-auto p-2">
                            {filteredDestinations.map((destination) => {
                                const IconComponent = getDestinationIcon(destination.type);
                                return (
                                    <div
                                        key={destination.id}
                                        className={`p-3 m-1 rounded-lg cursor-pointer transition-all duration-200 border ${
                                            selectedDestination?.id === destination.id
                                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md'
                                                : 'border-transparent hover:bg-accent hover:shadow-sm'
                                        }`}
                                        onClick={() => handleDestinationClick(destination)}
                                        onMouseEnter={() => setHoveredDestination(destination)}
                                        onMouseLeave={() => setHoveredDestination(null)}
                                    >
                                        <div className="flex items-start space-x-3">
                                            <div className="relative">
                                                <ImageWithFallback
                                                    src={destination.image}
                                                    alt={destination.name}
                                                    className="w-16 h-16 rounded-lg object-cover"
                                                />
                                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                                                    <IconComponent className="h-3 w-3 text-white" />
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h5 className="font-medium text-foreground text-sm truncate">
                                                        {destination.name}
                                                    </h5>
                                                    {destination.popular && (
                                                        <Badge className="bg-orange-100 text-orange-700 text-xs px-1.5 py-0.5 dark:bg-orange-900/50 dark:text-orange-300">
                                                            Hot
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-xs text-muted-foreground mb-2">
                                                    {destination.region}
                                                </p>
                                                <div className="flex items-center space-x-2 mb-2">
                                                    <div className="flex items-center space-x-1">
                                                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                                        <span className="text-xs text-muted-foreground">
                                                            {destination.rating}
                                                        </span>
                                                    </div>
                                                    <Badge
                                                        variant="secondary"
                                                        className="text-xs px-1.5 py-0.5"
                                                    >
                                                        {destination.category}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                                                        {destination.price}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {destination.packages} packages
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="p-4 border-t border-border">
                            <Button
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                                onClick={() => navigate('/')}
                            >
                                <MapPin className="h-4 w-4 mr-2" />
                                View All Destinations
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Enhanced Map Container */}
            <div
                ref={mapRef}
                className={`absolute inset-0 pt-20 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                style={{
                    transform: `scale(${mapZoom}) translate(${mapPosition.x}px, ${mapPosition.y}px)`,
                    transition: isDragging ? 'none' : 'transform 0.3s ease',
                    transformOrigin: 'center center',
                }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
            >
                <div
                    className={`w-full h-full relative ${
                        mapType === 'satellite'
                            ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-green-800'
                            : 'bg-gradient-to-br from-blue-100 via-green-100 to-blue-200 dark:from-slate-900 dark:via-blue-900 dark:to-green-900'
                    }`}
                >
                    {/* Enhanced Background Patterns */}
                    <div className="absolute inset-0">
                        {mapType === 'satellite' ? (
                            // Realistic satellite view
                            <svg viewBox="0 0 1000 500" className="w-full h-full opacity-40">
                                <defs>
                                    <radialGradient id="earthGlow" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
                                        <stop offset="100%" stopColor="rgba(30, 64, 175, 0.1)" />
                                    </radialGradient>
                                    <pattern
                                        id="cityLights"
                                        patternUnits="userSpaceOnUse"
                                        width="50"
                                        height="50"
                                    >
                                        <circle
                                            cx="10"
                                            cy="10"
                                            r="0.5"
                                            fill="rgba(255, 255, 255, 0.8)"
                                        />
                                        <circle
                                            cx="30"
                                            cy="20"
                                            r="0.3"
                                            fill="rgba(255, 255, 255, 0.6)"
                                        />
                                        <circle
                                            cx="20"
                                            cy="35"
                                            r="0.4"
                                            fill="rgba(255, 255, 255, 0.7)"
                                        />
                                        <circle
                                            cx="40"
                                            cy="40"
                                            r="0.2"
                                            fill="rgba(255, 255, 255, 0.5)"
                                        />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#earthGlow)" />
                                <rect width="100%" height="100%" fill="url(#cityLights)" />
                                {/* Continents outline */}
                                <g
                                    opacity="0.3"
                                    stroke="rgba(34, 197, 94, 0.5)"
                                    strokeWidth="1"
                                    fill="none"
                                >
                                    <path d="M100 200 Q200 150 300 200 T500 180 T700 200 Q800 220 900 200" />
                                    <path d="M150 300 Q250 280 350 300 T550 290 T750 310 Q850 330 950 300" />
                                </g>
                            </svg>
                        ) : (
                            // Enhanced terrain view
                            <svg viewBox="0 0 1000 500" className="w-full h-full opacity-30">
                                <defs>
                                    <pattern
                                        id="mountains"
                                        patternUnits="userSpaceOnUse"
                                        width="100"
                                        height="100"
                                    >
                                        <polygon
                                            points="20,80 40,40 60,80"
                                            fill="rgba(156, 163, 175, 0.3)"
                                        />
                                        <polygon
                                            points="50,80 70,30 90,80"
                                            fill="rgba(107, 114, 128, 0.2)"
                                        />
                                    </pattern>
                                    <pattern
                                        id="forests"
                                        patternUnits="userSpaceOnUse"
                                        width="60"
                                        height="60"
                                    >
                                        <circle
                                            cx="30"
                                            cy="30"
                                            r="8"
                                            fill="rgba(34, 197, 94, 0.3)"
                                        />
                                        <circle
                                            cx="15"
                                            cy="45"
                                            r="5"
                                            fill="rgba(34, 197, 94, 0.2)"
                                        />
                                        <circle
                                            cx="45"
                                            cy="45"
                                            r="6"
                                            fill="rgba(34, 197, 94, 0.25)"
                                        />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="50%" fill="url(#mountains)" />
                                <rect y="50%" width="100%" height="50%" fill="url(#forests)" />
                            </svg>
                        )}
                    </div>

                    {/* Ocean/Water Areas */}
                    <div className="absolute inset-0 opacity-20">
                        <svg viewBox="0 0 1000 500" className="w-full h-full">
                            <defs>
                                <pattern
                                    id="waves"
                                    patternUnits="userSpaceOnUse"
                                    width="40"
                                    height="20"
                                >
                                    <path
                                        d="M0 10 Q10 5 20 10 T40 10"
                                        stroke="rgba(59, 130, 246, 0.5)"
                                        fill="none"
                                        strokeWidth="1"
                                    />
                                </pattern>
                            </defs>
                            {/* Ocean areas */}
                            <ellipse
                                cx="150"
                                cy="400"
                                rx="100"
                                ry="50"
                                fill="rgba(59, 130, 246, 0.2)"
                            />
                            <ellipse
                                cx="750"
                                cy="350"
                                rx="120"
                                ry="60"
                                fill="rgba(59, 130, 246, 0.2)"
                            />
                            <ellipse
                                cx="500"
                                cy="450"
                                rx="200"
                                ry="40"
                                fill="rgba(59, 130, 246, 0.2)"
                            />
                            <rect width="100%" height="100%" fill="url(#waves)" opacity="0.3" />
                        </svg>
                    </div>

                    {/* Enhanced Road Network */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                        {/* Continental routes */}
                        <defs>
                            <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.6)" />
                                <stop offset="50%" stopColor="rgba(147, 197, 253, 0.8)" />
                                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.6)" />
                            </linearGradient>
                        </defs>

                        {/* Main intercontinental routes */}
                        <path
                            d="M 20% 30% Q 40% 25% 60% 35% T 90% 35%"
                            stroke="url(#roadGradient)"
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray="15,5"
                        />
                        <path
                            d="M 15% 50% Q 35% 45% 55% 50% T 85% 70%"
                            stroke="url(#roadGradient)"
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray="15,5"
                        />

                        {/* Regional connections */}
                        {mapDestinations
                            .filter((d) => d.popular)
                            .map((dest, index, popularDests) => {
                                if (index === popularDests.length - 1) return null;
                                const next = popularDests[index + 1];
                                return (
                                    <path
                                        key={`road-${dest.id}-${next.id}`}
                                        d={`M ${dest.x}% ${dest.y}% Q ${(dest.x + next.x) / 2}% ${Math.min(dest.y, next.y) - 8}% ${next.x}% ${next.y}%`}
                                        stroke="rgba(59, 130, 246, 0.4)"
                                        strokeWidth="2"
                                        fill="none"
                                        strokeDasharray="8,4"
                                    />
                                );
                            })}
                    </svg>

                    {/* Enhanced Destination Markers */}
                    {filteredDestinations.map((destination, index) => {
                        const isHovered = hoveredDestination?.id === destination.id;
                        const isSelected = selectedDestination?.id === destination.id;
                        const shouldShow =
                            !searchQuery || filteredDestinations.includes(destination);
                        const IconComponent = getDestinationIcon(destination.type);

                        if (!shouldShow) return null;

                        return (
                            <div
                                key={destination.id}
                                className={`absolute group cursor-pointer transform -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-300 ${
                                    isSelected || isHovered ? 'scale-125 z-20' : 'scale-100'
                                }`}
                                style={{
                                    left: `${destination.x}%`,
                                    top: `${destination.y}%`,
                                    animationDelay: `${index * 0.15}s`,
                                }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDestinationClick(destination);
                                }}
                            >
                                {/* Enhanced shadow */}
                                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-black/30 rounded-full blur-md"></div>

                                {/* Pulsing ring for popular destinations */}
                                {destination.popular && (
                                    <div className="absolute inset-0">
                                        <div className="absolute w-12 h-12 -top-2 -left-2 rounded-full bg-blue-400 opacity-20 animate-ping"></div>
                                        <div className="absolute w-8 h-8 rounded-full bg-blue-500 opacity-30 animate-pulse"></div>
                                    </div>
                                )}

                                {/* Enhanced Google Maps style pin */}
                                <div
                                    className={`relative w-10 h-10 ${
                                        isSelected ? 'bg-blue-700 shadow-lg' : 'bg-blue-600'
                                    } rounded-full shadow-lg border-3 border-white transition-all duration-300 hover:shadow-xl flex items-center justify-center transform hover:scale-110`}
                                >
                                    <IconComponent className="h-5 w-5 text-white" />
                                    {destination.popular && (
                                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center">
                                            <Star className="h-2 w-2 text-white fill-white" />
                                        </div>
                                    )}
                                </div>

                                {/* Enhanced Info Card */}
                                {(isHovered || isSelected) && (
                                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 animate-in fade-in-0 zoom-in-95 duration-300">
                                        <Card className="bg-white/98 dark:bg-gray-900/98 backdrop-blur-md border-border shadow-2xl min-w-[320px] max-w-[360px]">
                                            <CardContent className="p-0">
                                                <div className="relative">
                                                    <ImageWithFallback
                                                        src={destination.image}
                                                        alt={destination.name}
                                                        className="w-full h-32 object-cover rounded-t-lg"
                                                    />
                                                    <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 text-white text-xs">
                                                        {destination.region}
                                                    </div>
                                                    <div className="absolute top-2 right-2 flex items-center space-x-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
                                                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                                        <span className="text-white text-xs">
                                                            {destination.rating}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="p-4">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <h4 className="font-semibold text-foreground text-lg">
                                                            {destination.name}
                                                        </h4>
                                                        <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                                                            {destination.category}
                                                        </Badge>
                                                    </div>

                                                    <p className="text-sm text-muted-foreground mb-3">
                                                        {destination.description}
                                                    </p>

                                                    <div className="flex items-center justify-between mb-4">
                                                        <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                                                            {destination.price}
                                                        </div>
                                                        <div className="text-sm text-muted-foreground">
                                                            {destination.packages} packages
                                                            available
                                                        </div>
                                                    </div>

                                                    <div className="flex space-x-2">
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                navigate(
                                                                    `/destinations/${destination.id}`,
                                                                    { state: destination }
                                                                );
                                                            }}
                                                        >
                                                            <Camera className="h-3 w-3 mr-1" />
                                                            Details
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                navigate('/trip-planner', {
                                                                    state: {
                                                                        location: destination.name,
                                                                    },
                                                                });
                                                            }}
                                                        >
                                                            <Plane className="h-3 w-3 mr-1" />
                                                            Plan Trip
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
