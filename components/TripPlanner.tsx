import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import {
    MapPin,
    Calendar,
    Users,
    DollarSign,
    Plane,
    Camera,
    Mountain,
    Utensils,
} from 'lucide-react';

const interests = [
    { id: 'adventure', label: 'Adventure', icon: Mountain },
    { id: 'culture', label: 'Culture', icon: Camera },
    { id: 'food', label: 'Food & Drink', icon: Utensils },
    { id: 'relaxation', label: 'Relaxation', icon: Plane },
];

export function TripPlanner() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl mb-4 text-gray-900">
                        Plan Your Perfect Trip
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Tell us what you're looking for and we'll create a personalized itinerary
                        just for you
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Trip Planning Form */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24">
                            <CardHeader>
                                <CardTitle className="flex items-center space-x-2">
                                    <MapPin className="h-5 w-5 text-blue-600" />
                                    <span>Trip Details</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Destination */}
                                <div>
                                    <Label htmlFor="destination">Destination</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Where do you want to go?" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="asia">Asia</SelectItem>
                                            <SelectItem value="europe">Europe</SelectItem>
                                            <SelectItem value="africa">Africa</SelectItem>
                                            <SelectItem value="americas">Americas</SelectItem>
                                            <SelectItem value="oceania">Oceania</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Travel Dates */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="start-date">Start Date</Label>
                                        <Input type="date" id="start-date" />
                                    </div>
                                    <div>
                                        <Label htmlFor="end-date">End Date</Label>
                                        <Input type="date" id="end-date" />
                                    </div>
                                </div>

                                {/* Number of Travelers */}
                                <div>
                                    <Label htmlFor="travelers">Number of Travelers</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select travelers" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">1 Person</SelectItem>
                                            <SelectItem value="2">2 People</SelectItem>
                                            <SelectItem value="3-4">3-4 People</SelectItem>
                                            <SelectItem value="5+">5+ People</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Budget Range */}
                                <div>
                                    <Label>Budget Range (per person)</Label>
                                    <div className="mt-2">
                                        <Slider
                                            defaultValue={[2000]}
                                            max={10000}
                                            min={500}
                                            step={100}
                                            className="w-full"
                                        />
                                        <div className="flex justify-between text-sm text-gray-500 mt-1">
                                            <span>$500</span>
                                            <span>$10,000+</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Interest Categories */}
                                <div>
                                    <Label>What interests you?</Label>
                                    <div className="grid grid-cols-2 gap-3 mt-2">
                                        {interests.map((interest) => {
                                            const Icon = interest.icon;
                                            return (
                                                <div
                                                    key={interest.id}
                                                    className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                                                >
                                                    <Checkbox id={interest.id} />
                                                    <Icon className="h-4 w-4 text-gray-600" />
                                                    <Label
                                                        htmlFor={interest.id}
                                                        className="text-sm cursor-pointer"
                                                    >
                                                        {interest.label}
                                                    </Label>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                    Create My Itinerary
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Map and Recommendations */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Interactive Map Placeholder */}
                        <Card>
                            <CardContent className="p-0">
                                <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                                    <div className="text-center">
                                        <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                                        <h3 className="text-lg mb-2">Interactive Map</h3>
                                        <p className="text-gray-600">
                                            Select your preferences to see recommended destinations
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Recommendations */}
                        <div>
                            <h3 className="text-xl mb-4">Popular Trip Ideas</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <Plane className="h-6 w-6 text-blue-600" />
                                            </div>
                                            <div>
                                                <h4>European Grand Tour</h4>
                                                <p className="text-sm text-gray-600">
                                                    14 days • $3,500
                                                </p>
                                                <div className="flex space-x-1 mt-1">
                                                    <Badge variant="secondary" className="text-xs">
                                                        Culture
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        History
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                                <Mountain className="h-6 w-6 text-green-600" />
                                            </div>
                                            <div>
                                                <h4>Southeast Asia Adventure</h4>
                                                <p className="text-sm text-gray-600">
                                                    21 days • $2,200
                                                </p>
                                                <div className="flex space-x-1 mt-1">
                                                    <Badge variant="secondary" className="text-xs">
                                                        Adventure
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        Food
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                                                <Camera className="h-6 w-6 text-yellow-600" />
                                            </div>
                                            <div>
                                                <h4>African Safari</h4>
                                                <p className="text-sm text-gray-600">
                                                    10 days • $4,800
                                                </p>
                                                <div className="flex space-x-1 mt-1">
                                                    <Badge variant="secondary" className="text-xs">
                                                        Wildlife
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        Photography
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                                    <CardContent className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                                <Utensils className="h-6 w-6 text-purple-600" />
                                            </div>
                                            <div>
                                                <h4>Mediterranean Cruise</h4>
                                                <p className="text-sm text-gray-600">
                                                    12 days • $2,900
                                                </p>
                                                <div className="flex space-x-1 mt-1">
                                                    <Badge variant="secondary" className="text-xs">
                                                        Relaxation
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        Luxury
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
