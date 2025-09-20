import { useNavigate, useLocation } from 'react-router';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import {
    ArrowLeft,
    ArrowRight,
    MapPin,
    Calendar,
    Users,
    DollarSign,
    Camera,
    Mountain,
    Utensils,
    Check,
    Hotel,
    Sparkles,
    Clock,
    Heart,
    Plane,
    Star,
    MapIcon,
    Loader2,
} from 'lucide-react';
import { DestinationSelector } from './DestinationSelector';
import { toast } from 'sonner';

const steps = [
    { id: 1, title: 'Destination & Dates', icon: MapPin },
    { id: 2, title: 'Travel Details', icon: Users },
    { id: 3, title: 'Interests', icon: Camera },
    { id: 4, title: 'Budget & Preferences', icon: DollarSign },
    { id: 5, title: 'Review & Generate', icon: Check },
];

const interests = [
    { id: 'adventure', label: 'Adventure Sports', icon: Mountain },
    { id: 'culture', label: 'Culture & History', icon: Camera },
    { id: 'food', label: 'Food & Dining', icon: Utensils },
    { id: 'relaxation', label: 'Spa & Wellness', icon: Hotel },
    { id: 'nature', label: 'Nature & Wildlife', icon: Mountain },
    { id: 'nightlife', label: 'Nightlife & Entertainment', icon: Utensils },
    { id: 'beaches', label: 'Beaches & Water Activities', icon: Mountain },
    { id: 'shopping', label: 'Shopping & Markets', icon: Camera },
    { id: 'photography', label: 'Photography & Sightseeing', icon: Camera },
];

const budgetTiers = [
    {
        id: 'budget',
        name: 'Budget Explorer',
        description: 'Great value for money',
        priceRange: '200-400 SAR/day',
        features: [
            'Budget Hotels & Hostels',
            'Public Transport',
            'Local Restaurants',
            'Self-guided Tours',
        ],
    },
    {
        id: 'comfort',
        name: 'Comfort Traveler',
        description: 'Perfect balance of comfort and value',
        priceRange: '400-800 SAR/day',
        features: [
            '3-4 Star Hotels',
            'Private Transport Options',
            'Mix of Local & Chain Restaurants',
            'Guided Tours & Activities',
        ],
    },
    {
        id: 'premium',
        name: 'Premium Experience',
        description: 'Enhanced comfort and exclusive experiences',
        priceRange: '800-1500 SAR/day',
        features: [
            '4-5 Star Hotels',
            'Private Transfers',
            'Fine Dining Experiences',
            'VIP Tours & Skip-the-Line Access',
        ],
    },
    {
        id: 'luxury',
        name: 'Luxury Escape',
        description: 'Ultimate luxury and personalized service',
        priceRange: '1500+ SAR/day',
        features: [
            '5-Star Luxury Hotels',
            'Private Chauffeur',
            'Premium Restaurants',
            'Private Guides & Exclusive Access',
        ],
    },
];

const travelStyles = [
    { id: 'nature', label: 'Nature & Outdoors', description: 'Deserts, wadis, natural wonders' },
    {
        id: 'cultural',
        label: 'Cultural Immersion',
        description: 'Heritage sites, museums, traditions',
    },
    {
        id: 'adventure',
        label: 'Adventure & Thrills',
        description: 'Desert adventures, diving, hiking',
    },
    {
        id: 'relaxation',
        label: 'Relaxation & Wellness',
        description: 'Resorts, spas, peaceful retreats',
    },
    {
        id: 'urban',
        label: 'Urban Discovery',
        description: 'Modern cities, shopping, entertainment',
    },
    {
        id: 'romantic',
        label: 'Romantic Getaway',
        description: 'Couples experiences, intimate settings',
    },
];

const groupTypes = [
    { id: 'solo', label: 'Solo Traveler', description: 'Exploring Saudi Arabia on my own' },
    { id: 'couple', label: 'Couple', description: 'Romantic getaway for two' },
    { id: 'family', label: 'Family', description: 'Family vacation with kids' },
    { id: 'friends', label: 'Friends Group', description: 'Adventure with friends' },
    { id: 'business', label: 'Business Travel', description: 'Work trip with leisure time' },
];

