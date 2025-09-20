import { useState, useRef, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { ScrollArea } from '../../components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import { Separator } from '../../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
    Send,
    Mic,
    MicOff,
    MapPin,
    Clock,
    Star,
    Camera,
    Navigation,
    MessageCircle,
    Bot,
    User,
    Compass,
    Calendar,
    Coffee,
    Utensils,
    Hotel,
    Plane,
} from 'lucide-react';
import { toast } from 'sonner';

interface ChatMessage {
    id: string;
    type: 'user' | 'bot';
    content: string;
    timestamp: Date;
    suggestions?: string[];
}

interface UserPreferences {
    city?: string;
    weather?: string;
    geography?: string;
    interests?: string[];
    budget?: string;
    duration?: string;
    travelStyle?: string;
}

interface TourGuide {
    id: string;
    name: string;
    location: string;
    rating: number;
    specialties: string[];
    languages: string[];
    pricePerHour: number;
    avatar: string;
    isOnline: boolean;
    description: string;
    toursCompleted: number;
}

// Saudi Arabian cities and their characteristics
const saudiCities = [
    {
        name: 'Riyadh',
        region: 'Central',
        climate: 'Desert',
        features: ['Modern city', 'Business hub', 'Museums', 'Shopping'],
    },
    {
        name: 'Jeddah',
        region: 'Western',
        climate: 'Coastal',
        features: ['Red Sea', 'Historic Old Town', 'Coral reefs', 'Beaches'],
    },
    {
        name: 'Mecca',
        region: 'Western',
        climate: 'Desert',
        features: ['Holy sites', 'Religious tourism', 'Historical significance'],
    },
    {
        name: 'Medina',
        region: 'Western',
        climate: 'Desert',
        features: ["Prophet's Mosque", 'Islamic heritage', 'Religious tourism'],
    },
    {
        name: 'Dammam',
        region: 'Eastern',
        climate: 'Coastal',
        features: ['Persian Gulf', 'Modern architecture', 'Coastal activities'],
    },
    {
        name: 'Tabuk',
        region: 'Northern',
        climate: 'Mountainous',
        features: ['Ancient sites', 'Mountainous terrain', 'Historical ruins'],
    },
    {
        name: 'Abha',
        region: 'Southern',
        climate: 'Highland',
        features: ['Green mountains', 'Cool weather', 'Natural beauty'],
    },
    {
        name: 'Al Khobar',
        region: 'Eastern',
        climate: 'Coastal',
        features: ['Beaches', 'Modern lifestyle', 'Waterfront'],
    },
    {
        name: 'Buraidah',
        region: 'Central',
        climate: 'Desert',
        features: ['Traditional culture', 'Date farms', 'Heritage'],
    },
    {
        name: 'Khamis Mushait',
        region: 'Southern',
        climate: 'Highland',
        features: ['Mountain views', 'Cool climate', 'Natural attractions'],
    },
];

const tourGuides: TourGuide[] = [
    {
        id: '1',
        name: 'Ahmed Al-Rashid',
        location: 'Riyadh, Saudi Arabia',
        rating: 4.9,
        specialties: ['Historical Sites', 'Modern Architecture', 'Local Culture'],
        languages: ['Arabic', 'English'],
        pricePerHour: 120, // SAR
        avatar: '/api/placeholder/150/150',
        isOnline: true,
        description:
            "Expert guide specializing in Riyadh's rich history and modern transformation.",
        toursCompleted: 156,
    },
    {
        id: '2',
        name: 'Fatima Al-Zahrani',
        location: 'Jeddah, Saudi Arabia',
        rating: 4.8,
        specialties: ['Red Sea Tours', 'Historic Jeddah', 'Cultural Heritage'],
        languages: ['Arabic', 'English', 'French'],
        pricePerHour: 110, // SAR
        avatar: '/api/placeholder/150/150',
        isOnline: true,
        description:
            'Local Jeddah expert with deep knowledge of coastal culture and UNESCO heritage sites.',
        toursCompleted: 203,
    },
    {
        id: '3',
        name: 'Omar Al-Ghamdi',
        location: 'AlUla, Saudi Arabia',
        rating: 4.9,
        specialties: ['Archaeological Sites', 'Desert Adventures', 'Ancient History'],
        languages: ['Arabic', 'English'],
        pricePerHour: 130, // SAR
        avatar: '/api/placeholder/150/150',
        isOnline: true,
        description:
            "Archaeological specialist and desert guide with extensive knowledge of AlUla's ancient civilizations.",
        toursCompleted: 89,
    },
    {
        id: '4',
        name: 'Layla Al-Dosari',
        location: 'Abha, Saudi Arabia',
        rating: 4.7,
        specialties: ['Mountain Tours', 'Nature Photography', 'Traditional Crafts'],
        languages: ['Arabic', 'English'],
        pricePerHour: 100, // SAR
        avatar: '/api/placeholder/150/150',
        isOnline: true,
        description:
            "Mountain guide specializing in Asir region's natural beauty and traditional Asiri culture.",
        toursCompleted: 134,
    },
];

