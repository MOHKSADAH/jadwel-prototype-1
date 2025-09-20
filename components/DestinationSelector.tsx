import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MapPin, Search, ChevronDown } from 'lucide-react';

const destinations = [
    // Central Region
    { country: 'Saudi Arabia', city: 'Riyadh', region: 'Central Region', popular: true },
    { country: 'Saudi Arabia', city: 'Al Kharj', region: 'Central Region' },
    { country: 'Saudi Arabia', city: 'Al Majmaah', region: 'Central Region' },
    { country: 'Saudi Arabia', city: 'Al Zulfi', region: 'Central Region' },
    { country: 'Saudi Arabia', city: 'Shaqra', region: 'Central Region' },

    // Western Region
    { country: 'Saudi Arabia', city: 'Jeddah', region: 'Western Region', popular: true },
    { country: 'Saudi Arabia', city: 'Mecca', region: 'Western Region', popular: true },
    { country: 'Saudi Arabia', city: 'Medina', region: 'Western Region', popular: true },
    { country: 'Saudi Arabia', city: 'Taif', region: 'Western Region', popular: true },
    { country: 'Saudi Arabia', city: 'Yanbu', region: 'Western Region' },
    { country: 'Saudi Arabia', city: 'Rabigh', region: 'Western Region' },
    { country: 'Saudi Arabia', city: 'Al Lith', region: 'Western Region' },

    // Eastern Region
    { country: 'Saudi Arabia', city: 'Dammam', region: 'Eastern Region', popular: true },
    { country: 'Saudi Arabia', city: 'Al Khobar', region: 'Eastern Region', popular: true },
    { country: 'Saudi Arabia', city: 'Dhahran', region: 'Eastern Region' },
    { country: 'Saudi Arabia', city: 'Jubail', region: 'Eastern Region' },
    { country: 'Saudi Arabia', city: 'Al Ahsa', region: 'Eastern Region' },
    { country: 'Saudi Arabia', city: 'Qatif', region: 'Eastern Region' },
    { country: 'Saudi Arabia', city: 'Hafr Al Batin', region: 'Eastern Region' },

    // Northern Region
    { country: 'Saudi Arabia', city: 'Tabuk', region: 'Northern Region', popular: true },
    { country: 'Saudi Arabia', city: 'Hail', region: 'Northern Region' },
    { country: 'Saudi Arabia', city: 'Al Jouf', region: 'Northern Region' },
    { country: 'Saudi Arabia', city: 'Arar', region: 'Northern Region' },
    { country: 'Saudi Arabia', city: 'Sakaka', region: 'Northern Region' },
    { country: 'Saudi Arabia', city: 'Turaif', region: 'Northern Region' },

    // Southern Region
    { country: 'Saudi Arabia', city: 'Abha', region: 'Southern Region', popular: true },
    { country: 'Saudi Arabia', city: 'Jazan', region: 'Southern Region' },
    { country: 'Saudi Arabia', city: 'Najran', region: 'Southern Region' },
    { country: 'Saudi Arabia', city: 'Khamis Mushait', region: 'Southern Region' },
    { country: 'Saudi Arabia', city: 'Bisha', region: 'Southern Region' },
    { country: 'Saudi Arabia', city: 'Samtah', region: 'Southern Region' },

    // Special Destinations
    { country: 'Saudi Arabia', city: 'AlUla', region: 'Northern Region', popular: true },
    { country: 'Saudi Arabia', city: 'Diriyah', region: 'Central Region', popular: true },
    { country: 'Saudi Arabia', city: 'NEOM', region: 'Northern Region', popular: true },
    { country: 'Saudi Arabia', city: 'Red Sea Coast', region: 'Western Region', popular: true },
    { country: 'Saudi Arabia', city: 'Al Bahah', region: 'Southern Region' },
    { country: 'Saudi Arabia', city: 'Buraidah', region: 'Central Region' },
    { country: 'Saudi Arabia', city: 'Unayza', region: 'Central Region' },
];

