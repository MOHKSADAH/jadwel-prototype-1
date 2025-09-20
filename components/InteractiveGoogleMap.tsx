import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MapPin, Star, Clock, Search, Filter, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';

interface Destination {
    id: number;
    name: string;
    region: string;
    rating: number;
    reviews: number;
    price: string;
    duration: string;
    image: string;
    coordinates: { x: number; y: number };
    category: string;
    highlights: string[];
    description: string;
}

interface InteractiveGoogleMapProps {
    onDestinationSelect?: (destination: Destination) => void;
}

const destinations: Destination[] = [
    {
        id: 1,
        name: 'Riyadh',
        region: 'Central Region',
        rating: 4.8,
        reviews: 2847,
        price: '$299',
        duration: '3 days',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
        coordinates: { x: 50, y: 45 },
        category: 'Urban Adventure',
        highlights: ['Kingdom Centre', 'Masmak Fortress', 'Edge of the World'],
        description:
            "Explore Saudi Arabia's vibrant capital city with its modern skyline and rich history.",
    },
    {
        id: 2,
        name: 'Jeddah',
        region: 'Western Region',
        rating: 4.7,
        reviews: 1924,
        price: '$279',
        duration: '4 days',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
        coordinates: { x: 25, y: 55 },
        category: 'Coastal Heritage',
        highlights: ['Al-Balad Historic District', 'Corniche', 'King Fahd Fountain'],
        description:
            'Discover the gateway to Mecca with its UNESCO World Heritage sites and Red Sea coastline.',
    },
];

export function InteractiveGoogleMap({ onDestinationSelect }: InteractiveGoogleMapProps) {
    const navigate = useNavigate();

    const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleDestinationClick = (destination: Destination) => {
        setSelectedDest(destination);
        if (onDestinationSelect) {
            onDestinationSelect(destination);
        }
    };

    return (
        <div className="relative w-full h-screen bg-gradient-to-br from-blue-50 to-slate-100">
            <div className="text-center p-8">
                <h2 className="text-2xl font-bold mb-4">Interactive Map</h2>
                <p>Map component restored - needs full implementation</p>
            </div>
        </div>
    );
}

export default InteractiveGoogleMap;
