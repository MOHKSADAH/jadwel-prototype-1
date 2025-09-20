import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import {
    MapPin,
    Star,
    Clock,
    Navigation,
    ZoomIn,
    ZoomOut,
    RotateCcw,
    Play,
    Pause,
    Volume2,
    VolumeX,
    Maximize,
    Eye,
    Camera,
    Video,
    Info,
    ExternalLink,
    ThumbsUp,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ActivityLocation {
    lat: number;
    lng: number;
    name: string;
    address: string;
}

interface Activity {
    time: string;
    activity: string;
    description: string;
    icon: any;
    duration: string;
    type: string;
    price: number;
    location: ActivityLocation;
}

interface MediaContent {
    type: 'image' | 'video';
    url: string;
    thumbnail?: string;
    title: string;
    duration?: string;
    description?: string;
}

interface TripDetailsMapProps {
    activities: Activity[];
    hoveredActivity: number | null;
    onActivitySelect: (index: number | null) => void;
}

export function TripDetailsMap({
    activities,
    hoveredActivity,
    onActivitySelect,
}: TripDetailsMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const [selectedActivity, setSelectedActivity] = useState<number | null>(null);
    const [pinnedActivity, setPinnedActivity] = useState<number | null>(null);
    const [mapZoom, setMapZoom] = useState(11);
    const [mapCenter, setMapCenter] = useState({ lat: 26.6668, lng: 37.9142 }); // AlUla center
    const [mediaView, setMediaView] = useState<'images' | 'videos'>('images');
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const [isVideoMuted, setIsVideoMuted] = useState(false);
    const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
    const [localHoveredActivity, setLocalHoveredActivity] = useState<number | null>(null);

    // Activity media content (images and videos)
    const getActivityMedia = (type: string, activity: string): MediaContent[] => {
        const mediaMap = {
            arrival: [
                {
                    type: 'image' as const,
                    url: 'https://images.unsplash.com/photo-1667125094717-47e0ff6d0608?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJlc29ydCUyMHNhdWRpJTIwYXJhYmlhfGVufDF8fHx8MTc1NzI0Nzg1M3ww&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Luxury Resort Welcome',
                },
                {
                    type: 'video' as const,
                    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
                    thumbnail:
                        'https://images.unsplash.com/photo-1667125094717-47e0ff6d0608?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJlc29ydCUyMHNhdWRpJTIwYXJhYmlhfGVufDF8fHx8MTc1NzI0Nzg1M3ww&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Hotel Tour & Amenities',
                    duration: '2:30',
                    description: 'Virtual tour of your luxury accommodation',
                },
            ],
            departure: [
                {
                    type: 'image' as const,
                    url: 'https://images.unsplash.com/photo-1737216163076-0fc4f6f15aab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB0cmFuc3BvcnRhdGlvbiUyMGRlcGFydHVyZSUyMHRyYXZlbHxlbnwxfHx8fDE3NTcyNDc4OTh8MA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Airport Transfer',
                },
            ],
            meal: [
                {
                    type: 'image' as const,
                    url: 'https://images.unsplash.com/photo-1586049253654-4758dbe87d8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHNhdWRpJTIwYXJhYmlhbiUyMGZvb2QlMjBsdW5jaHxlbnwxfHx8fDE3NTcyNDc4NjF8MA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Traditional Saudi Cuisine',
                },
                {
                    type: 'video' as const,
                    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
                    thumbnail:
                        'https://images.unsplash.com/photo-1586049253654-4758dbe87d8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHNhdWRpJTIwYXJhYmlhbiUyMGZvb2QlMjBsdW5jaHxlbnwxfHx8fDE3NTcyNDc4NjF8MA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Cooking Experience',
                    duration: '3:45',
                    description: 'Learn traditional cooking techniques',
                },
            ],
            exploration: activity.toLowerCase().includes('old town')
                ? [
                      {
                          type: 'image' as const,
                          url: 'https://images.unsplash.com/photo-1707483463889-a397a5efe383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVsYSUyMG9sZCUyMHRvd24lMjB0cmFkaXRpb25hbCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTcyNDc4NTh8MA&ixlib=rb-4.1.0&q=80&w=400',
                          title: 'AlUla Old Town',
                      },
                      {
                          type: 'video' as const,
                          url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                          thumbnail:
                              'https://images.unsplash.com/photo-1707483463889-a397a5efe383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVsYSUyMG9sZCUyMHRvd24lMjB0cmFkaXRpb25hbCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTcyNDc4NTh8MA&ixlib=rb-4.1.0&q=80&w=400',
                          title: 'Walking Tour',
                          duration: '5:20',
                          description: 'Guided exploration of ancient streets',
                      },
                  ]
                : [
                      {
                          type: 'image' as const,
                          url: 'https://images.unsplash.com/photo-1646874051710-a4cd8a723dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJpdGFnZSUyMGFyY2hhZW9sb2dpY2FsJTIwc2l0ZSUyMGFuY2llbnR8ZW58MXx8fHwxNzU3MjQ3ODY5fDA&ixlib=rb-4.1.0&q=80&w=400',
                          title: 'Heritage Archaeological Site',
                      },
                      {
                          type: 'video' as const,
                          url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                          thumbnail:
                              'https://images.unsplash.com/photo-1646874051710-a4cd8a723dae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJpdGFnZSUyMGFyY2hhZW9sb2dpY2FsJTIwc2l0ZSUyMGFuY2llbnR8ZW58MXx8fHwxNzU3MjQ3ODY5fDA&ixlib=rb-4.1.0&q=80&w=400',
                          title: 'Archaeological Discovery',
                          duration: '4:15',
                          description: 'Explore ancient Nabataean civilization',
                      },
                  ],
            cultural: [
                {
                    type: 'image' as const,
                    url: 'https://images.unsplash.com/photo-1738322212738-40d684b36beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMHdvcmtzaG9wJTIwdHJhZGl0aW9uYWwlMjBjcmFmdHN8ZW58MXx8fHwxNzU3MjQ3ODkwfDA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Traditional Crafts Workshop',
                },
                {
                    type: 'video' as const,
                    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
                    thumbnail:
                        'https://images.unsplash.com/photo-1738322212738-40d684b36beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMHdvcmtzaG9wJTIwdHJhZGl0aW9uYWwlMjBjcmFmdHN8ZW58MXx8fHwxNzU3MjQ3ODkwfDA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Artisan Techniques',
                    duration: '6:30',
                    description: 'Master traditional Saudi crafts',
                },
            ],
            sightseeing: [
                {
                    type: 'image' as const,
                    url: 'https://images.unsplash.com/photo-1650965293194-bea742c33f4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBzdW5zZXQlMjBsYW5kc2NhcGUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NTcyNDc4NjV8MA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Desert Sunset Photography',
                },
                {
                    type: 'video' as const,
                    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
                    thumbnail:
                        'https://images.unsplash.com/photo-1650965293194-bea742c33f4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBzdW5zZXQlMjBsYW5kc2NhcGUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NTcyNDc4NjV8MA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Elephant Rock Timelapse',
                    duration: '2:45',
                    description: 'Stunning sunset over iconic formation',
                },
            ],
            evening: [
                {
                    type: 'image' as const,
                    url: 'https://images.unsplash.com/photo-1662879078840-9071ae5707a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBjYW1waW5nJTIwc3RhcnMlMjBuaWdodCUyMHNreXxlbnwxfHx8fDE3NTcyNDc4OTN8MA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Desert Stargazing Experience',
                },
                {
                    type: 'video' as const,
                    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
                    thumbnail:
                        'https://images.unsplash.com/photo-1662879078840-9071ae5707a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBjYW1waW5nJTIwc3RhcnMlMjBuaWdodCUyMHNreXxlbnwxfHx8fDE3NTcyNDc4OTN8MA&ixlib=rb-4.1.0&q=80&w=400',
                    title: 'Night Sky Wonder',
                    duration: '8:10',
                    description: 'Bedouin camp under the stars',
                },
            ],
        };

        return mediaMap[type] || mediaMap.exploration;
    };

    const getActivityTypeColor = (type: string) => {
        const colors = {
            arrival: 'bg-blue-500',
            departure: 'bg-gray-500',
            meal: 'bg-orange-500',
            exploration: 'bg-green-500',
            cultural: 'bg-purple-500',
            sightseeing: 'bg-yellow-500',
            evening: 'bg-indigo-500',
        };
        return colors[type] || 'bg-gray-500';
    };

    // Simulate map zoom and pan
    const handleZoomIn = () => setMapZoom(Math.min(mapZoom + 1, 18));
    const handleZoomOut = () => setMapZoom(Math.max(mapZoom - 1, 8));
    const handleReset = () => {
        setMapZoom(11);
        setMapCenter({ lat: 26.6668, lng: 37.9142 });
        setSelectedActivity(null);
    };

    // Enhanced activity selection with pinning
    const handleActivityClick = (index: number) => {
        const activity = activities[index];
        setSelectedActivity(index);
        setPinnedActivity(index); // Pin the activity so it stays selected
        setMapCenter({ lat: activity.location.lat, lng: activity.location.lng });
        setMapZoom(14);
        setCurrentMediaIndex(0);
        onActivitySelect(index);
    };

    // Debounced hover handling
    const handleActivityHover = (index: number | null) => {
        // Clear any existing timeout
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }

        // If we have a pinned activity, don't change on hover
        if (pinnedActivity !== null && index !== pinnedActivity) {
            return;
        }

        // Set hover with debounce
        hoverTimeoutRef.current = setTimeout(() => {
            setLocalHoveredActivity(index);
            onActivitySelect(index);
            if (index !== null) {
                const activity = activities[index];
                setMapCenter({ lat: activity.location.lat, lng: activity.location.lng });
            }
        }, 100); // 100ms debounce
    };

    // Clear pinned activity
    const handleClearPin = () => {
        setPinnedActivity(null);
        setSelectedActivity(null);
        onActivitySelect(null);
    };

    const handleVideoToggle = () => {
        if (videoRef.current) {
            if (isVideoPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsVideoPlaying(!isVideoPlaying);
        }
    };

    const handleVideoMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isVideoMuted;
            setIsVideoMuted(!isVideoMuted);
        }
    };

    const handleMediaNavigation = (direction: 'prev' | 'next', media: MediaContent[]) => {
        if (direction === 'prev') {
            setCurrentMediaIndex((prev) => (prev > 0 ? prev - 1 : media.length - 1));
        } else {
            setCurrentMediaIndex((prev) => (prev < media.length - 1 ? prev + 1 : 0));
        }
    };

    // Effect to handle external hover state
    useEffect(() => {
        if (hoveredActivity !== null && pinnedActivity === null) {
            const activity = activities[hoveredActivity];
            if (activity) {
                setMapCenter({ lat: activity.location.lat, lng: activity.location.lng });
                setSelectedActivity(hoveredActivity);
            }
        }
    }, [hoveredActivity, activities, pinnedActivity]);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, []);

    // Determine which activity to show (priority: pinned > selected > hovered)
    const activeActivity =
        pinnedActivity !== null
            ? activities[pinnedActivity]
            : selectedActivity !== null
              ? activities[selectedActivity]
              : hoveredActivity !== null
                ? activities[hoveredActivity]
                : null;

    const activeMedia = activeActivity
        ? getActivityMedia(activeActivity.type, activeActivity.activity)
        : [];
    const currentMedia = activeMedia[currentMediaIndex];

    // Current active index for UI states
    const activeIndex =
        pinnedActivity !== null
            ? pinnedActivity
            : selectedActivity !== null
              ? selectedActivity
              : hoveredActivity;

    return (
        <Card className="bg-gradient-to-br from-card via-card/95 to-muted/10 backdrop-blur-md border-border shadow-xl overflow-hidden">
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
                            <MapPin className="h-4 w-4 text-white" />
                        </div>
                        <span className="bg-gradient-to-r from-foreground to-blue-600 bg-clip-text text-transparent font-semibold">
                            Activity Locations
                        </span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleZoomIn}
                            className="h-8 w-8 p-0 hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                            disabled={mapZoom >= 18}
                        >
                            <ZoomIn className="h-3 w-3" />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleZoomOut}
                            className="h-8 w-8 p-0 hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                            disabled={mapZoom <= 8}
                        >
                            <ZoomOut className="h-3 w-3" />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleReset}
                            className="h-8 w-8 p-0 hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                        >
                            <RotateCcw className="h-3 w-3" />
                        </Button>
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Status and Instructions */}
                {(pinnedActivity !== null || activeActivity) && (
                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-muted/40 to-muted/20 rounded-lg border border-border/50">
                        <div className="flex items-center space-x-2 text-sm">
                            {pinnedActivity !== null ? (
                                <>
                                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                                    <span className="font-medium text-foreground">
                                        Activity {pinnedActivity + 1} pinned -
                                        <span className="text-muted-foreground ml-1">
                                            viewing media content
                                        </span>
                                    </span>
                                </>
                            ) : (
                                <>
                                    <Eye className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">
                                        Hover to preview • Click to pin & view media
                                    </span>
                                </>
                            )}
                        </div>
                        {pinnedActivity !== null && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleClearPin}
                                className="h-7 text-xs hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                            >
                                Unpin
                            </Button>
                        )}
                    </div>
                )}

                {/* Enhanced Map Container - Now larger */}
                <div
                    ref={mapRef}
                    className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20 rounded-xl overflow-hidden border border-border/50 shadow-inner"
                >
                    {/* Simulated Satellite Map Background */}
                    <div className="absolute inset-0 opacity-30">
                        <div className="w-full h-full bg-gradient-to-br from-green-100 via-yellow-50 to-orange-100 dark:from-green-900/20 dark:via-yellow-900/20 dark:to-orange-900/20"></div>
                        {/* Enhanced map grid overlay */}
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage: `
                linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), 
                linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px),
                radial-gradient(circle at 25% 25%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 75% 75%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)
              `,
                                backgroundSize: '20px 20px, 20px 20px, 200px 200px, 200px 200px',
                            }}
                        ></div>
                    </div>

                    {/* AlUla Geographic Features */}
                    <div className="absolute inset-0 opacity-20">
                        {/* Mountain ranges */}
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-amber-200 dark:from-amber-900/40 to-transparent"></div>
                        <div className="absolute top-1/4 left-1/4 w-12 h-8 bg-gradient-to-br from-stone-300 dark:from-stone-700/40 to-amber-100 dark:to-amber-900/20 rounded-full transform rotate-12"></div>
                        <div className="absolute top-1/3 right-1/3 w-8 h-6 bg-gradient-to-br from-stone-300 dark:from-stone-700/40 to-amber-100 dark:to-amber-900/20 rounded-full transform -rotate-6"></div>
                    </div>

                    {/* Enhanced Activity Markers */}
                    {activities.map((activity, index) => {
                        const isActive = activeIndex === index;
                        const isPinned = pinnedActivity === index;
                        const markerSize = isActive ? 'w-10 h-10' : 'w-7 h-7';

                        // Better positioning algorithm for realistic scatter
                        const positions = [
                            { left: '25%', top: '30%' }, // Old Town area
                            { left: '65%', top: '20%' }, // Hegra
                            { left: '45%', top: '45%' }, // Central area
                            { left: '75%', top: '65%' }, // Elephant Rock
                            { left: '35%', top: '70%' }, // Desert camp
                            { left: '55%', top: '25%' }, // Heritage sites
                            { left: '20%', top: '60%' }, // Airport
                            { left: '80%', top: '40%' }, // Additional sites
                        ];

                        const markerPosition = positions[index] || {
                            left: `${25 + index * 10}%`,
                            top: `${35 + index * 8}%`,
                        };
                        const activityMedia = getActivityMedia(activity.type, activity.activity);
                        const hasVideo = activityMedia.some((m) => m.type === 'video');

                        return (
                            <div
                                key={index}
                                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 hover:scale-125 ${
                                    isActive ? 'z-20 scale-125' : 'z-10'
                                }`}
                                style={markerPosition}
                                onClick={() => handleActivityClick(index)}
                                onMouseEnter={() => handleActivityHover(index)}
                                onMouseLeave={() => handleActivityHover(null)}
                            >
                                {/* Enhanced Marker with Shadow */}
                                <div
                                    className={`${markerSize} ${getActivityTypeColor(activity.type)} rounded-full border-3 border-white shadow-xl flex items-center justify-center transition-all duration-200 relative overflow-hidden ${
                                        isPinned ? 'ring-4 ring-primary/40' : ''
                                    }`}
                                >
                                    <span className="text-white text-sm font-bold z-10">
                                        {index + 1}
                                    </span>

                                    {/* Pin indicator */}
                                    {isPinned && (
                                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-white flex items-center justify-center">
                                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                        </div>
                                    )}

                                    {/* Video indicator overlay */}
                                    {hasVideo && (
                                        <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border border-white flex items-center justify-center">
                                            <Play className="h-1.5 w-1.5 text-white fill-white" />
                                        </div>
                                    )}

                                    {/* Gradient overlay for depth */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-full"></div>
                                </div>

                                {/* Active marker effects */}
                                {isActive && (
                                    <>
                                        <div className="absolute -top-3 -left-3 w-16 h-16 border-2 border-primary/60 rounded-full animate-ping opacity-40"></div>
                                        <div className="absolute -top-1 -left-1 w-12 h-12 border-1 border-primary/40 rounded-full animate-pulse opacity-60"></div>
                                    </>
                                )}

                                {/* Hover tooltip */}
                                <div
                                    className={`absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap transition-all duration-200 ${
                                        isActive
                                            ? 'opacity-100 translate-y-0'
                                            : 'opacity-0 translate-y-2 pointer-events-none'
                                    }`}
                                >
                                    {activity.activity}
                                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-black/80"></div>
                                </div>
                            </div>
                        );
                    })}

                    {/* Enhanced Status Indicators */}
                    <div className="absolute top-2 right-2 flex flex-col space-y-1">
                        <div className="bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs text-muted-foreground border border-border/50 shadow-sm">
                            Zoom: {mapZoom}x
                        </div>
                        {activeIndex !== null && (
                            <div
                                className={`backdrop-blur-sm px-2 py-1 rounded text-xs border border-border/50 shadow-sm ${
                                    pinnedActivity !== null
                                        ? 'bg-primary/90 text-primary-foreground'
                                        : 'bg-muted/90 text-muted-foreground'
                                }`}
                            >
                                Activity {activeIndex + 1}{' '}
                                {pinnedActivity !== null ? '(Pinned)' : '(Hover)'}
                            </div>
                        )}
                    </div>

                    {/* Map Legend */}
                    <div className="absolute bottom-2 left-2 bg-background/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-border/50 shadow-sm">
                        <div className="text-xs text-muted-foreground mb-1">Legend</div>
                        <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                <span className="text-xs text-muted-foreground">Transport</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <span className="text-xs text-muted-foreground">Sites</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                <Video className="h-2 w-2 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">Video</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Activity Details Panel with Media */}
                {activeActivity && (
                    <div className="animate-in slide-in-from-bottom-2 duration-300">
                        <Card className="bg-gradient-to-r from-muted/30 to-muted/10 border-border/50 overflow-hidden">
                            <CardContent className="p-0">
                                {/* Media Section */}
                                <div className="relative">
                                    {currentMedia && (
                                        <div className="relative">
                                            {/* Media Display */}
                                            <div className="relative w-full h-48 bg-black/10 rounded-t-lg overflow-hidden">
                                                {currentMedia.type === 'video' ? (
                                                    <div className="relative w-full h-full">
                                                        <video
                                                            ref={videoRef}
                                                            src={currentMedia.url}
                                                            poster={currentMedia.thumbnail}
                                                            className="w-full h-full object-cover"
                                                            onPlay={() => setIsVideoPlaying(true)}
                                                            onPause={() => setIsVideoPlaying(false)}
                                                            onLoadStart={() =>
                                                                setIsVideoPlaying(false)
                                                            }
                                                            onError={() => setIsVideoPlaying(false)}
                                                            muted={isVideoMuted}
                                                            loop
                                                            preload="metadata"
                                                            playsInline
                                                        />

                                                        {/* Video Controls Overlay */}
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 flex items-center justify-center">
                                                            <div className="flex items-center space-x-4">
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="bg-black/40 hover:bg-black/60 text-white border-white/20"
                                                                    onClick={handleVideoToggle}
                                                                >
                                                                    {isVideoPlaying ? (
                                                                        <Pause className="h-4 w-4" />
                                                                    ) : (
                                                                        <Play className="h-4 w-4" />
                                                                    )}
                                                                </Button>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="bg-black/40 hover:bg-black/60 text-white border-white/20"
                                                                    onClick={handleVideoMute}
                                                                >
                                                                    {isVideoMuted ? (
                                                                        <VolumeX className="h-4 w-4" />
                                                                    ) : (
                                                                        <Volume2 className="h-4 w-4" />
                                                                    )}
                                                                </Button>
                                                            </div>
                                                        </div>

                                                        {/* Video Info Badge */}
                                                        <div className="absolute top-2 left-2">
                                                            <Badge className="bg-black/60 text-white border-white/20 text-xs">
                                                                <Video className="h-3 w-3 mr-1" />
                                                                {currentMedia.duration}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="relative w-full h-full">
                                                        <ImageWithFallback
                                                            src={currentMedia.url}
                                                            alt={currentMedia.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <div className="absolute top-2 left-2">
                                                            <Badge className="bg-black/60 text-white border-white/20 text-xs">
                                                                <Camera className="h-3 w-3 mr-1" />
                                                                Photo
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Media Navigation */}
                                                {activeMedia.length > 1 && (
                                                    <>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white border-white/20 h-8 w-8 p-0"
                                                            onClick={() =>
                                                                handleMediaNavigation(
                                                                    'prev',
                                                                    activeMedia
                                                                )
                                                            }
                                                        >
                                                            <ChevronLeft className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white border-white/20 h-8 w-8 p-0"
                                                            onClick={() =>
                                                                handleMediaNavigation(
                                                                    'next',
                                                                    activeMedia
                                                                )
                                                            }
                                                        >
                                                            <ChevronRight className="h-4 w-4" />
                                                        </Button>
                                                    </>
                                                )}

                                                {/* Media Counter */}
                                                <div className="absolute bottom-2 right-2">
                                                    <Badge className="bg-black/60 text-white border-white/20 text-xs">
                                                        {currentMediaIndex + 1} /{' '}
                                                        {activeMedia.length}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Activity Info */}
                                    <div className="p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="font-semibold text-foreground">
                                                {activeActivity.activity}
                                            </h3>
                                            <Badge className="bg-primary text-primary-foreground">
                                                SAR {activeActivity.price}
                                            </Badge>
                                        </div>

                                        <p className="text-sm text-muted-foreground mb-3">
                                            {activeActivity.description}
                                        </p>

                                        {currentMedia && currentMedia.description && (
                                            <p className="text-xs text-muted-foreground mb-3 italic border-l-2 border-primary/30 pl-2">
                                                {currentMedia.description}
                                            </p>
                                        )}

                                        {/* Activity Details */}
                                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                                            <div className="flex items-center space-x-3">
                                                <div className="flex items-center space-x-1">
                                                    <Clock className="h-3 w-3" />
                                                    <span>{activeActivity.duration}</span>
                                                </div>
                                                <div className="flex items-center space-x-1">
                                                    <MapPin className="h-3 w-3" />
                                                    <span className="truncate max-w-32">
                                                        {activeActivity.location.name}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                                <span>4.8</span>
                                            </div>
                                        </div>

                                        {/* Media Type Tabs */}
                                        <Tabs
                                            value={mediaView}
                                            onValueChange={(value) =>
                                                setMediaView(value as 'images' | 'videos')
                                            }
                                            className="w-full"
                                        >
                                            <TabsList className="grid w-full grid-cols-2 mb-2">
                                                <TabsTrigger value="images" className="text-xs">
                                                    <Camera className="h-3 w-3 mr-1" />
                                                    Photos (
                                                    {
                                                        activeMedia.filter(
                                                            (m) => m.type === 'image'
                                                        ).length
                                                    }
                                                    )
                                                </TabsTrigger>
                                                <TabsTrigger value="videos" className="text-xs">
                                                    <Video className="h-3 w-3 mr-1" />
                                                    Videos (
                                                    {
                                                        activeMedia.filter(
                                                            (m) => m.type === 'video'
                                                        ).length
                                                    }
                                                    )
                                                </TabsTrigger>
                                            </TabsList>
                                        </Tabs>

                                        {/* Quick Actions */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 px-2 text-xs"
                                                >
                                                    <Eye className="h-3 w-3 mr-1" />
                                                    Preview
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 px-2 text-xs"
                                                >
                                                    <ExternalLink className="h-3 w-3 mr-1" />
                                                    Details
                                                </Button>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-7 px-2 text-xs"
                                            >
                                                <ThumbsUp className="h-3 w-3 mr-1" />
                                                Like
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Enhanced Activity List */}
                <div className="space-y-3 max-h-72 overflow-y-auto custom-scrollbar">
                    {activities.map((activity, index) => {
                        const activityMedia = getActivityMedia(activity.type, activity.activity);
                        const imageCount = activityMedia.filter((m) => m.type === 'image').length;
                        const videoCount = activityMedia.filter((m) => m.type === 'video').length;
                        const isCurrentActive = activeIndex === index;
                        const isPinned = pinnedActivity === index;

                        return (
                            <div
                                key={index}
                                role="button"
                                tabIndex={0}
                                aria-label={`${activity.activity} - SAR ${activity.price} - ${imageCount} photos, ${videoCount} videos`}
                                className={`group relative flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-all duration-300 border-2 activity-item-hover activity-item-focus smooth-hover ${
                                    isCurrentActive
                                        ? isPinned
                                            ? 'bg-primary/10 border-primary/40 shadow-lg ring-2 ring-primary/20'
                                            : 'bg-muted/40 border-primary/30 shadow-md'
                                        : 'border-transparent hover:border-border/40 hover:bg-muted/20 hover:shadow-sm focus:border-primary/30 focus:bg-primary/5'
                                }`}
                                onClick={() => handleActivityClick(index)}
                                onMouseEnter={() => handleActivityHover(index)}
                                onMouseLeave={() => handleActivityHover(null)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        handleActivityClick(index);
                                    }
                                }}
                            >
                                {/* Enhanced Activity Marker with Pin Indicator */}
                                <div className="relative flex-shrink-0">
                                    <div
                                        className={`w-10 h-10 ${getActivityTypeColor(activity.type)} rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg transition-all duration-200 group-hover:scale-110`}
                                    >
                                        {index + 1}
                                    </div>
                                    {/* Pin Indicator */}
                                    {isPinned && (
                                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-background flex items-center justify-center">
                                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                        </div>
                                    )}
                                    {/* Video indicator */}
                                    {videoCount > 0 && (
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-background flex items-center justify-center">
                                            <Play className="h-2 w-2 text-white fill-white" />
                                        </div>
                                    )}
                                </div>

                                {/* Enhanced Activity Content */}
                                <div className="flex-1 min-w-0 space-y-2">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-200 leading-tight">
                                                {activity.activity}
                                            </h4>
                                            <p className="text-xs text-muted-foreground mt-0.5 truncate">
                                                {activity.location.name}
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-2 ml-3 flex-shrink-0">
                                            <Badge
                                                variant="secondary"
                                                className="text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 transition-colors duration-200"
                                            >
                                                SAR {activity.price}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground font-medium">
                                                {activity.time}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        {/* Media Preview Indicators */}
                                        <div className="flex items-center space-x-3">
                                            {imageCount > 0 && (
                                                <div className="flex items-center space-x-1 text-xs text-muted-foreground bg-muted/70 hover:bg-muted px-2 py-1 rounded-lg transition-colors duration-200">
                                                    <Camera className="h-3 w-3" />
                                                    <span className="font-medium">
                                                        {imageCount} photos
                                                    </span>
                                                </div>
                                            )}
                                            {videoCount > 0 && (
                                                <div className="flex items-center space-x-1 text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-950/50 px-2 py-1 rounded-lg transition-colors duration-200">
                                                    <Video className="h-3 w-3" />
                                                    <span className="font-medium">
                                                        {videoCount} videos
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Rating and Actions */}
                                        <div className="flex items-center space-x-2">
                                            <div className="flex items-center space-x-1 text-xs">
                                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                                <span className="text-muted-foreground font-medium">
                                                    4.8
                                                </span>
                                            </div>
                                            {isPinned && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all duration-200"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleClearPin();
                                                    }}
                                                >
                                                    ✕
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Click Hint */}
                                <div className="absolute inset-0 pointer-events-none">
                                    <div
                                        className={`absolute top-2 left-2 text-xs font-medium px-2 py-1 rounded-md transition-all duration-200 ${
                                            isPinned
                                                ? 'bg-primary/20 text-primary opacity-100'
                                                : 'bg-muted/80 text-muted-foreground opacity-0 group-hover:opacity-100'
                                        }`}
                                    >
                                        {isPinned ? 'Pinned' : 'Click to pin'}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