interface DestinationSelectorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export function DestinationSelector({
    value,
    onChange,
    placeholder = 'Where do you want to go?',
}: DestinationSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredDestinations = destinations.filter((dest) => {
        const searchText = searchQuery.toLowerCase();
        return (
            dest.city.toLowerCase().includes(searchText) ||
            dest.region.toLowerCase().includes(searchText) ||
            `${dest.region} ${dest.city}`.toLowerCase().includes(searchText)
        );
    });

    // Sort by popular destinations first, then alphabetically
    const sortedDestinations = filteredDestinations.sort((a, b) => {
        if (a.popular && !b.popular) return -1;
        if (!a.popular && b.popular) return 1;
        return `${a.region} ${a.city}`.localeCompare(`${b.region} ${b.city}`);
    });

    const groupedDestinations = sortedDestinations.reduce(
        (acc, dest) => {
            if (!acc[dest.region]) {
                acc[dest.region] = [];
            }
            acc[dest.region].push(dest);
            return acc;
        },
        {} as Record<string, typeof destinations>
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const handleSelectDestination = (destination: (typeof destinations)[0]) => {
        const displayValue = `${destination.city}, ${destination.region}`;
        onChange(displayValue);
        setIsOpen(false);
        setSearchQuery('');
        setHighlightedIndex(-1);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) {
            if (e.key === 'Enter' || e.key === 'ArrowDown') {
                setIsOpen(true);
                e.preventDefault();
            }
            return;
        }

        switch (e.key) {
            case 'Escape':
                setIsOpen(false);
                setHighlightedIndex(-1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex((prev) =>
                    prev < sortedDestinations.length - 1 ? prev + 1 : 0
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex((prev) =>
                    prev > 0 ? prev - 1 : sortedDestinations.length - 1
                );
                break;
            case 'Enter':
                e.preventDefault();
                if (highlightedIndex >= 0 && sortedDestinations[highlightedIndex]) {
                    handleSelectDestination(sortedDestinations[highlightedIndex]);
                }
                break;
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <div className="relative">
                <Input
                    ref={inputRef}
                    value={isOpen ? searchQuery : value}
                    onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (!isOpen) setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    className="pr-12 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <ChevronDown
                        className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                        }`}
                    />
                </div>
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-80 overflow-auto">
                    {sortedDestinations.length === 0 ? (
                        <div className="p-4 text-center text-muted-foreground">
                            <MapPin className="h-8 w-8 mx-auto mb-2 text-muted-foreground/50" />
                            <p>No destinations found</p>
                            <p className="text-sm">Try searching for a city or region</p>
                        </div>
                    ) : (
                        <div className="py-2">
                            {Object.entries(groupedDestinations).map(
                                ([region, regionDestinations]) => (
                                    <div key={region}>
                                        <div className="px-4 py-2 text-xs font-medium text-muted-foreground bg-muted border-b border-border">
                                            {region}
                                        </div>
                                        {regionDestinations.map((destination, index) => {
                                            const globalIndex = sortedDestinations.findIndex(
                                                (d) => d === destination
                                            );
                                            const isHighlighted = globalIndex === highlightedIndex;

                                            return (
                                                <button
                                                    key={`${destination.region}-${destination.city}`}
                                                    className={`w-full px-4 py-3 text-left hover:bg-accent focus:bg-accent transition-colors duration-150 border-b border-border/50 last:border-b-0 ${
                                                        isHighlighted ? 'bg-accent' : ''
                                                    }`}
                                                    onClick={() =>
                                                        handleSelectDestination(destination)
                                                    }
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center space-x-3">
                                                            <MapPin className="h-4 w-4 text-muted-foreground" />
                                                            <div>
                                                                <div className="font-medium text-popover-foreground">
                                                                    {destination.city}
                                                                </div>
                                                                <div className="text-sm text-muted-foreground">
                                                                    {destination.region}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {destination.popular && (
                                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                                                                Popular
                                                            </span>
                                                        )}
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