export default function TourGuidePage() {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: '1',
            type: 'bot',
            content:
                "مرحباً! Welcome to Jadwala AI, your intelligent Saudi Arabia tour guide assistant. I'm here to help you discover the amazing destinations and experiences across the Kingdom. To get started, what city in Saudi Arabia are you staying at or planning to visit? You can mention cities like Riyadh for modern experiences, Jeddah for coastal culture, AlUla for ancient history, Abha for mountain adventures, or simply tell me you're not sure and I'll help you choose based on your preferences.",
            timestamp: new Date(),
            suggestions: [
                'Tell me about Riyadh',
                "I'm interested in Jeddah",
                'What about AlUla?',
                "I'm not sure which city",
            ],
        },
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [selectedGuide, setSelectedGuide] = useState<TourGuide | null>(null);
    const [isTyping, setIsTyping] = useState(false);
    const [userPreferences, setUserPreferences] = useState<UserPreferences>({});
    const [conversationState, setConversationState] = useState<
        'city_selection' | 'preferences' | 'recommendations' | 'general'
    >('city_selection');
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = () => {
        if (!inputMessage.trim()) return;

        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            content: inputMessage,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputMessage('');
        setIsTyping(true);

        // Simulate AI response with realistic delay
        setTimeout(
            () => {
                const botResponse = generateBotResponse(inputMessage);
                setMessages((prev) => [...prev, botResponse]);
                setIsTyping(false);
            },
            Math.random() * 1000 + 1000
        ); // 1-2 seconds delay
    };

    const generateBotResponse = (userInput: string): ChatMessage => {
        const input = userInput.toLowerCase();
        let response = '';
        let suggestions: string[] = [];

        // Enhanced general conversation handling for natural responses
        if (input.includes('guide') || input.includes('tour')) {
            const location = extractLocation(input);
            if (location) {
                response = `Great! I found some excellent tour guides in ${location}. Our local experts specialize in different areas - some focus on historical and cultural experiences, others on adventure activities, food tours, or photography expeditions. Each guide has unique specialties and great reviews from previous travelers. Would you like me to help you find a specific type of tour or show you all available options?`;
                suggestions = [
                    'Show me historical tour guides',
                    'Adventure guides interest me',
                    'Food tour specialists',
                    'Photography experts',
                    'Show all guides',
                ];
            } else {
                response =
                    "I'd love to help you find the perfect tour guide! Saudi Arabia has incredible local experts who know all the best spots and hidden gems. Whether you're interested in ancient history, modern culture, desert adventures, coastal experiences, or culinary journeys, I can connect you with the right guide. What destination or type of experience interests you most?";
                suggestions = [
                    'Historical experiences',
                    'Desert adventures',
                    'Coastal culture',
                    'Food experiences',
                    'Help me choose',
                ];
            }
        } else if (
            input.includes('restaurant') ||
            input.includes('food') ||
            input.includes('eat') ||
            input.includes('dining')
        ) {
            response = `Excellent choice! Saudi cuisine offers an incredible blend of traditional flavors and modern innovations. From authentic Kabsa and Mandi in local restaurants to fine dining experiences in major cities, there's something for every palate. I can recommend traditional local eateries, modern Saudi fusion restaurants, street food adventures, or even cooking classes where you can learn to make these dishes yourself.`;
            suggestions = [
                'Traditional local restaurants',
                'Modern fusion dining',
                'Street food tours',
                'Cooking classes',
                'Regional specialties',
            ];
        } else if (
            input.includes('weather') ||
            input.includes('climate') ||
            input.includes('season')
        ) {
            response =
                "Great question! Saudi Arabia's climate varies significantly by region and season. The best time to visit is generally October through March when temperatures are more comfortable. Coastal areas like Jeddah tend to be more humid, mountain regions like Abha offer cooler temperatures year-round, while desert areas have dramatic temperature differences between day and night. I can provide specific climate information for any region you're considering.";
            suggestions = [
                'Best months to visit',
                'Regional climate differences',
                'What to pack',
                'Seasonal activities',
            ];
        } else if (input.includes('budget') || input.includes('cost') || input.includes('price')) {
            response =
                'Smart planning! Saudi Arabia offers experiences for every budget level. You can enjoy free attractions like public beaches and heritage villages, mid-range experiences like guided city tours and traditional restaurants, or luxury experiences like private desert camps and fine dining. Tour guide rates typically range from SAR 100-150 per hour depending on specialization and group size. I can help you plan within any budget range.';
            suggestions = [
                'Budget-friendly options',
                'Mid-range experiences',
                'Luxury recommendations',
                'Free attractions',
            ];
        } else {
            // Handle conversational flow based on current state
            switch (conversationState) {
                case 'city_selection':
                    if (saudiCities.some((city) => input.includes(city.name.toLowerCase()))) {
                        const selectedCity = saudiCities.find((city) =>
                            input.includes(city.name.toLowerCase())
                        );
                        if (selectedCity) {
                            setUserPreferences((prev) => ({ ...prev, city: selectedCity.name }));
                            setConversationState('recommendations');
                            response = `Excellent choice! ${selectedCity.name} is a wonderful destination with ${selectedCity.features.join(', ')}. I can help you discover historical and cultural sites, adventure and outdoor activities, local food and dining experiences, or photography and scenic spots. What type of activities interest you most in ${selectedCity.name}?`;
                            suggestions = [
                                'Tell me about historical sites',
                                'I love adventure activities',
                                'Food experiences sound great',
                                'Best photography locations',
                            ];
                        }
                    } else if (
                        input.includes('not sure') ||
                        input.includes("don't know") ||
                        input.includes('unsure')
                    ) {
                        setConversationState('preferences');
                        response =
                            "No problem! I'll help you find the perfect Saudi destination based on your preferences. Let's start with the weather - do you prefer hot desert climate like Riyadh, coastal and humid weather like Jeddah, cool mountains like Abha, or are you flexible with any weather conditions?";
                        suggestions = [
                            'I prefer hot desert weather',
                            'Coastal sounds nice',
                            'Cool mountains appeal to me',
                            "I'm flexible with weather",
                        ];
                    } else {
                        response =
                            "I'd be happy to help you choose the perfect Saudi destination! You can tell me about cities like Riyadh for modern experiences, Jeddah for Red Sea culture, Mecca or Medina for religious tourism, AlUla for ancient history, Abha for mountain adventures, or simply say you're not sure and I'll help you decide based on your preferences.";
                        suggestions = [
                            'Tell me about Riyadh',
                            'Jeddah sounds interesting',
                            'I want historical experiences',
                            "I'm not sure, help me choose",
                        ];
                    }
                    break;

                case 'preferences':
                    if (!userPreferences.weather) {
                        if (input.includes('desert') || input.includes('hot')) {
                            setUserPreferences((prev) => ({ ...prev, weather: 'desert' }));
                        } else if (input.includes('coastal') || input.includes('humid')) {
                            setUserPreferences((prev) => ({ ...prev, weather: 'coastal' }));
                        } else if (input.includes('cool') || input.includes('mountain')) {
                            setUserPreferences((prev) => ({ ...prev, weather: 'mountain' }));
                        } else if (input.includes('moderate') || input.includes('highland')) {
                            setUserPreferences((prev) => ({ ...prev, weather: 'highland' }));
                        } else if (input.includes('flexible')) {
                            setUserPreferences((prev) => ({ ...prev, weather: 'flexible' }));
                        }

                        response =
                            'Great choice! Now, what type of geography and activities appeal to you most? I can suggest sea and coastal activities with beaches and diving, desert safari adventures with camping and stargazing, casual city events like museums and shopping, mountain adventures with hiking and nature, or historical and archaeological sites with ancient wonders.';
                        suggestions = [
                            'I love the sea and beaches',
                            'Desert safari sounds exciting',
                            'City activities appeal to me',
                            'Mountain adventures interest me',
                            'Historical sites fascinate me',
                        ];
                    } else if (!userPreferences.geography) {
                        if (
                            input.includes('sea') ||
                            input.includes('coastal') ||
                            input.includes('beach')
                        ) {
                            setUserPreferences((prev) => ({ ...prev, geography: 'coastal' }));
                        } else if (
                            input.includes('desert') ||
                            input.includes('safari') ||
                            input.includes('dunes')
                        ) {
                            setUserPreferences((prev) => ({ ...prev, geography: 'desert' }));
                        } else if (
                            input.includes('city') ||
                            input.includes('urban') ||
                            input.includes('casual')
                        ) {
                            setUserPreferences((prev) => ({ ...prev, geography: 'urban' }));
                        } else if (
                            input.includes('mountain') ||
                            input.includes('hiking') ||
                            input.includes('nature')
                        ) {
                            setUserPreferences((prev) => ({ ...prev, geography: 'mountain' }));
                        } else if (
                            input.includes('historical') ||
                            input.includes('archaeological')
                        ) {
                            setUserPreferences((prev) => ({ ...prev, geography: 'historical' }));
                        }

                        // Generate city recommendations based on preferences
                        const recommendedCities = generateCityRecommendations(userPreferences);
                        setConversationState('recommendations');
                        response = `Perfect! Based on your preferences for ${userPreferences.weather} weather and ${userPreferences.geography} activities, I recommend these Saudi destinations: ${recommendedCities.map((city) => city.name).join(', ')}. I can tell you more about each city's unique attractions, compare their highlights, or show you the best tour guides available for these destinations.`;
                        suggestions = [
                            `What makes ${recommendedCities[0]?.name} special?`,
                            'Compare these cities for me',
                            'Show me tour guides',
                            'What are the must-see attractions?',
                        ];
                    }
                    break;

                case 'recommendations':
                    // Handle specific activity requests and guide recommendations
                    if (input.includes('historical') || input.includes('culture')) {
                        response =
                            "Excellent choice! Saudi Arabia has incredible historical and cultural sites like AlUla's ancient Nabatean tombs, the UNESCO World Heritage site of Diriyah, and the traditional architecture of Asir region. I can connect you with specialized guides who are experts in Islamic history, archaeological sites, and traditional Saudi culture. Would you like me to find history specialists, arrange archaeological site tours, or set up traditional culture experiences?";
                        suggestions = [
                            'Find me a history specialist',
                            'Archaeological tours interest me',
                            'Traditional culture experiences',
                            'UNESCO World Heritage sites',
                        ];
                    } else if (input.includes('adventure') || input.includes('outdoor')) {
                        response =
                            "Adventure awaits! Saudi Arabia offers incredible outdoor experiences from desert camping under the stars in the Empty Quarter, dune bashing in the red sands, mountain hiking in Abha's cool highlands, to Red Sea diving with pristine coral reefs. I can find you desert adventure guides, mountain hiking experts, diving instructors, or photography tour specialists.";
                        suggestions = [
                            'Desert camping sounds amazing',
                            'Mountain hiking appeals to me',
                            'Red Sea diving interests me',
                            'Photography tours would be perfect',
                        ];
                    } else if (input.includes('food') || input.includes('dining')) {
                        response =
                            'Saudi cuisine is absolutely amazing! From traditional dishes like Kabsa (spiced rice with meat), Mandi (slow-cooked lamb), and Jareesh (crushed wheat porridge), to modern fine dining experiences in Riyadh and Jeddah. I can recommend food tour guides who know the best local spots, arrange traditional cooking classes, suggest street food adventures, or find fine dining recommendations.';
                        suggestions = [
                            'Traditional food tours sound great',
                            "I'd love a cooking class",
                            'Street food adventures appeal to me',
                            'Fine dining recommendations please',
                        ];
                    } else if (input.includes('everything') || input.includes('all')) {
                        response =
                            'I love your enthusiasm! Saudi Arabia has so much to offer - from the ancient wonder of AlUla to the modern skyline of Riyadh, from Red Sea coral reefs to Empty Quarter sand dunes. Our top-rated local guides can create comprehensive tours covering culture, adventure, food, and hidden gems. Would you like to see all available guides, explore custom tour packages, or learn about multi-day experiences?';
                        suggestions = [
                            'Show me all available guides',
                            'Custom tours sound perfect',
                            'Multi-day experiences interest me',
                            'What are the hidden gems?',
                        ];
                    } else {
                        response =
                            "I'm here to help you discover the best of Saudi Arabia! Whether you're interested in historical tours through ancient sites, adventure activities in stunning landscapes, authentic food experiences with local flavors, or cultural immersion in traditional Saudi life, I can connect you with the perfect guides and experiences.";
                        suggestions = [
                            'Historical tours fascinate me',
                            'Adventure activities sound fun',
                            'Food experiences appeal to me',
                            'Cultural immersion interests me',
                        ];
                    }
                    break;

                default:
                    response =
                        "I'm here to help you discover the best of Saudi Arabia! Whether you need expert tour guides, activity recommendations, travel advice, or help planning your perfect itinerary, just let me know what you're looking for and I'll provide personalized suggestions.";
                    suggestions = [
                        'Help me choose a city',
                        'Browse tour guides',
                        'Get travel advice',
                        'Plan my activities',
                    ];
            }
        }

        return {
            id: Date.now().toString() + '_bot',
            type: 'bot',
            content: response,
            timestamp: new Date(),
            suggestions,
        };
    };

    const generateCityRecommendations = (preferences: UserPreferences) => {
        const { weather, geography } = preferences;
        let recommendedCities = [...saudiCities];

        // Filter by weather preference
        if (weather === 'desert') {
            recommendedCities = recommendedCities.filter((city) => city.climate === 'Desert');
        } else if (weather === 'coastal') {
            recommendedCities = recommendedCities.filter((city) => city.climate === 'Coastal');
        } else if (weather === 'mountain') {
            recommendedCities = recommendedCities.filter(
                (city) => city.climate === 'Highland' || city.climate === 'Mountainous'
            );
        }

        // Filter by geography preference
        if (geography === 'coastal') {
            recommendedCities = recommendedCities.filter((city) =>
                city.features.some(
                    (feature) =>
                        feature.toLowerCase().includes('sea') ||
                        feature.toLowerCase().includes('beach') ||
                        feature.toLowerCase().includes('coastal')
                )
            );
        } else if (geography === 'desert') {
            recommendedCities = recommendedCities.filter(
                (city) =>
                    city.climate === 'Desert' &&
                    !city.features.some((feature) => feature.toLowerCase().includes('sea'))
            );
        } else if (geography === 'urban') {
            recommendedCities = recommendedCities.filter((city) =>
                city.features.some(
                    (feature) =>
                        feature.toLowerCase().includes('modern') ||
                        feature.toLowerCase().includes('business') ||
                        feature.toLowerCase().includes('shopping')
                )
            );
        } else if (geography === 'historical') {
            recommendedCities = recommendedCities.filter((city) =>
                city.features.some(
                    (feature) =>
                        feature.toLowerCase().includes('historic') ||
                        feature.toLowerCase().includes('heritage') ||
                        feature.toLowerCase().includes('ancient') ||
                        feature.toLowerCase().includes('holy')
                )
            );
        }

        return recommendedCities.slice(0, 3); // Return top 3 recommendations
    };

    const extractLocation = (input: string): string | null => {
        const locations = saudiCities.map((city) => city.name.toLowerCase());
        for (const location of locations) {
            if (input.includes(location)) {
                return location.charAt(0).toUpperCase() + location.slice(1);
            }
        }
        return null;
    };

    const extractCuisine = (input: string): string | null => {
        const cuisines = [
            'italian',
            'french',
            'japanese',
            'chinese',
            'mexican',
            'indian',
            'thai',
            'korean',
            'greek',
            'spanish',
        ];
        for (const cuisine of cuisines) {
            if (input.includes(cuisine)) {
                return cuisine.charAt(0).toUpperCase() + cuisine.slice(1);
            }
        }
        return null;
    };

    const handleSuggestionClick = (suggestion: string) => {
        setInputMessage(suggestion);
    };

    const toggleVoiceInput = () => {
        if (isListening) {
            setIsListening(false);
            toast.success('Voice input stopped');
        } else {
            setIsListening(true);
            toast.success('Voice input started - speak now!');
            // Simulate voice input (in production, integrate with Web Speech API)
            setTimeout(() => {
                setIsListening(false);
                setInputMessage("I'd like to explore Riyadh and learn about Saudi culture");
            }, 3000);
        }
    };

    const handleGuideContact = (guide: TourGuide) => {
        toast.success(`Connecting you with ${guide.name}...`);
        // In a real app, this would open a chat or contact form
    };

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="mb-8 text-center">
                <h1 className="text-4xl mb-2">Saudi Arabia AI Tour Guide</h1>
                <p className="text-lg text-muted-foreground">
                    Your intelligent companion for discovering the Kingdom's heritage, culture, and
                    hidden gems
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Chat Interface */}
                <div className="lg:col-span-2">
                    <Card className="h-[600px] flex flex-col">
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2">
                                <Bot className="h-5 w-5 text-blue-600" />
                                Jadwala AI Assistant
                                <Badge variant="secondary" className="ml-auto">
                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                                    Online & Ready
                                </Badge>
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="flex-1 flex flex-col p-0">
                            <ScrollArea className="flex-1 px-6" ref={scrollAreaRef}>
                                <div className="space-y-4">
                                    {messages.map((message) => (
                                        <div key={message.id} className="flex gap-3">
                                            <Avatar className="w-8 h-8">
                                                <AvatarFallback
                                                    className={
                                                        message.type === 'user'
                                                            ? 'bg-blue-100'
                                                            : 'bg-green-100'
                                                    }
                                                >
                                                    {message.type === 'user' ? (
                                                        <User className="w-4 h-4 text-blue-600" />
                                                    ) : (
                                                        <Bot className="w-4 h-4 text-green-600" />
                                                    )}
                                                </AvatarFallback>
                                            </Avatar>

                                            <div className="flex-1 space-y-2">
                                                <div
                                                    className={`rounded-lg p-3 ${
                                                        message.type === 'user'
                                                            ? 'bg-blue-50 dark:bg-blue-900/20'
                                                            : 'bg-muted'
                                                    }`}
                                                >
                                                    <p className="text-sm">{message.content}</p>
                                                </div>

                                                {/* Natural Conversation Suggestions */}
                                                {message.suggestions &&
                                                    message.suggestions.length > 0 && (
                                                        <div className="flex flex-wrap gap-2 mt-3">
                                                            {message.suggestions.map(
                                                                (suggestion, index) => (
                                                                    <Button
                                                                        key={index}
                                                                        variant="outline"
                                                                        size="sm"
                                                                        onClick={() =>
                                                                            handleSuggestionClick(
                                                                                suggestion
                                                                            )
                                                                        }
                                                                        className="text-xs h-8 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 transition-all duration-200"
                                                                    >
                                                                        {suggestion}
                                                                    </Button>
                                                                )
                                                            )}
                                                        </div>
                                                    )}

                                                <p className="text-xs text-muted-foreground">
                                                    {message.timestamp.toLocaleTimeString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))}

                                    {isTyping && (
                                        <div className="flex gap-3">
                                            <Avatar className="w-8 h-8">
                                                <AvatarFallback className="bg-green-100">
                                                    <Bot className="w-4 h-4 text-green-600" />
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1">
                                                <div className="bg-muted rounded-lg p-3 max-w-20">
                                                    <div className="flex space-x-1">
                                                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                                                        <div
                                                            className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"
                                                            style={{ animationDelay: '0.1s' }}
                                                        ></div>
                                                        <div
                                                            className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"
                                                            style={{ animationDelay: '0.2s' }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </ScrollArea>

                            <div className="p-6 pt-3 border-t">
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Ask me about tours, restaurants, activities, or anything travel-related..."
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                        className="flex-1"
                                    />
                                    <Button
                                        variant={isListening ? 'destructive' : 'outline'}
                                        size="icon"
                                        onClick={toggleVoiceInput}
                                        className="shrink-0"
                                    >
                                        {isListening ? (
                                            <MicOff className="h-4 w-4" />
                                        ) : (
                                            <Mic className="h-4 w-4" />
                                        )}
                                    </Button>
                                    <Button
                                        onClick={handleSendMessage}
                                        className="shrink-0 bg-blue-600 hover:bg-blue-700"
                                    >
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Featured Tour Guides */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Compass className="h-5 w-5 text-blue-600" />
                                Featured Tour Guides
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {tourGuides.map((guide) => (
                                <div
                                    key={guide.id}
                                    className="space-y-3 p-4 rounded-lg border hover:shadow-md transition-shadow"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="w-12 h-12">
                                                <AvatarImage src={guide.avatar} />
                                                <AvatarFallback>
                                                    {guide.name
                                                        .split(' ')
                                                        .map((n) => n[0])
                                                        .join('')}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <h4 className="font-medium">{guide.name}</h4>
                                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" />
                                                    {guide.location}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center gap-1">
                                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                                <span className="text-sm">{guide.rating}</span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                SAR {guide.pricePerHour}/hr
                                            </p>
                                        </div>
                                    </div>

                                    <p className="text-xs text-muted-foreground">
                                        {guide.description}
                                    </p>

                                    <div className="flex flex-wrap gap-1">
                                        {guide.specialties.slice(0, 2).map((specialty) => (
                                            <Badge
                                                key={specialty}
                                                variant="outline"
                                                className="text-xs py-0"
                                            >
                                                {specialty}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className={`w-2 h-2 rounded-full ${guide.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                                            />
                                            <span className="text-xs text-muted-foreground">
                                                {guide.isOnline ? 'Available now' : 'Offline'}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                • {guide.toursCompleted} tours
                                            </span>
                                        </div>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="text-xs"
                                            onClick={() => handleGuideContact(guide)}
                                        >
                                            <MessageCircle className="w-3 h-3 mr-1" />
                                            Contact
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={() =>
                                    handleSuggestionClick(
                                        'What are the best heritage sites in Saudi Arabia?'
                                    )
                                }
                            >
                                <Navigation className="mr-3 h-4 w-4" />
                                Heritage Sites
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={() =>
                                    handleSuggestionClick(
                                        'Traditional Saudi restaurants and local cuisine'
                                    )
                                }
                            >
                                <Utensils className="mr-3 h-4 w-4" />
                                Saudi Cuisine
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={() =>
                                    handleSuggestionClick('Desert safari and adventure activities')
                                }
                            >
                                <Calendar className="mr-3 h-4 w-4" />
                                Desert Adventures
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={() =>
                                    handleSuggestionClick('Best photography spots in Saudi Arabia')
                                }
                            >
                                <Camera className="mr-3 h-4 w-4" />
                                Photography Tours
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={() =>
                                    handleSuggestionClick(
                                        'Luxury hotels and traditional accommodations'
                                    )
                                }
                            >
                                <Hotel className="mr-3 h-4 w-4" />
                                Saudi Hotels
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full justify-start"
                                onClick={() =>
                                    handleSuggestionClick(
                                        'Traditional coffee culture and qahwa experiences'
                                    )
                                }
                            >
                                <Coffee className="mr-3 h-4 w-4" />
                                Coffee Culture
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
