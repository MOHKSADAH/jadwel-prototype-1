import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Globe, Map, Satellite, Navigation, ExternalLink, Code, Zap, Shield } from 'lucide-react';
import { InteractiveGoogleMap } from './InteractiveGoogleMap';

import { RealisticInteractiveMap } from './RealisticInteractiveMap';

interface MapSelectorProps {
    onDestinationSelect?: (destination: any) => void;
}

type MapType = 'interactive' | 'embed' | 'custom';

export function MapSelector({ onDestinationSelect }: MapSelectorProps) {
    const [selectedMapType, setSelectedMapType] = useState<MapType>('interactive');

    const mapOptions = [
        {
            type: 'interactive' as MapType,
            title: 'Google Maps JavaScript API',
            description: 'Full interactive map with custom markers and info windows',
            icon: Navigation,
            features: ['Custom markers', 'Info windows', 'Zoom controls', 'Real-time interaction'],
            pros: ['Fully interactive', 'Custom styling', 'Advanced features'],
            cons: ['Requires API key', 'More complex setup'],
            badge: 'Advanced',
        },
        {
            type: 'embed' as MapType,
            title: 'Google Maps Embed',
            description: 'Simple iframe embed with basic functionality',
            icon: Globe,
            features: [
                'Easy setup',
                'No JavaScript required',
                'Multiple modes',
                'Direct Google Maps access',
            ],
            pros: ['Simple implementation', 'Reliable', 'No coding required'],
            cons: ['Limited customization', 'Less interactive'],
            badge: 'Simple',
        },
        {
            type: 'custom' as MapType,
            title: 'Custom Interactive Map',
            description: 'Custom-built map with destination markers and animations',
            icon: Map,
            features: ['Custom design', 'Animations', 'No API key needed', 'Fully customizable'],
            pros: ['No dependencies', 'Full control', 'Custom styling'],
            cons: ['Not real map data', 'Limited functionality'],
            badge: 'Creative',
        },
    ];

    const currentOption = mapOptions.find((option) => option.type === selectedMapType);

    const renderSelectedMap = () => {
        switch (selectedMapType) {
            case 'interactive':
                return <InteractiveGoogleMap onDestinationSelect={onDestinationSelect} />;
            case 'embed':
                return <InteractiveGoogleMap onDestinationSelect={onDestinationSelect} />;
            case 'custom':
                return <RealisticInteractiveMap onDestinationSelect={onDestinationSelect} />;
            default:
                return <InteractiveGoogleMap onDestinationSelect={onDestinationSelect} />;
        }
    };

    return (
        <div className="space-y-6">
            {/* Map Type Selector */}
            <Card className="border-border bg-background">
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <Map className="h-5 w-5 text-blue-600" />
                        <span>Choose Your Map Experience</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        {mapOptions.map((option) => {
                            const IconComponent = option.icon;
                            const isSelected = selectedMapType === option.type;

                            return (
                                <div
                                    key={option.type}
                                    className={`relative p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                                        isSelected
                                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md'
                                            : 'border-border hover:border-blue-300 hover:shadow-sm'
                                    }`}
                                    onClick={() => setSelectedMapType(option.type)}
                                >
                                    <div className="flex items-start space-x-3">
                                        <div
                                            className={`p-2 rounded-lg ${
                                                isSelected
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                                            }`}
                                        >
                                            <IconComponent className="h-5 w-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <h3 className="font-medium text-foreground text-sm">
                                                    {option.title}
                                                </h3>
                                                <Badge
                                                    variant={isSelected ? 'default' : 'secondary'}
                                                    className={
                                                        isSelected ? 'bg-blue-600 text-white' : ''
                                                    }
                                                >
                                                    {option.badge}
                                                </Badge>
                                            </div>
                                            <p className="text-xs text-muted-foreground mb-3">
                                                {option.description}
                                            </p>

                                            {/* Features */}
                                            <div className="space-y-2">
                                                <h4 className="text-xs font-medium text-foreground">
                                                    Features:
                                                </h4>
                                                <ul className="text-xs text-muted-foreground space-y-1">
                                                    {option.features.map((feature, index) => (
                                                        <li
                                                            key={index}
                                                            className="flex items-center space-x-1"
                                                        >
                                                            <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                                                            <span>{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Pros & Cons */}
                                            <div className="mt-3 grid grid-cols-1 gap-2">
                                                <div>
                                                    <h5 className="text-xs font-medium text-green-700 dark:text-green-400 mb-1">
                                                        Pros:
                                                    </h5>
                                                    <ul className="text-xs text-green-600 dark:text-green-400 space-y-1">
                                                        {option.pros.map((pro, index) => (
                                                            <li
                                                                key={index}
                                                                className="flex items-center space-x-1"
                                                            >
                                                                <Shield className="w-2 h-2" />
                                                                <span>{pro}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div>
                                                    <h5 className="text-xs font-medium text-orange-700 dark:text-orange-400 mb-1">
                                                        Considerations:
                                                    </h5>
                                                    <ul className="text-xs text-orange-600 dark:text-orange-400 space-y-1">
                                                        {option.cons.map((con, index) => (
                                                            <li
                                                                key={index}
                                                                className="flex items-center space-x-1"
                                                            >
                                                                <Code className="w-2 h-2" />
                                                                <span>{con}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {isSelected && (
                                        <div className="absolute top-2 right-2">
                                            <div className="w-3 h-3 bg-blue-600 rounded-full flex items-center justify-center">
                                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Current Selection Info */}
                    {currentOption && (
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-2">
                                <Zap className="h-4 w-4 text-blue-600" />
                                <span className="font-medium text-blue-900 dark:text-blue-100">
                                    Now using: {currentOption.title}
                                </span>
                            </div>
                            <p className="text-sm text-blue-800 dark:text-blue-200">
                                {currentOption.description}
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Selected Map Component */}
            <div className="relative">
                {renderSelectedMap()}

                {/* Map Type Indicator */}
                <div className="absolute top-4 left-4 z-40">
                    <Badge className="bg-white/90 backdrop-blur-sm text-foreground border-border">
                        {currentOption?.title}
                    </Badge>
                </div>
            </div>
        </div>
    );
}