const saudiDestinations = [
    'Riyadh',
    'Jeddah',
    'Mecca',
    'Medina',
    'Dammam',
    'Taif',
    'Tabuk',
    'Buraidah',
    'Khobar',
    'Najran',
    'Jazan',
    'Yanbu',
    'Abha',
    'Hail',
    'Sakaka',
    'Arar',
    'AlUla',
    'NEOM',
    'Red Sea Coast',
    'Empty Quarter',
    'Asir Province',
];

export function TripPlannerUpdatedFixed() {
    const navigate = useNavigate();
    const location = useLocation();

    const [currentStep, setCurrentStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);
    const [tripData, setTripData] = useState({
        destination: (location.state as any)?.destination || '',
        startDate: '',
        endDate: '',
        duration: 7,
        groupType: '',
        travelStyle: '',
        interests: [] as string[],
        budgetTier: '',
        specialRequests: '',
    });

    const progress = (currentStep / steps.length) * 100;

    const nextStep = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const updateTripData = (field: string, value: any) => {
        setTripData((prev) => ({ ...prev, [field]: value }));
    };

    const toggleInterest = (interestId: string) => {
        const interests = tripData.interests.includes(interestId)
            ? tripData.interests.filter((id: string) => id !== interestId)
            : [...tripData.interests, interestId];
        updateTripData('interests', interests);
    };

    const calculateTotal = () => {
        const dailyRates = { budget: 300, comfort: 600, premium: 1150, luxury: 2000 };
        const baseRate = dailyRates[tripData.budgetTier as keyof typeof dailyRates] || 600;
        return Math.round(tripData.duration * baseRate);
    };

    const calculateDuration = () => {
        if (tripData.startDate && tripData.endDate) {
            const start = new Date(tripData.startDate);
            const end = new Date(tripData.endDate);
            const diffTime = Math.abs(end.getTime() - start.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays;
        }
        return tripData.duration;
    };

    const validateStep = (step: number) => {
        switch (step) {
            case 1:
                return tripData.destination && tripData.startDate && tripData.endDate;
            case 2:
                return tripData.groupType && tripData.travelStyle;
            case 3:
                return tripData.interests.length > 0;
            case 4:
                return tripData.budgetTier;
            case 5:
                return true;
            default:
                return false;
        }
    };

    const generateTrip = async () => {
        setIsGenerating(true);

        try {
            // Simulate trip generation
            await new Promise((resolve) => setTimeout(resolve, 3000));

            // Generate a unique trip ID
            const tripId = `trip-${Date.now()}`;

            // Store trip data in localStorage (in real app, this would be sent to backend)
            const generatedTrip = {
                id: tripId,
                ...tripData,
                duration: calculateDuration(),
                estimatedCost: calculateTotal(),
                createdAt: new Date().toISOString(),
                status: 'confirmed',
            };

            localStorage.setItem(`trip-${tripId}`, JSON.stringify(generatedTrip));

            toast.success('Trip generated successfully!', {
                description: 'Your personalized itinerary is ready!',
            });

            // Navigate to trip details page
            navigate(`/trip/${tripId}`);
        } catch (error) {
            toast.error('Failed to generate trip', {
                description: 'Please try again later.',
            });
        } finally {
            setIsGenerating(false);
        }
    };

    const isStepValid = validateStep(currentStep);

    return (
        <div className="min-h-screen bg-gradient-to-br from-muted/30 to-blue-50/30 dark:from-background dark:to-muted/10">
            {/* Header */}
            <div className="bg-background/90 backdrop-blur-sm border-b border-border shadow-sm sticky top-0 z-40">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-4">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate('/')}
                                className="hover:scale-105 transition-transform duration-200 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-background"
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back
                            </Button>
                            <div>
                                <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-400 dark:to-blue-500 bg-clip-text text-transparent">
                                    Plan Your Saudi Adventure
                                </h1>
                                <p className="text-sm text-muted-foreground">
                                    Create your perfect travel experience in Saudi Arabia
                                </p>
                            </div>
                        </div>
                        <Badge
                            variant="secondary"
                            className="bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-700"
                        >
                            <Sparkles className="h-3 w-3 mr-1" />
                            Step {currentStep} of {steps.length}
                        </Badge>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-8">
                        <div className="relative">
                            <Progress value={progress} className="h-3 bg-muted overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-700 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            </Progress>
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-blue-600/20 animate-pulse" />
                        </div>
                        <div className="flex justify-between mt-6">
                            {steps.map((step, index) => {
                                const Icon = step.icon;
                                const isCompleted = step.id < currentStep;
                                const isCurrent = step.id === currentStep;

                                return (
                                    <div
                                        key={step.id}
                                        className={`flex flex-col items-center transition-all duration-300 ${
                                            isCompleted
                                                ? 'text-blue-600 scale-105'
                                                : isCurrent
                                                  ? 'text-blue-600 scale-110'
                                                  : 'text-muted-foreground'
                                        }`}
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-all duration-300 shadow-sm ${
                                                isCompleted
                                                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-blue-200'
                                                    : isCurrent
                                                      ? 'bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 text-blue-600 dark:text-blue-300 shadow-blue-200 ring-4 ring-blue-100 dark:ring-blue-900'
                                                      : 'bg-muted'
                                            }`}
                                        >
                                            {isCompleted ? (
                                                <Check className="h-5 w-5 animate-in fade-in-0 zoom-in-75 duration-300" />
                                            ) : (
                                                <Icon
                                                    className={`h-5 w-5 ${isCurrent ? 'animate-pulse' : ''}`}
                                                />
                                            )}
                                        </div>
                                        <span
                                            className={`text-xs text-center font-medium transition-all duration-300 ${
                                                isCurrent ? 'text-blue-600 dark:text-blue-400' : ''
                                            }`}
                                        >
                                            {step.title}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="max-w-4xl mx-auto">
                    {/* AI Trip Creation Button */}
                    <div className="mb-8">
                        <Button
                            onClick={() => navigate('/tour-guide')}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-0"
                        >
                            <div className="flex items-center justify-center space-x-3">
                                <Sparkles className="h-5 w-5" />
                                <span className="font-semibold">Create trip using AI</span>
                                <ArrowRight className="h-4 w-4" />
                            </div>
                        </Button>
                    </div>
                    {/* Step 1: Destination & Dates */}
                    {currentStep === 1 && (
                        <Card className="shadow-lg border-border bg-card/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-t-lg">
                                <CardTitle className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                                        <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <span className="text-lg text-foreground">
                                            Where and When?
                                        </span>
                                        <p className="text-sm text-muted-foreground font-normal mt-1">
                                            Let's start planning your amazing Saudi journey
                                        </p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <Label htmlFor="destination">Destination in Saudi Arabia</Label>
                                    <Select
                                        value={tripData.destination}
                                        onValueChange={(value) =>
                                            updateTripData('destination', value)
                                        }
                                    >
                                        <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
                                            <SelectValue placeholder="Choose your Saudi destination..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {saudiDestinations.map((destination) => (
                                                <SelectItem key={destination} value={destination}>
                                                    {destination}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="start-date"
                                            className="flex items-center space-x-2"
                                        >
                                            <Calendar className="h-4 w-4 text-blue-500" />
                                            <span>Departure Date</span>
                                        </Label>
                                        <Input
                                            id="start-date"
                                            type="date"
                                            value={tripData.startDate}
                                            onChange={(e) =>
                                                updateTripData('startDate', e.target.value)
                                            }
                                            className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="end-date"
                                            className="flex items-center space-x-2"
                                        >
                                            <Calendar className="h-4 w-4 text-blue-500" />
                                            <span>Return Date</span>
                                        </Label>
                                        <Input
                                            id="end-date"
                                            type="date"
                                            value={tripData.endDate}
                                            onChange={(e) =>
                                                updateTripData('endDate', e.target.value)
                                            }
                                            className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                        />
                                    </div>
                                </div>

                                {tripData.startDate && tripData.endDate && (
                                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                                        <div className="flex items-start space-x-3">
                                            <div className="p-1 bg-green-100 dark:bg-green-900/50 rounded-full">
                                                <Calendar className="h-4 w-4 text-green-600 dark:text-green-400" />
                                            </div>
                                            <div>
                                                <p className="text-green-800 dark:text-green-300 font-medium text-sm">
                                                    Trip Duration
                                                </p>
                                                <p className="text-green-700 dark:text-green-400 text-sm mt-1">
                                                    Your trip will be {calculateDuration()} days
                                                    long
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                                    <div className="flex items-start space-x-3">
                                        <div className="p-1 bg-blue-100 dark:bg-blue-900/50 rounded-full">
                                            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-blue-800 dark:text-blue-300 font-medium text-sm">
                                                Planning Tip
                                            </p>
                                            <p className="text-blue-700 dark:text-blue-400 text-sm mt-1">
                                                Saudi Arabia has amazing weather from October to
                                                March. Consider visiting during cooler months for
                                                the best experience!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Step 2: Travel Details */}
                    {currentStep === 2 && (
                        <Card className="shadow-lg border-border bg-card/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-t-lg">
                                <CardTitle className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                                        <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <span className="text-lg text-foreground">
                                            Travel Details
                                        </span>
                                        <p className="text-sm text-muted-foreground font-normal mt-1">
                                            Tell us about your travel style and group
                                        </p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div>
                                    <Label>Group Type</Label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                                        {groupTypes.map((group) => {
                                            const isSelected = tripData.groupType === group.id;
                                            return (
                                                <div
                                                    key={group.id}
                                                    className={`p-5 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${
                                                        isSelected
                                                            ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/50 scale-[1.02]'
                                                            : 'border-border hover:border-blue-300 bg-card hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
                                                    }`}
                                                    onClick={() =>
                                                        updateTripData('groupType', group.id)
                                                    }
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex-1">
                                                            <p
                                                                className={`font-medium transition-colors ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-foreground'}`}
                                                            >
                                                                {group.label}
                                                            </p>
                                                            <p className="text-sm text-muted-foreground mt-1">
                                                                {group.description}
                                                            </p>
                                                        </div>
                                                        {isSelected && (
                                                            <div className="ml-3 p-1 bg-blue-500 rounded-full">
                                                                <Check className="h-4 w-4 text-white" />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div>
                                    <Label>Travel Style</Label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                                        {travelStyles.map((style) => {
                                            const isSelected = tripData.travelStyle === style.id;
                                            return (
                                                <div
                                                    key={style.id}
                                                    className={`p-5 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${
                                                        isSelected
                                                            ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/50 scale-[1.02]'
                                                            : 'border-border hover:border-blue-300 bg-card hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
                                                    }`}
                                                    onClick={() =>
                                                        updateTripData('travelStyle', style.id)
                                                    }
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex-1">
                                                            <p
                                                                className={`font-medium transition-colors ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-foreground'}`}
                                                            >
                                                                {style.label}
                                                            </p>
                                                            <p className="text-sm text-muted-foreground mt-1">
                                                                {style.description}
                                                            </p>
                                                        </div>
                                                        {isSelected && (
                                                            <div className="ml-3 p-1 bg-blue-500 rounded-full">
                                                                <Check className="h-4 w-4 text-white" />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Step 3: Interests */}
                    {currentStep === 3 && (
                        <Card className="shadow-lg border-border bg-card/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-900/20 dark:to-teal-900/20 rounded-t-lg">
                                <CardTitle className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                                        <Camera className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <span className="text-lg text-foreground">
                                            What Sparks Your Interest?
                                        </span>
                                        <p className="text-sm text-muted-foreground font-normal mt-1">
                                            Choose what excites you most about traveling in Saudi
                                            Arabia
                                        </p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {interests.map((interest) => {
                                        const Icon = interest.icon;
                                        const isSelected = tripData.interests.includes(interest.id);

                                        return (
                                            <div
                                                key={interest.id}
                                                className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${
                                                    isSelected
                                                        ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-lg shadow-blue-200/50 dark:shadow-blue-900/50 scale-[1.02]'
                                                        : 'border-border hover:border-blue-300 bg-card hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
                                                }`}
                                                onClick={() => toggleInterest(interest.id)}
                                            >
                                                <div className="flex items-center space-x-3">
                                                    <div
                                                        className={`p-2 rounded-lg transition-colors ${
                                                            isSelected
                                                                ? 'bg-blue-200 dark:bg-blue-900/50'
                                                                : 'bg-muted'
                                                        }`}
                                                    >
                                                        <Icon
                                                            className={`h-5 w-5 ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-muted-foreground'}`}
                                                        />
                                                    </div>
                                                    <span
                                                        className={`font-medium transition-colors flex-1 ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-foreground'}`}
                                                    >
                                                        {interest.label}
                                                    </span>
                                                    {isSelected && (
                                                        <div className="p-1 bg-blue-500 rounded-full">
                                                            <Check className="h-4 w-4 text-white" />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                                    <div className="flex items-start space-x-3">
                                        <div className="p-1 bg-blue-100 dark:bg-blue-900/50 rounded-full">
                                            <Heart className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <p className="text-blue-800 dark:text-blue-300 font-medium text-sm">
                                                Personal Touch
                                            </p>
                                            <p className="text-blue-700 dark:text-blue-400 text-sm mt-1">
                                                Select multiple interests to get the most
                                                personalized recommendations for your Saudi
                                                adventure!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Step 4: Budget Selection */}
                    {currentStep === 4 && (
                        <Card className="shadow-lg border-border bg-card/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-t-lg">
                                <CardTitle className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                                        <DollarSign className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <span className="text-lg text-foreground">
                                            Choose Your Experience Level
                                        </span>
                                        <p className="text-sm text-muted-foreground font-normal mt-1">
                                            Select the perfect balance of comfort and value
                                        </p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {budgetTiers.map((tier) => {
                                        const isSelected = tripData.budgetTier === tier.id;
                                        return (
                                            <div
                                                key={tier.id}
                                                className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
                                                    isSelected
                                                        ? 'border-blue-500 ring-4 ring-blue-100 dark:ring-blue-900 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-xl shadow-blue-200/50 dark:shadow-blue-900/50 scale-[1.02]'
                                                        : 'border-border hover:border-blue-300 bg-card hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
                                                }`}
                                                onClick={() =>
                                                    updateTripData('budgetTier', tier.id)
                                                }
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className="flex-1">
                                                        <h3
                                                            className={`font-medium mb-2 text-lg ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-foreground'}`}
                                                        >
                                                            {tier.name}
                                                        </h3>
                                                        <p className="text-sm text-muted-foreground mb-3">
                                                            {tier.description}
                                                        </p>
                                                        <div
                                                            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                                                isSelected
                                                                    ? 'bg-blue-200 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300'
                                                                    : 'bg-muted text-muted-foreground'
                                                            }`}
                                                        >
                                                            <span className="mr-1">💰</span>
                                                            {tier.priceRange}
                                                        </div>
                                                    </div>
                                                    {isSelected && (
                                                        <div className="ml-3 p-2 bg-blue-500 rounded-full">
                                                            <Check className="h-5 w-5 text-white" />
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="space-y-3">
                                                    {tier.features.map((feature, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-center space-x-3 text-sm"
                                                        >
                                                            <div className="p-1 bg-green-100 dark:bg-green-900/50 rounded-full">
                                                                <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                                                            </div>
                                                            <span className="text-foreground font-medium">
                                                                {feature}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div>
                                    <Label htmlFor="special-requests">
                                        Special Requests & Preferences
                                    </Label>
                                    <Textarea
                                        id="special-requests"
                                        value={tripData.specialRequests}
                                        onChange={(e) =>
                                            updateTripData('specialRequests', e.target.value)
                                        }
                                        placeholder="Tell us about dietary requirements, accessibility needs, special occasions, or any other preferences that will make your Saudi trip perfect..."
                                        rows={4}
                                        className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Step 5: Review & Generate */}
                    {currentStep === 5 && (
                        <Card className="shadow-lg border-border bg-card/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-t-lg">
                                <CardTitle className="flex items-center space-x-3">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                                        <Check className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <span className="text-lg text-foreground">
                                            Review Your Trip
                                        </span>
                                        <p className="text-sm text-muted-foreground font-normal mt-1">
                                            Confirm your details and generate your personalized
                                            itinerary
                                        </p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div className="p-4 bg-muted/50 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <MapPin className="h-4 w-4 text-blue-500" />
                                                <span className="font-medium">Destination</span>
                                            </div>
                                            <p className="text-lg">{tripData.destination}</p>
                                        </div>

                                        <div className="p-4 bg-muted/50 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Calendar className="h-4 w-4 text-blue-500" />
                                                <span className="font-medium">Dates</span>
                                            </div>
                                            <p>
                                                {tripData.startDate} to {tripData.endDate}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {calculateDuration()} days
                                            </p>
                                        </div>

                                        <div className="p-4 bg-muted/50 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Users className="h-4 w-4 text-blue-500" />
                                                <span className="font-medium">Travel Style</span>
                                            </div>
                                            <p>
                                                {
                                                    groupTypes.find(
                                                        (g) => g.id === tripData.groupType
                                                    )?.label
                                                }
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {
                                                    travelStyles.find(
                                                        (s) => s.id === tripData.travelStyle
                                                    )?.label
                                                }
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="p-4 bg-muted/50 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Heart className="h-4 w-4 text-blue-500" />
                                                <span className="font-medium">Interests</span>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {tripData.interests.map((interestId) => {
                                                    const interest = interests.find(
                                                        (i) => i.id === interestId
                                                    );
                                                    return (
                                                        <Badge
                                                            key={interestId}
                                                            variant="secondary"
                                                            className="bg-blue-100 text-blue-700"
                                                        >
                                                            {interest?.label}
                                                        </Badge>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div className="p-4 bg-muted/50 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <DollarSign className="h-4 w-4 text-blue-500" />
                                                <span className="font-medium">Budget</span>
                                            </div>
                                            <p>
                                                {
                                                    budgetTiers.find(
                                                        (b) => b.id === tripData.budgetTier
                                                    )?.name
                                                }
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {
                                                    budgetTiers.find(
                                                        (b) => b.id === tripData.budgetTier
                                                    )?.priceRange
                                                }
                                            </p>
                                        </div>

                                        <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Star className="h-4 w-4 text-green-600" />
                                                <span className="font-medium text-green-800 dark:text-green-300">
                                                    Estimated Cost
                                                </span>
                                            </div>
                                            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                                {calculateTotal().toLocaleString()} SAR
                                            </p>
                                            <p className="text-sm text-green-600 dark:text-green-400">
                                                For {calculateDuration()} days
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {tripData.specialRequests && (
                                    <div className="p-4 bg-muted/50 rounded-lg">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Sparkles className="h-4 w-4 text-blue-500" />
                                            <span className="font-medium">Special Requests</span>
                                        </div>
                                        <p className="text-sm">{tripData.specialRequests}</p>
                                    </div>
                                )}

                                <div className="pt-4">
                                    <Button
                                        onClick={generateTrip}
                                        disabled={isGenerating}
                                        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 text-lg"
                                    >
                                        {isGenerating ? (
                                            <>
                                                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                                                Generating Your Perfect Trip...
                                            </>
                                        ) : (
                                            <>
                                                <Plane className="h-5 w-5 mr-2" />
                                                Generate My Saudi Adventure
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-8">
                        <Button
                            variant="outline"
                            onClick={prevStep}
                            disabled={currentStep === 1}
                            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white disabled:opacity-50"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Previous
                        </Button>

                        {currentStep < steps.length ? (
                            <Button
                                onClick={nextStep}
                                disabled={!isStepValid}
                                className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
                            >
                                Next
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    );
}
