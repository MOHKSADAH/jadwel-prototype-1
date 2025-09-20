import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Skeleton } from './ui/skeleton';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import {
    ArrowLeft,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    MapPin,
    Calendar,
    Clock,
    Star,
    Users,
    DollarSign,
    Camera,
    Utensils,
    Car,
    Plane,
    Coffee,
    Mountain,
    Camera as CameraIcon,
    Check,
    Share2,
    Heart,
    Download,
    CheckCircle,
    Circle,
    PlayCircle,
    Navigation,
    Info,
    Bookmark,
    BookmarkCheck,
    Timer,
    Globe,
    Phone,
    Mail,
    Sun,
    Cloud,
    Droplets,
    Footprints,
    Maximize2,
    ExternalLink,
    MessageSquare,
    ThumbsUp,
    Award,
    Shield,
    Zap,
    Compass,
    Calendar as CalendarIcon,
    Clock3,
    MapPinned,
    Route,
    Camera as CameraIcon2,
    Smartphone,
    CreditCard,
    Gift,
    Calendar as CalendarDays,
    ArrowUpRight,
    Sparkles,
    TrendingUp,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';
import { TripDetailsMap } from './TripDetailsMap';

export function TripDetailsPageWithImages() {
    const navigate = useNavigate();
    const { state: pageData } = useLocation();
    const [activeDay, setActiveDay] = useState(1);
    const [activeTab, setActiveTab] = useState('itinerary');
    const [isLoading, setIsLoading] = useState(true);
    const [isSaved, setIsSaved] = useState(false);
    const [expandedActivity, setExpandedActivity] = useState<number | null>(null);
    const [isHelpOpen, setIsHelpOpen] = useState(false);
    const [hoveredActivity, setHoveredActivity] = useState<number | null>(null);
    const [showFloatingActions, setShowFloatingActions] = useState(false);
    const [imageLoadingStates, setImageLoadingStates] = useState<Record<string, boolean>>({});
    const [showQuickBooking, setShowQuickBooking] = useState(false);
    const [activeImageGallery, setActiveImageGallery] = useState<string | null>(null);
    const [highlightedFeatures, setHighlightedFeatures] = useState<string[]>([]);

    // Enhanced scroll detection for floating actions
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setShowFloatingActions(scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Progressive feature highlighting
    useEffect(() => {
        const timer = setTimeout(() => {
            setHighlightedFeatures([
                'premium-location',
                'small-groups',
                'photo-spots',
                'top-rated',
            ]);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    // Enhanced image loading handler
    const handleImageLoad = (imageId: string) => {
        setImageLoadingStates((prev) => ({ ...prev, [imageId]: false }));
    };

    const handleImageError = (imageId: string) => {
        setImageLoadingStates((prev) => ({ ...prev, [imageId]: false }));
    };

    // Activity images mapping
    const getActivityImage = (type: string, activity: string) => {
        const imageMap: Record<string, string> = {
            arrival:
                'https://images.unsplash.com/photo-1667125094717-47e0ff6d0608?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJlc29ydCUyMHNhdWRpJTIwYXJhYmlhfGVufDF8fHx8MTc1NzI0Nzg1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
            departure:
                'https://images.unsplash.com/photo-1737216163076-0fc4f6f15aab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB0cmFuc3BvcnRhdGlvbiUyMGRlcGFydHVyZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTcyNDc4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
            meal: 'https://images.unsplash.com/photo-1586049253654-4758dbe87d8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHNhdWRpJTIwYXJhYmlhbiUyMGZvb2QlMjBsdW5jaHxlbnwxfHx8fDE3NTcyNDc4NjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
            exploration: activity.toLowerCase().includes('old town')
                ? 'https://images.unsplash.com/photo-1707483463889-a397a5efe383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVsYSUyMG9sZCUyMHRvd24lMjB0cmFkaXRpb25hbCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTcyNDc4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
                : 'https://images.unsplash.com/photo-1646874051710-a4cd8a723dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJpdGFnZSUyMGFyY2hhZW9sb2dpY2FsJTIwc2l0ZSUyMGFuY2llbnR8ZW58MXx8fHwxNzU3MjQ3ODY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
            cultural:
                'https://images.unsplash.com/photo-1738322212738-40d684b36beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMHdvcmtzaG9wJTIwdHJhZGl0aW9uYWwlMjBjcmFmdHN8ZW58MXx8fHwxNzU3MjQ3ODkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
            sightseeing:
                'https://images.unsplash.com/photo-1650965293194-bea742c33f4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBzdW5zZXQlMjBsYW5kc2NhcGUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NTcyNDc4NjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
            evening:
                'https://images.unsplash.com/photo-1662879078840-9071ae5707a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBjYW1waW5nJTIwc3RhcnMlMjBuaWdodCUyMHNreXxlbnwxfHx8fDE3NTcyNDc4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
        };

        return imageMap[type] ?? imageMap.exploration;
    };

    // Generate trip details based on the planning data (Saudi Arabian destinations)
    const tripData = pageData || {
        destination: 'AlUla Heritage Journey',
        location: 'AlUla, Saudi Arabia',
        duration: 7,
        budgetTier: 'premium',
        travelStyle: 'culture',
        interests: ['culture', 'heritage', 'photography'],
        groupType: 'family',
    };

    const getBudgetDetails = (tier: string) => {
        const tiers: Record<string, { name: string; dailyRate: number; color: string }> = {
            budget: { name: 'Budget Explorer', dailyRate: 280, color: 'bg-green-600' }, // SAR 1,050
            comfort: { name: 'Comfort Traveler', dailyRate: 655, color: 'bg-blue-600' }, // SAR 2,450
            premium: { name: 'Premium Experience', dailyRate: 1405, color: 'bg-purple-600' }, // SAR 5,250
            luxury: { name: 'Luxury Escape', dailyRate: 2810, color: 'bg-yellow-600' }, // SAR 10,500
        };
        return tiers[tier] ?? tiers.comfort;
    };

    const budget = getBudgetDetails(tripData.budgetTier);
    const totalCost = Math.round(tripData.duration * budget.dailyRate * 1.1);

    // Calculate total activity costs
    const getTotalActivityCosts = () => {
        return itinerary.reduce((total, day) => {
            return (
                total +
                day.activities.reduce((dayTotal, activity) => dayTotal + (activity.price || 0), 0)
            );
        }, 0);
    };

    // Activity pricing based on market rates (SAR)
    const getActivityPricing = (type: string, activity: string, budgetTier: string) => {
        const pricingMatrix: Record<string, { multiplier: number; base: number }> = {
            budget: { multiplier: 0.7, base: 80 },
            comfort: { multiplier: 1.0, base: 120 },
            premium: { multiplier: 1.5, base: 180 },
            luxury: { multiplier: 2.2, base: 250 },
        };

        const activityPrices: Record<string, { base: number; variance: number }> = {
            arrival: { base: 150, variance: 50 }, // Airport transfer + hotel
            departure: { base: 120, variance: 30 },
            meal: { base: 85, variance: 25 },
            exploration: { base: 200, variance: 75 },
            cultural: { base: 160, variance: 60 },
            sightseeing: { base: 140, variance: 45 },
            evening: { base: 220, variance: 80 },
        };

        const tier = pricingMatrix[budgetTier] ?? pricingMatrix.comfort;
        const activityBase = activityPrices[type] ?? activityPrices.exploration;

        // Add realistic market variance (±15%)
        const marketVariance = Math.random() * 0.3 - 0.15;
        const basePrice = activityBase.base * tier.multiplier;
        const finalPrice = basePrice + basePrice * marketVariance;

        return Math.round(finalPrice / 5) * 5; // Round to nearest 5 SAR
    };

    // Activity locations (AlUla coordinates)
    const getActivityLocation = (type: string, activity: string) => {
        const locations = {
            arrival: {
                lat: 26.6084,
                lng: 37.8842,
                name: 'Prince Abdul Majeed Airport',
                address: 'AlUla Airport, AlUla 43531',
            },
            departure: {
                lat: 26.6084,
                lng: 37.8842,
                name: 'Prince Abdul Majeed Airport',
                address: 'AlUla Airport, AlUla 43531',
            },
            meal: {
                lat: 26.6089,
                lng: 37.9203,
                name: 'AlUla Heritage Restaurant',
                address: 'Old Town, AlUla 43531',
            },
            exploration: activity.toLowerCase().includes('old town')
                ? {
                      lat: 26.6089,
                      lng: 37.9203,
                      name: 'AlUla Old Town',
                      address: 'AlUla Old Town Heritage Site',
                  }
                : {
                      lat: 26.7668,
                      lng: 37.9442,
                      name: 'Hegra Archaeological Site',
                      address: "Mada'in Salih, AlUla 43531",
                  },
            cultural: {
                lat: 26.6158,
                lng: 37.9156,
                name: 'AlUla Cultural Center',
                address: 'Cultural District, AlUla 43531',
            },
            sightseeing: {
                lat: 26.7891,
                lng: 37.8734,
                name: 'Elephant Rock (Jabal Alfil)',
                address: 'Jabal Alfil, AlUla 43531',
            },
            evening: {
                lat: 26.8234,
                lng: 37.8456,
                name: 'Desert Camp AlUla',
                address: 'Sharaan Desert, AlUla 43531',
            },
        };

        return locations[type] || locations.exploration;
    };

    // Generate Saudi Arabian itinerary
    const generateItinerary = () => {
        const activities = {
            culture: [
                'Heritage Site Tour',
                'Traditional Craft Workshop',
                'Local Museum Visit',
                'Cultural Performance',
            ],
            adventure: ['Desert Safari', 'Rock Climbing', 'Hiking Trail', 'Dune Bashing'],
            relaxation: [
                'Spa Treatment',
                'Traditional Hammam',
                'Desert Camping',
                'Sunset Meditation',
            ],
            heritage: [
                'Nabataean Tombs',
                'Old Town Walking Tour',
                'Archaeological Sites',
                'Heritage Village',
            ],
            photography: [
                'Golden Hour Photography',
                'Landscape Workshop',
                'Cultural Portraits',
                'Night Sky Session',
            ],
        };

        const days = [];
        for (let i = 1; i <= tripData.duration; i++) {
            const dayActivities = [];

            if (i === 1) {
                dayActivities.push({
                    time: '09:00',
                    activity: 'Arrival & Hotel Check-in',
                    description:
                        'Welcome to AlUla! Airport pickup and check-in to your heritage resort',
                    icon: Plane,
                    duration: '2 hours',
                    type: 'arrival',
                    price: getActivityPricing(
                        'arrival',
                        'Arrival & Hotel Check-in',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('arrival', 'Arrival & Hotel Check-in'),
                });
                dayActivities.push({
                    time: '14:00',
                    activity: 'Welcome Lunch & AlUla Overview',
                    description:
                        "Traditional Saudi lunch and orientation about AlUla's rich history",
                    icon: Utensils,
                    duration: '2 hours',
                    type: 'meal',
                    price: getActivityPricing(
                        'meal',
                        'Welcome Lunch & AlUla Overview',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('meal', 'Welcome Lunch & AlUla Overview'),
                });
                dayActivities.push({
                    time: '16:30',
                    activity: 'AlUla Old Town Exploration',
                    description: 'Wander through narrow alleys and traditional mud-brick buildings',
                    icon: MapPin,
                    duration: '2.5 hours',
                    type: 'exploration',
                    price: getActivityPricing(
                        'exploration',
                        'AlUla Old Town Exploration',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('exploration', 'AlUla Old Town Exploration'),
                });
                dayActivities.push({
                    time: '19:00',
                    activity: 'Sunset at Jabal Alfil',
                    description: 'Watch the sunset over the iconic Elephant Rock formation',
                    icon: Camera,
                    duration: '1 hour',
                    type: 'sightseeing',
                    price: getActivityPricing(
                        'sightseeing',
                        'Sunset at Jabal Alfil',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('sightseeing', 'Sunset at Jabal Alfil'),
                });
            } else if (i === tripData.duration) {
                dayActivities.push({
                    time: '09:00',
                    activity: 'Final Heritage Site Visit',
                    description: 'Last exploration of any missed archaeological wonders',
                    icon: Mountain,
                    duration: '3 hours',
                    type: 'exploration',
                    price: getActivityPricing(
                        'exploration',
                        'Final Heritage Site Visit',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('exploration', 'Final Heritage Site Visit'),
                });
                dayActivities.push({
                    time: '13:00',
                    activity: 'Farewell Lunch & Shopping',
                    description: 'Traditional meal and souvenir shopping at local markets',
                    icon: Utensils,
                    duration: '2 hours',
                    type: 'meal',
                    price: getActivityPricing(
                        'meal',
                        'Farewell Lunch & Shopping',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('meal', 'Farewell Lunch & Shopping'),
                });
                dayActivities.push({
                    time: '15:30',
                    activity: 'Check-out & Departure',
                    description: 'Hotel check-out and transfer to Prince Abdul Majeed Airport',
                    icon: Car,
                    duration: '1.5 hours',
                    type: 'departure',
                    price: getActivityPricing(
                        'departure',
                        'Check-out & Departure',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('departure', 'Check-out & Departure'),
                });
            } else {
                const selectedActivities = tripData.interests
                    .slice(0, 2)
                    .map((interest) => activities[interest] || activities.culture)
                    .flat();

                const morningActivity =
                    selectedActivities[Math.floor(Math.random() * selectedActivities.length)] ||
                    'Morning Heritage Tour';
                const afternoonActivity =
                    selectedActivities[Math.floor(Math.random() * selectedActivities.length)] ||
                    'Afternoon Cultural Experience';

                dayActivities.push({
                    time: '08:00',
                    activity: morningActivity,
                    description: "Start your day exploring AlUla's incredible archaeological sites",
                    icon: Mountain,
                    duration: '4 hours',
                    type: 'exploration',
                    price: getActivityPricing('exploration', morningActivity, tripData.budgetTier),
                    location: getActivityLocation('exploration', morningActivity),
                });
                dayActivities.push({
                    time: '13:00',
                    activity: 'Traditional Saudi Lunch',
                    description: 'Enjoy authentic regional cuisine at a local restaurant',
                    icon: Utensils,
                    duration: '1.5 hours',
                    type: 'meal',
                    price: getActivityPricing(
                        'meal',
                        'Traditional Saudi Lunch',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('meal', 'Traditional Saudi Lunch'),
                });
                dayActivities.push({
                    time: '15:30',
                    activity: afternoonActivity,
                    description: 'Immerse yourself in local traditions and crafts',
                    icon: CameraIcon,
                    duration: '3 hours',
                    type: 'cultural',
                    price: getActivityPricing('cultural', afternoonActivity, tripData.budgetTier),
                    location: getActivityLocation('cultural', afternoonActivity),
                });
                dayActivities.push({
                    time: '19:00',
                    activity: 'Desert Dinner & Stargazing',
                    description: 'Traditional Bedouin dinner under the spectacular AlUla night sky',
                    icon: Coffee,
                    duration: '3 hours',
                    type: 'evening',
                    price: getActivityPricing(
                        'evening',
                        'Desert Dinner & Stargazing',
                        tripData.budgetTier
                    ),
                    location: getActivityLocation('evening', 'Desert Dinner & Stargazing'),
                });
            }

            days.push({
                day: i,
                title:
                    i === 1
                        ? 'Arrival & First Impressions'
                        : i === tripData.duration
                          ? 'Farewell & Departure'
                          : `Heritage Discovery Day ${i}`,
                activities: dayActivities,
                progress: (i / tripData.duration) * 100,
            });
        }

        return days;
    };

    const itinerary = generateItinerary();
    const currentDay = itinerary[activeDay - 1];

    // Simulate loading state
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    // Auto-advance day preview (optional enhancement)
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft' && activeDay > 1) {
                setActiveDay(activeDay - 1);
            } else if (e.key === 'ArrowRight' && activeDay < tripData.duration) {
                setActiveDay(activeDay + 1);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [activeDay, tripData.duration]);

    const highlights = [
        'Professional heritage guide throughout the trip',
        'All meals featuring traditional Saudi cuisine',
        'Premium heritage resort accommodation',
        'Private transportation in luxury vehicles',
        'UNESCO World Heritage site access',
        '24/7 travel support in Arabic and English',
    ];

    const nextDay = () => {
        if (activeDay < tripData.duration) {
            setActiveDay(activeDay + 1);
        }
    };

    const prevDay = () => {
        if (activeDay > 1) {
            setActiveDay(activeDay - 1);
        }
    };

    const getActivityTypeColor = (type: string) => {
        const colors = {
            arrival: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
            departure: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300',
            meal: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
            exploration: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
            cultural: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
            sightseeing: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
            evening: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
        };
        return colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    };

    const handleSave = () => {
        setIsSaved(!isSaved);
        // Add toast notification here if needed
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: tripData.destination,
                    text: `Check out this amazing ${tripData.duration}-day trip to ${tripData.location}!`,
                    url: window.location.href,
                });
            } catch (err) {
                console.log('Share cancelled');
            }
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(window.location.href);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background">
                <div className="bg-background border-b border-border sticky top-0 z-10">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Skeleton className="h-8 w-32" />
                                <div>
                                    <Skeleton className="h-6 w-48 mb-2" />
                                    <Skeleton className="h-4 w-32" />
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <Skeleton className="h-8 w-16" />
                                <Skeleton className="h-8 w-16" />
                                <Skeleton className="h-8 w-32" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="max-w-7xl mx-auto">
                        <Card className="mb-6">
                            <CardContent className="p-6 bg-[rgba(0,0,0,0)]">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <Skeleton className="h-6 w-24 mb-3" />
                                        <Skeleton className="h-8 w-64 mb-1" />
                                        <Skeleton className="h-4 w-32" />
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center space-x-4 mb-3">
                                            <Skeleton className="h-6 w-20" />
                                            <Skeleton className="h-6 w-20" />
                                            <Skeleton className="h-6 w-20" />
                                        </div>
                                        <Skeleton className="h-12 w-32" />
                                    </div>
                                </div>
                                <Skeleton className="h-3 w-full mb-4" />
                                <div className="flex space-x-2">
                                    {Array.from({ length: 7 }).map((_, i) => (
                                        <Skeleton key={i} className="h-10 w-16" />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 max-w-7xl">
                {/* Trip Progress Overview */}
                <Card className="mb-6 bg-gradient-to-br from-card via-card/95 to-card/90 backdrop-blur-md border-border shadow-xl hover:shadow-2xl transition-shadow duration-500">
                    <CardContent className="p-6">
                        {/* Top Navigation */}
                        <div className="flex items-center justify-between mb-6">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate('/')}
                                className="flex items-center hover:scale-105 transition-transform duration-200 hover:border-primary/40 hover:bg-primary/5"
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back to Planning
                            </Button>

                            <div className="flex items-center space-x-2">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={handleSave}
                                                className={`transition-all duration-200 ${isSaved ? 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/20 dark:border-red-800 dark:text-red-400' : ''}`}
                                            >
                                                {isSaved ? (
                                                    <BookmarkCheck className="h-4 w-4 mr-2" />
                                                ) : (
                                                    <Bookmark className="h-4 w-4 mr-2" />
                                                )}
                                                {isSaved ? 'Saved' : 'Save'}
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                {isSaved
                                                    ? 'Remove from saved trips'
                                                    : 'Save this trip for later'}
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>

                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={handleShare}
                                            >
                                                <Share2 className="h-4 w-4 mr-2" />
                                                Share
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Share this trip with friends</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                        </div>

                        {/* Trip Information */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <Badge className="mb-3 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-200 animate-shimmer">
                                    {budget.name}
                                </Badge>
                                <h2 className="text-3xl text-foreground mb-1 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
                                    {tripData.destination}
                                </h2>
                                <p className="text-muted-foreground flex items-center group">
                                    <MapPin className="h-4 w-4 mr-1 text-primary group-hover:animate-bounce" />
                                    {tripData.location}
                                </p>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center space-x-3 text-sm text-muted-foreground mb-4">
                                    <div className="flex items-center space-x-1 bg-gradient-to-r from-muted/50 to-muted/30 px-3 py-2 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-200 hover:shadow-md">
                                        <Calendar className="h-4 w-4 text-primary" />
                                        <span>{tripData.duration} Days</span>
                                    </div>
                                    <div className="flex items-center space-x-1 bg-gradient-to-r from-muted/50 to-muted/30 px-3 py-2 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-200 hover:shadow-md">
                                        <Users className="h-4 w-4 text-primary" />
                                        <span>{tripData.groupType}</span>
                                    </div>
                                    <div className="flex items-center space-x-1 bg-gradient-to-r from-muted/50 to-muted/30 px-3 py-2 rounded-xl border border-border/50 hover:border-primary/30 transition-all duration-200 hover:shadow-md">
                                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 animate-pulse" />
                                        <span>4.9 Rating</span>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent px-5 py-3 rounded-xl border border-primary/20 hover:border-primary/30 transition-all duration-200 hover:shadow-lg backdrop-blur-sm">
                                    <div className="text-3xl text-primary font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text">
                                        SAR {totalCost.toLocaleString()}
                                    </div>
                                    <div className="text-sm text-muted-foreground">per person</div>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Progress Bar with Interactive Click-to-Jump */}
                        <div className="mb-6">
                            <div className="flex justify-between text-sm mb-3">
                                <span className="text-foreground font-semibold flex items-center">
                                    <Timer className="h-4 w-4 mr-2 text-primary" />
                                    Trip Progress
                                </span>
                                <span className="text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
                                    Day {activeDay} of {tripData.duration}
                                </span>
                            </div>
                            <div
                                className="relative cursor-pointer group"
                                onClick={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const x = e.clientX - rect.left;
                                    const width = rect.width;
                                    const clickedProgress = x / width;
                                    const targetDay = Math.ceil(
                                        clickedProgress * tripData.duration
                                    );
                                    if (targetDay >= 1 && targetDay <= tripData.duration) {
                                        setActiveDay(targetDay);
                                        // Smooth scroll to day content
                                        document
                                            .getElementById('day-content')
                                            ?.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }}
                            >
                                <Progress
                                    value={(activeDay / tripData.duration) * 100}
                                    className="h-4 bg-primary/10 rounded-full"
                                />
                                <div
                                    className="absolute top-0 left-0 h-4 bg-gradient-to-r from-primary via-primary/90 to-primary/80 rounded-full transition-all duration-700 ease-out shadow-lg group-hover:shadow-xl"
                                    style={{ width: `${(activeDay / tripData.duration) * 100}%` }}
                                >
                                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border-2 border-primary animate-pulse group-hover:scale-125 transition-transform duration-200"></div>
                                </div>
                                {/* Day markers */}
                                {Array.from({ length: tripData.duration }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full border-2 border-primary/30 hover:border-primary transition-all duration-200 hover:scale-150 cursor-pointer"
                                        style={{
                                            left: `${((i + 1) / tripData.duration) * 100}%`,
                                            transform: 'translate(-50%, -50%)',
                                        }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveDay(i + 1);
                                            document
                                                .getElementById('day-content')
                                                ?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                    />
                                ))}
                            </div>
                            <div className="flex justify-between text-xs text-muted-foreground mt-2">
                                <span>Start</span>
                                <span
                                    className="cursor-pointer hover:text-primary transition-colors"
                                    onClick={() => {
                                        const midDay = Math.ceil(tripData.duration / 2);
                                        setActiveDay(midDay);
                                        document
                                            .getElementById('day-content')
                                            ?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    {Math.round((activeDay / tripData.duration) * 100)}% Complete
                                </span>
                                <span>Finish</span>
                            </div>
                        </div>

                        {/* Enhanced Day Navigation Pills with Smooth Scroll */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 flex-wrap gap-2">
                                {itinerary.map((day) => (
                                    <button
                                        key={day.day}
                                        onClick={() => {
                                            setActiveDay(day.day);
                                            // Smooth scroll to day content with a slight delay
                                            setTimeout(() => {
                                                document
                                                    .getElementById('day-content')
                                                    ?.scrollIntoView({ behavior: 'smooth' });
                                            }, 150);
                                        }}
                                        className={`relative px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 ${
                                            activeDay === day.day
                                                ? 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-xl border border-primary hover:shadow-2xl'
                                                : 'bg-gradient-to-r from-muted/40 to-muted/20 hover:from-muted/60 hover:to-muted/40 text-muted-foreground hover:text-foreground border border-border hover:border-primary/40 hover:shadow-lg'
                                        }`}
                                    >
                                        {activeDay === day.day && (
                                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/10 rounded-xl animate-pulse-glow"></div>
                                        )}
                                        <span className="relative flex items-center">
                                            Day {day.day}
                                            {activeDay === day.day && (
                                                <CheckCircle className="h-3 w-3 ml-2" />
                                            )}
                                        </span>
                                    </button>
                                ))}
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground bg-muted/30 px-3 py-2 rounded-lg border border-border/50">
                                <Clock className="h-4 w-4 text-primary" />
                                <span>Est. {tripData.duration * 8}h total</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
                    {/* Main Content Area - Now takes up 3/5 of the space */}
                    <div className="lg:col-span-3 min-w-0 w-full">
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                            <TabsList className="grid w-full grid-cols-3 mb-6">
                                <TabsTrigger value="itinerary">Daily Itinerary</TabsTrigger>
                                <TabsTrigger value="overview">Trip Overview</TabsTrigger>
                                <TabsTrigger value="included">What's Included</TabsTrigger>
                            </TabsList>

                            <TabsContent value="itinerary" className="space-y-0">
                                {/* Enhanced Day Header with Scroll Functionality */}
                                <Card className="mb-6 bg-gradient-to-r from-card via-card/95 to-primary/5 backdrop-blur-md border-border hover:shadow-lg transition-all duration-300">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <div className="flex items-center space-x-4 mb-3">
                                                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center border-2 border-primary/20 shadow-lg hover:shadow-xl transition-shadow duration-200">
                                                        <span className="text-white font-bold text-lg">
                                                            {currentDay.day}
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <h2 className="text-2xl text-foreground font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text">
                                                            Day {currentDay.day}
                                                        </h2>
                                                        <p className="text-sm text-muted-foreground flex items-center">
                                                            <Navigation className="h-4 w-4 mr-1 text-primary" />
                                                            {currentDay.activities.length}{' '}
                                                            activities planned
                                                        </p>
                                                    </div>
                                                </div>
                                                <p className="text-muted-foreground mb-3 leading-relaxed">
                                                    {currentDay.activities[0].description}
                                                </p>
                                                <p className="text-xl text-foreground font-medium">
                                                    {currentDay.title}
                                                </p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => {
                                                                    prevDay();
                                                                    // Smooth scroll to top of day content
                                                                    document
                                                                        .getElementById(
                                                                            'day-content'
                                                                        )
                                                                        ?.scrollIntoView({
                                                                            behavior: 'smooth',
                                                                        });
                                                                }}
                                                                disabled={activeDay === 1}
                                                                className="disabled:opacity-50 disabled:cursor-not-allowed"
                                                            >
                                                                <ChevronLeft className="h-4 w-4" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Previous day (←)</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>

                                                <div className="px-3 py-1 bg-muted/50 rounded-md text-sm text-primary font-medium border border-border">
                                                    {activeDay} / {tripData.duration}
                                                </div>

                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => {
                                                                    nextDay();
                                                                    // Smooth scroll to top of day content
                                                                    document
                                                                        .getElementById(
                                                                            'day-content'
                                                                        )
                                                                        ?.scrollIntoView({
                                                                            behavior: 'smooth',
                                                                        });
                                                                }}
                                                                disabled={
                                                                    activeDay === tripData.duration
                                                                }
                                                                className="disabled:opacity-50 disabled:cursor-not-allowed"
                                                            >
                                                                <ChevronRight className="h-4 w-4" />
                                                            </Button>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p>Next day (→)</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Timeline Activities with Expand/Collapse */}
                                <Card
                                    className="bg-gradient-to-br from-card via-card/98 to-card/95 backdrop-blur-md border-border shadow-lg"
                                    id="day-content"
                                >
                                    <CardContent className="p-6">
                                        <div className="space-y-10">
                                            {currentDay.activities.map((activity, index) => {
                                                const Icon = activity.icon;
                                                const isLast =
                                                    index === currentDay.activities.length - 1;
                                                const isExpanded = expandedActivity === index;

                                                return (
                                                    <div key={index} className="relative">
                                                        {/* Enhanced Timeline Line */}
                                                        {!isLast && (
                                                            <div className="absolute left-7 top-16 w-0.5 h-20 bg-gradient-to-b from-primary via-primary/50 to-border"></div>
                                                        )}

                                                        <div className="flex items-start space-x-6">
                                                            {/* Enhanced Time & Icon */}
                                                            <div className="flex flex-col items-center min-w-0">
                                                                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-110 border-2 border-blue-500/20">
                                                                    <Icon className="h-6 w-6" />
                                                                </div>
                                                                <div className="text-sm text-blue-600 dark:text-blue-400 mt-3 whitespace-nowrap font-semibold bg-blue-50 dark:bg-blue-950/30 px-2 py-1 rounded-md border border-blue-200 dark:border-blue-800">
                                                                    {activity.time}
                                                                </div>
                                                            </div>

                                                            {/* Enhanced Activity Details */}
                                                            <div className="flex-1 min-w-0">
                                                                <div
                                                                    className={`p-5 rounded-xl border border-border hover:border-primary/40 transition-all duration-300 cursor-pointer group hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 ${
                                                                        expandedActivity === index
                                                                            ? 'ring-2 ring-primary/30 border-primary/30 bg-gradient-to-br from-muted/40 to-muted/20 shadow-lg'
                                                                            : 'bg-gradient-to-br from-muted/20 to-muted/5 hover:from-muted/30 hover:to-muted/15'
                                                                    }`}
                                                                    onClick={() =>
                                                                        setExpandedActivity(
                                                                            expandedActivity ===
                                                                                index
                                                                                ? null
                                                                                : index
                                                                        )
                                                                    }
                                                                    onMouseEnter={() =>
                                                                        setHoveredActivity(index)
                                                                    }
                                                                    onMouseLeave={() =>
                                                                        setHoveredActivity(null)
                                                                    }
                                                                >
                                                                    <div className="flex items-center justify-between mb-3">
                                                                        <h3 className="text-xl text-foreground group-hover:text-primary transition-colors font-semibold">
                                                                            {activity.activity}
                                                                        </h3>
                                                                        <div className="flex items-center space-x-3">
                                                                            <Badge
                                                                                className={`text-xs ${getActivityTypeColor(activity.type)} transition-all duration-200 hover:scale-105`}
                                                                            >
                                                                                {activity.type}
                                                                            </Badge>
                                                                            <div className="flex items-center text-xs text-muted-foreground bg-gradient-to-r from-muted/60 to-muted/40 px-3 py-1.5 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-200">
                                                                                <Clock className="h-3 w-3 mr-1 text-primary" />
                                                                                {activity.duration}
                                                                            </div>
                                                                            <div className="flex items-center text-xs font-semibold text-primary bg-gradient-to-r from-primary/10 to-primary/5 px-3 py-1.5 rounded-lg border border-primary/20 hover:border-primary/30 transition-all duration-200">
                                                                                SAR {activity.price}
                                                                            </div>
                                                                            <TooltipProvider>
                                                                                <Tooltip>
                                                                                    <TooltipTrigger
                                                                                        asChild
                                                                                    >
                                                                                        <Button
                                                                                            variant="ghost"
                                                                                            size="sm"
                                                                                            className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-primary/10 hover:scale-110"
                                                                                        >
                                                                                            <Info className="h-4 w-4" />
                                                                                        </Button>
                                                                                    </TooltipTrigger>
                                                                                    <TooltipContent>
                                                                                        <p>
                                                                                            Click
                                                                                            for more
                                                                                            details
                                                                                        </p>
                                                                                    </TooltipContent>
                                                                                </Tooltip>
                                                                            </TooltipProvider>
                                                                        </div>
                                                                    </div>
                                                                    {isExpanded && (
                                                                        <div className="mt-4 pt-4 border-t border-border/50 animate-in slide-in-from-top-2 duration-300">
                                                                            {/* Enhanced Activity Image Gallery */}
                                                                            <div className="mb-6">
                                                                                <div className="grid grid-cols-2 gap-3 mb-4">
                                                                                    <div className="col-span-2 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group relative">
                                                                                        <ImageWithFallback
                                                                                            src={getActivityImage(
                                                                                                activity.type,
                                                                                                activity.activity
                                                                                            )}
                                                                                            alt={
                                                                                                activity.activity
                                                                                            }
                                                                                            className="w-full h-64 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                                                                                            onLoad={() =>
                                                                                                handleImageLoad(
                                                                                                    activity.activity
                                                                                                )
                                                                                            }
                                                                                            onError={() =>
                                                                                                handleImageError(
                                                                                                    activity.activity
                                                                                                )
                                                                                            }
                                                                                        />
                                                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                                                        <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                                                                                            <p className="text-sm font-medium">
                                                                                                {
                                                                                                    activity.activity
                                                                                                }
                                                                                            </p>
                                                                                            <p className="text-xs opacity-90">
                                                                                                {
                                                                                                    activity
                                                                                                        .location
                                                                                                        ?.name
                                                                                                }
                                                                                            </p>
                                                                                        </div>
                                                                                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                                                            <Button
                                                                                                size="sm"
                                                                                                variant="secondary"
                                                                                                className="bg-white/20 backdrop-blur-sm text-white border-white/20 hover:bg-white/30"
                                                                                            >
                                                                                                <Camera className="h-4 w-4 mr-1" />
                                                                                                View
                                                                                                Gallery
                                                                                            </Button>
                                                                                        </div>
                                                                                    </div>

                                                                                    {/* Additional preview images */}
                                                                                    <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                                                                                        <ImageWithFallback
                                                                                            src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVsYSUyMGFyY2hhZW9sb2d5JTIwc2l0ZSUyMGRldGFpbCUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzU3MjQ3OTAyfDA&ixlib=rb-4.1.0&q=80&w=400"
                                                                                            alt="Detail view"
                                                                                            className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                                                                                        />
                                                                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                                                            <span className="text-white text-xs font-medium">
                                                                                                Detail
                                                                                                View
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>

                                                                                    <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer relative">
                                                                                        <ImageWithFallback
                                                                                            src="https://images.unsplash.com/photo-1500402448245-d49c5229c564?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXVkaSUyMGFyYWJpYSUyMHBlb3BsZSUyIGxvY2FsJTIwZ3VpZGV8ZW58MXx8fHwxNzU3MjQ3OTA4fDA&ixlib=rb-4.1.0&q=80&w=400"
                                                                                            alt="People experience"
                                                                                            className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                                                                                        />
                                                                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                                                            <span className="text-white text-xs font-medium">
                                                                                                Local
                                                                                                Guide
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>

                                                                            {/* Enhanced Activity Details with Rich Information */}
                                                                            <div className="space-y-6">
                                                                                {/* Activity Overview Card */}
                                                                                <div className="bg-gradient-to-r from-primary/5 to-primary/10 p-4 rounded-xl border border-primary/20">
                                                                                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                                                                                        <Info className="h-4 w-4 mr-2 text-primary" />
                                                                                        Activity
                                                                                        Overview
                                                                                    </h4>
                                                                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                                                                        <div className="space-y-2">
                                                                                            <div className="flex justify-between">
                                                                                                <span className="text-muted-foreground">
                                                                                                    Duration:
                                                                                                </span>
                                                                                                <span className="font-medium text-foreground">
                                                                                                    {
                                                                                                        activity.duration
                                                                                                    }
                                                                                                </span>
                                                                                            </div>
                                                                                            <div className="flex justify-between">
                                                                                                <span className="text-muted-foreground">
                                                                                                    Difficulty:
                                                                                                </span>
                                                                                                <div className="flex items-center space-x-1">
                                                                                                    {Array.from(
                                                                                                        {
                                                                                                            length: 3,
                                                                                                        }
                                                                                                    ).map(
                                                                                                        (
                                                                                                            _,
                                                                                                            i
                                                                                                        ) => (
                                                                                                            <div
                                                                                                                key={
                                                                                                                    i
                                                                                                                }
                                                                                                                className={`w-2 h-2 rounded-full ${i < 2 ? 'bg-green-500' : 'bg-gray-300'}`}
                                                                                                            ></div>
                                                                                                        )
                                                                                                    )}
                                                                                                    <span className="text-xs font-medium text-green-600 ml-1">
                                                                                                        Easy
                                                                                                    </span>
                                                                                                </div>
                                                                                            </div>
                                                                                            <div className="flex justify-between">
                                                                                                <span className="text-muted-foreground">
                                                                                                    Group
                                                                                                    Size:
                                                                                                </span>
                                                                                                <span className="font-medium text-foreground">
                                                                                                    2-12
                                                                                                    people
                                                                                                </span>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div className="space-y-2">
                                                                                            <div className="flex justify-between">
                                                                                                <span className="text-muted-foreground">
                                                                                                    Language:
                                                                                                </span>
                                                                                                <span className="font-medium text-foreground">
                                                                                                    Arabic,
                                                                                                    English
                                                                                                </span>
                                                                                            </div>
                                                                                            <div className="flex justify-between">
                                                                                                <span className="text-muted-foreground">
                                                                                                    Age
                                                                                                    Limit:
                                                                                                </span>
                                                                                                <span className="font-medium text-foreground">
                                                                                                    All
                                                                                                    ages
                                                                                                </span>
                                                                                            </div>
                                                                                            <div className="flex justify-between">
                                                                                                <span className="text-muted-foreground">
                                                                                                    Rating:
                                                                                                </span>
                                                                                                <div className="flex items-center space-x-1">
                                                                                                    <div className="flex space-x-0.5">
                                                                                                        {Array.from(
                                                                                                            {
                                                                                                                length: 5,
                                                                                                            }
                                                                                                        ).map(
                                                                                                            (
                                                                                                                _,
                                                                                                                i
                                                                                                            ) => (
                                                                                                                <Star
                                                                                                                    key={
                                                                                                                        i
                                                                                                                    }
                                                                                                                    className={`h-3 w-3 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                                                                                                />
                                                                                                            )
                                                                                                        )}
                                                                                                    </div>
                                                                                                    <span className="text-xs font-medium">
                                                                                                        4.8
                                                                                                        (127)
                                                                                                    </span>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                {/* What to Expect */}
                                                                                <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 p-4 rounded-xl border border-green-200 dark:border-green-800">
                                                                                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                                                                                        <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                                                                        What to
                                                                                        Expect
                                                                                    </h4>
                                                                                    <div className="space-y-2 text-sm">
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                                                            <span className="text-muted-foreground">
                                                                                                Professional
                                                                                                local
                                                                                                guide
                                                                                                with
                                                                                                deep
                                                                                                knowledge
                                                                                                of
                                                                                                AlUla's
                                                                                                history
                                                                                                and
                                                                                                culture
                                                                                            </span>
                                                                                        </div>
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                                                            <span className="text-muted-foreground">
                                                                                                Small
                                                                                                group
                                                                                                experience
                                                                                                for
                                                                                                personalized
                                                                                                attention
                                                                                            </span>
                                                                                        </div>
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                                                            <span className="text-muted-foreground">
                                                                                                Transportation
                                                                                                and
                                                                                                entrance
                                                                                                fees
                                                                                                included
                                                                                            </span>
                                                                                        </div>
                                                                                        <div className="flex items-start space-x-2">
                                                                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                                                                            <span className="text-muted-foreground">
                                                                                                Photography
                                                                                                opportunities
                                                                                                at
                                                                                                scenic
                                                                                                viewpoints
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                {/* What to Bring */}
                                                                                <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-950/20 dark:to-yellow-900/20 p-4 rounded-xl border border-yellow-200 dark:border-yellow-800">
                                                                                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                                                                                        <Bookmark className="h-4 w-4 mr-2 text-yellow-600" />
                                                                                        What to
                                                                                        Bring
                                                                                    </h4>
                                                                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                                                                        <div className="flex items-center space-x-2">
                                                                                            <Camera className="h-3 w-3 text-yellow-600" />
                                                                                            <span className="text-muted-foreground">
                                                                                                Camera
                                                                                            </span>
                                                                                        </div>
                                                                                        <div className="flex items-center space-x-2">
                                                                                            <Sun className="h-3 w-3 text-yellow-600" />
                                                                                            <span className="text-muted-foreground">
                                                                                                Sun
                                                                                                protection
                                                                                            </span>
                                                                                        </div>
                                                                                        <div className="flex items-center space-x-2">
                                                                                            <Footprints className="h-3 w-3 text-yellow-600" />
                                                                                            <span className="text-muted-foreground">
                                                                                                Comfortable
                                                                                                shoes
                                                                                            </span>
                                                                                        </div>
                                                                                        <div className="flex items-center space-x-2">
                                                                                            <Droplets className="h-3 w-3 text-yellow-600" />
                                                                                            <span className="text-muted-foreground">
                                                                                                Water
                                                                                                bottle
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                {/* Weather & Best Time */}
                                                                                <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
                                                                                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                                                                                        <Cloud className="h-4 w-4 mr-2 text-blue-600" />
                                                                                        Weather &
                                                                                        Timing
                                                                                    </h4>
                                                                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                                                                        <div>
                                                                                            <div className="flex items-center space-x-2 mb-2">
                                                                                                <Sun className="h-4 w-4 text-yellow-500" />
                                                                                                <span className="font-medium text-foreground">
                                                                                                    Today's
                                                                                                    Weather
                                                                                                </span>
                                                                                            </div>
                                                                                            <div className="space-y-1 text-muted-foreground">
                                                                                                <div className="flex justify-between">
                                                                                                    <span>
                                                                                                        Temperature:
                                                                                                    </span>
                                                                                                    <span>
                                                                                                        24°C
                                                                                                        -
                                                                                                        18°C
                                                                                                    </span>
                                                                                                </div>
                                                                                                <div className="flex justify-between">
                                                                                                    <span>
                                                                                                        Conditions:
                                                                                                    </span>
                                                                                                    <span>
                                                                                                        Sunny
                                                                                                        &
                                                                                                        Clear
                                                                                                    </span>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div>
                                                                                            <div className="flex items-center space-x-2 mb-2">
                                                                                                <Clock className="h-4 w-4 text-blue-600" />
                                                                                                <span className="font-medium text-foreground">
                                                                                                    Best
                                                                                                    Time
                                                                                                </span>
                                                                                            </div>
                                                                                            <div className="space-y-1 text-muted-foreground">
                                                                                                <div className="flex justify-between">
                                                                                                    <span>
                                                                                                        Crowd
                                                                                                        Level:
                                                                                                    </span>
                                                                                                    <span className="text-green-600">
                                                                                                        Low
                                                                                                    </span>
                                                                                                </div>
                                                                                                <div className="flex justify-between">
                                                                                                    <span>
                                                                                                        Photography:
                                                                                                    </span>
                                                                                                    <span>
                                                                                                        Golden
                                                                                                        Hour
                                                                                                    </span>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                {/* Recent Traveler Reviews */}
                                                                                <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 p-4 rounded-xl border border-purple-200 dark:border-purple-800">
                                                                                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                                                                                        <Heart className="h-4 w-4 mr-2 text-purple-600" />
                                                                                        Recent
                                                                                        Traveler
                                                                                        Reviews
                                                                                    </h4>
                                                                                    <div className="space-y-3">
                                                                                        <div className="bg-white/50 dark:bg-gray-900/20 p-3 rounded-lg">
                                                                                            <div className="flex items-center space-x-2 mb-2">
                                                                                                <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                                                                                    S
                                                                                                </div>
                                                                                                <span className="font-medium text-sm">
                                                                                                    Sarah
                                                                                                    M.
                                                                                                </span>
                                                                                                <div className="flex space-x-0.5">
                                                                                                    {Array.from(
                                                                                                        {
                                                                                                            length: 5,
                                                                                                        }
                                                                                                    ).map(
                                                                                                        (
                                                                                                            _,
                                                                                                            i
                                                                                                        ) => (
                                                                                                            <Star
                                                                                                                key={
                                                                                                                    i
                                                                                                                }
                                                                                                                className="h-3 w-3 fill-yellow-400 text-yellow-400"
                                                                                                            />
                                                                                                        )
                                                                                                    )}
                                                                                                </div>
                                                                                            </div>
                                                                                            <p className="text-xs text-muted-foreground">
                                                                                                "Absolutely
                                                                                                incredible
                                                                                                experience!
                                                                                                Our
                                                                                                guide
                                                                                                Ahmed
                                                                                                was
                                                                                                so
                                                                                                knowledgeable
                                                                                                about
                                                                                                the
                                                                                                history.
                                                                                                The
                                                                                                sunset
                                                                                                views
                                                                                                were
                                                                                                breathtaking!"
                                                                                            </p>
                                                                                            <span className="text-xs text-muted-foreground opacity-70">
                                                                                                2
                                                                                                days
                                                                                                ago
                                                                                            </span>
                                                                                        </div>
                                                                                        <div className="bg-white/50 dark:bg-gray-900/20 p-3 rounded-lg">
                                                                                            <div className="flex items-center space-x-2 mb-2">
                                                                                                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                                                                                    M
                                                                                                </div>
                                                                                                <span className="font-medium text-sm">
                                                                                                    Mohammed
                                                                                                    A.
                                                                                                </span>
                                                                                                <div className="flex space-x-0.5">
                                                                                                    {Array.from(
                                                                                                        {
                                                                                                            length: 5,
                                                                                                        }
                                                                                                    ).map(
                                                                                                        (
                                                                                                            _,
                                                                                                            i
                                                                                                        ) => (
                                                                                                            <Star
                                                                                                                key={
                                                                                                                    i
                                                                                                                }
                                                                                                                className="h-3 w-3 fill-yellow-400 text-yellow-400"
                                                                                                            />
                                                                                                        )
                                                                                                    )}
                                                                                                </div>
                                                                                            </div>
                                                                                            <p className="text-xs text-muted-foreground">
                                                                                                "Perfect
                                                                                                for
                                                                                                families!
                                                                                                My
                                                                                                kids
                                                                                                loved
                                                                                                learning
                                                                                                about
                                                                                                the
                                                                                                ancient
                                                                                                civilizations.
                                                                                                Great
                                                                                                photo
                                                                                                opportunities
                                                                                                too."
                                                                                            </p>
                                                                                            <span className="text-xs text-muted-foreground opacity-70">
                                                                                                1
                                                                                                week
                                                                                                ago
                                                                                            </span>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                {/* Enhanced Feature Tags */}
                                                                                <div className="grid grid-cols-2 gap-3">
                                                                                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20 hover:border-primary/30 transition-all duration-200">
                                                                                        <MapPin className="h-4 w-4 text-primary" />
                                                                                        <div>
                                                                                            <span className="text-sm font-medium text-foreground">
                                                                                                Premium
                                                                                                Location
                                                                                            </span>
                                                                                            <p className="text-xs text-muted-foreground">
                                                                                                UNESCO
                                                                                                World
                                                                                                Heritage
                                                                                                Site
                                                                                            </p>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 rounded-lg border border-green-200 dark:border-green-800 hover:border-green-300 dark:hover:border-green-700 transition-all duration-200">
                                                                                        <Users className="h-4 w-4 text-green-600 dark:text-green-400" />
                                                                                        <div>
                                                                                            <span className="text-sm font-medium text-foreground">
                                                                                                Small
                                                                                                Groups
                                                                                            </span>
                                                                                            <p className="text-xs text-muted-foreground">
                                                                                                Personalized
                                                                                                experience
                                                                                            </p>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-200">
                                                                                        <Camera className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                                                                        <div>
                                                                                            <span className="text-sm font-medium text-foreground">
                                                                                                Photo
                                                                                                Spots
                                                                                            </span>
                                                                                            <p className="text-xs text-muted-foreground">
                                                                                                Instagram-worthy
                                                                                                views
                                                                                            </p>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-950/20 dark:to-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800 hover:border-yellow-300 dark:hover:border-yellow-700 transition-all duration-200">
                                                                                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-400" />
                                                                                        <div>
                                                                                            <span className="text-sm font-medium text-foreground">
                                                                                                Top
                                                                                                Rated
                                                                                            </span>
                                                                                            <p className="text-xs text-muted-foreground">
                                                                                                4.8/5
                                                                                                from
                                                                                                127
                                                                                                reviews
                                                                                            </p>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                {/* Action Buttons */}
                                                                                <div className="flex space-x-3 pt-2">
                                                                                    <Button
                                                                                        variant="outline"
                                                                                        size="sm"
                                                                                        className="flex-1 hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                                                                                    >
                                                                                        <MapPin className="h-4 w-4 mr-2" />
                                                                                        View on Map
                                                                                    </Button>
                                                                                    <Button
                                                                                        variant="outline"
                                                                                        size="sm"
                                                                                        className="flex-1 hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                                                                                    >
                                                                                        <Share2 className="h-4 w-4 mr-2" />
                                                                                        Share
                                                                                        Activity
                                                                                    </Button>
                                                                                    <Button
                                                                                        variant="outline"
                                                                                        size="sm"
                                                                                        className="flex-1 hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                                                                                    >
                                                                                        <Info className="h-4 w-4 mr-2" />
                                                                                        More Info
                                                                                    </Button>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="overview" className="space-y-6">
                                <Card className="bg-card/80 backdrop-blur-sm border-border">
                                    <CardHeader>
                                        <CardTitle>Trip Overview</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground">
                                            Embark on an unforgettable {tripData.duration}-day
                                            journey through Saudi Arabia's most spectacular heritage
                                            destination. This carefully crafted{' '}
                                            {budget.name.toLowerCase()} experience combines ancient
                                            history, stunning landscapes, and authentic cultural
                                            encounters.
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                            <div className="space-y-3">
                                                <h4 className="font-medium text-foreground">
                                                    Highlights
                                                </h4>
                                                {highlights.map((highlight, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center space-x-2"
                                                    >
                                                        <Check className="h-4 w-4 text-green-600" />
                                                        <span className="text-sm text-muted-foreground">
                                                            {highlight}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="space-y-3">
                                                <h4 className="font-medium text-foreground">
                                                    Trip Details
                                                </h4>
                                                <div className="space-y-2 text-sm">
                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">
                                                            Duration:
                                                        </span>
                                                        <span className="text-foreground">
                                                            {tripData.duration} days
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">
                                                            Group Size:
                                                        </span>
                                                        <span className="text-foreground">
                                                            2-12 people
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">
                                                            Difficulty:
                                                        </span>
                                                        <span className="text-foreground">
                                                            Easy to Moderate
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-muted-foreground">
                                                            Best Season:
                                                        </span>
                                                        <span className="text-foreground">
                                                            Oct - Mar
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="included">
                                <Card className="bg-card/80 backdrop-blur-sm border-border">
                                    <CardHeader>
                                        <CardTitle>What's Included</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-4">
                                                <h4 className="font-medium text-green-600 flex items-center">
                                                    <CheckCircle className="h-4 w-4 mr-2" />
                                                    Included
                                                </h4>
                                                {highlights.map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center space-x-2"
                                                    >
                                                        <Check className="h-4 w-4 text-green-600" />
                                                        <span className="text-sm">{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="space-y-4">
                                                <h4 className="font-medium text-red-600 flex items-center">
                                                    <Circle className="h-4 w-4 mr-2" />
                                                    Not Included
                                                </h4>
                                                <div className="space-y-2">
                                                    {[
                                                        'International flights',
                                                        'Travel insurance',
                                                        'Personal expenses',
                                                        'Optional activities',
                                                        'Alcoholic beverages',
                                                        'Tips and gratuities',
                                                    ].map((item, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex items-center space-x-2"
                                                        >
                                                            <Circle className="h-4 w-4 text-red-600" />
                                                            <span className="text-sm text-muted-foreground">
                                                                {item}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>

                    {/* Enhanced Sidebar with proper sticky positioning - Now takes up 2/5 of the space */}
                    <div className="lg:col-span-2 sticky-sidebar sidebar-container space-y-6 custom-scrollbar order-first lg:order-last">
                        {/* Compact Booking Summary - Now prioritized at the top */}
                        <Card
                            className="sidebar-card bg-gradient-to-br from-card via-card/95 to-primary/5 backdrop-blur-md border-border shadow-xl hover:shadow-2xl transition-all duration-300"
                            id="booking-summary"
                        >
                            <CardHeader className="pb-4">
                                <CardTitle className="flex items-center space-x-2 text-lg">
                                    <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                                        <DollarSign className="h-4 w-4 text-white" />
                                    </div>
                                    <span className="bg-gradient-to-r from-foreground to-blue-600 bg-clip-text text-transparent">
                                        Booking Summary
                                    </span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3 bg-gradient-to-r from-muted/20 to-muted/10 p-3 rounded-xl border border-border/50">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-foreground font-medium">
                                            Base Package
                                        </span>
                                        <span className="text-foreground font-semibold">
                                            SAR{' '}
                                            {(
                                                tripData.duration * budget.dailyRate
                                            ).toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-foreground font-medium">
                                            Activities
                                        </span>
                                        <span className="text-foreground font-semibold">
                                            SAR {getTotalActivityCosts().toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-foreground font-medium">
                                            Taxes & Fees
                                        </span>
                                        <span className="text-foreground font-semibold">
                                            SAR{' '}
                                            {Math.round(
                                                (tripData.duration * budget.dailyRate +
                                                    getTotalActivityCosts()) *
                                                    0.15
                                            ).toLocaleString()}
                                        </span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between p-2 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                                        <span className="text-foreground font-bold">
                                            Total per person
                                        </span>
                                        <span className="text-lg text-primary font-bold">
                                            SAR{' '}
                                            {(
                                                tripData.duration * budget.dailyRate +
                                                getTotalActivityCosts() +
                                                Math.round(
                                                    (tripData.duration * budget.dailyRate +
                                                        getTotalActivityCosts()) *
                                                        0.15
                                                )
                                            ).toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 text-base rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                                    Book Now - SAR{' '}
                                    {(
                                        tripData.duration * budget.dailyRate +
                                        getTotalActivityCosts() +
                                        Math.round(
                                            (tripData.duration * budget.dailyRate +
                                                getTotalActivityCosts()) *
                                                0.15
                                        )
                                    ).toLocaleString()}
                                </Button>

                                <div className="text-xs text-center text-muted-foreground bg-green-50 dark:bg-green-950/20 p-2 rounded-lg border border-green-200 dark:border-green-800">
                                    <CheckCircle className="h-3 w-3 text-green-600 dark:text-green-400 inline mr-1" />
                                    Free cancellation up to 24 hours
                                </div>
                            </CardContent>
                        </Card>

                        {/* Floating Action Buttons */}
                        {showFloatingActions && (
                            <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3 animate-in slide-in-from-bottom-3 duration-300">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                size="sm"
                                                className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-110"
                                                onClick={() => {
                                                    document
                                                        .getElementById('booking-summary')
                                                        ?.scrollIntoView({ behavior: 'smooth' });
                                                }}
                                            >
                                                <CreditCard className="h-5 w-5" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent side="left">
                                            <p>Go to Booking</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>

                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                size="sm"
                                                variant="secondary"
                                                className="w-12 h-12 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-110"
                                                onClick={handleShare}
                                            >
                                                <Share2 className="h-5 w-5" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent side="left">
                                            <p>Share Trip</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>

                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                size="sm"
                                                variant="secondary"
                                                className={`w-12 h-12 rounded-full backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-110 ${
                                                    isSaved
                                                        ? 'bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/20 dark:text-red-400'
                                                        : 'bg-white/90 dark:bg-gray-800/90'
                                                }`}
                                                onClick={handleSave}
                                            >
                                                {isSaved ? (
                                                    <BookmarkCheck className="h-5 w-5" />
                                                ) : (
                                                    <Bookmark className="h-5 w-5" />
                                                )}
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent side="left">
                                            <p>{isSaved ? 'Remove from Saved' : 'Save Trip'}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
