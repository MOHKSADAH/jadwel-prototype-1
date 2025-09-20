import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { cn } from '../../app/lib/utils';
import { format } from '../../utils/date';
import {
    CalendarIcon,
    Edit,
    Trash2,
    Plus,
    Eye,
    MapPin,
    Clock,
    DollarSign,
    Users,
} from 'lucide-react';
import { toast } from 'sonner';

interface Trip {
    id: string;
    title: string;
    destination: string;
    duration: string;
    price: number;
    budget: 'budget' | 'mid-range' | 'luxury';
    status: 'draft' | 'published' | 'archived';
    description: string;
    itinerary: string;
    startDate?: Date;
    endDate?: Date;
    maxGuests: number;
    includedServices: string[];
    createdAt: Date;
    bookings: number;
}

const initialTrips: Trip[] = [
    {
        id: '1',
        title: 'Romantic Paris Getaway',
        destination: 'Paris, France',
        duration: '5 days',
        price: 2500,
        budget: 'luxury',
        status: 'published',
        description:
            'Experience the city of love with luxury accommodations, private tours of iconic landmarks like the Eiffel Tower and Louvre Museum, and exquisite dining experiences.',
        itinerary:
            'Day 1: Arrival and Eiffel Tower sunset visit\nDay 2: Louvre Museum private tour & Seine River cruise\nDay 3: Versailles Palace day trip\nDay 4: Montmartre exploration & fine dining\nDay 5: Shopping on Champs-Élysées & departure',
        maxGuests: 2,
        includedServices: [
            '5-star Hotel',
            'Private Guide',
            'Fine Dining',
            'Airport Transfer',
            'Museum Passes',
        ],
        createdAt: new Date('2024-01-15'),
        bookings: 12,
        startDate: new Date('2024-03-15'),
        endDate: new Date('2024-03-20'),
    },
    {
        id: '2',
        title: 'Tokyo Adventure Tour',
        destination: 'Tokyo, Japan',
        duration: '7 days',
        price: 1800,
        budget: 'mid-range',
        status: 'published',
        description:
            'Explore the perfect blend of traditional and modern Japan with cultural experiences, tech districts, and authentic cuisine.',
        itinerary:
            'Day 1: Shibuya & Harajuku exploration\nDay 2: Traditional temples (Senso-ji, Meiji Shrine)\nDay 3: Tsukiji Fish Market & cooking class\nDay 4: Day trip to Mount Fuji\nDay 5: Akihabara tech district & anime culture\nDay 6: Traditional ryokan experience\nDay 7: Last-minute shopping & departure',
        maxGuests: 6,
        includedServices: [
            'Mid-range Hotel',
            'Group Tours',
            'Some Meals',
            'JR Rail Pass',
            'Cultural Experiences',
        ],
        createdAt: new Date('2024-02-01'),
        bookings: 8,
        startDate: new Date('2024-04-10'),
        endDate: new Date('2024-04-17'),
    },
    {
        id: '3',
        title: 'Budget Backpacking Thailand',
        destination: 'Bangkok & Islands, Thailand',
        duration: '10 days',
        price: 650,
        budget: 'budget',
        status: 'published',
        description:
            "An affordable adventure through Thailand's bustling cities and pristine beaches, perfect for young travelers.",
        itinerary:
            'Day 1-3: Bangkok temples and street food\nDay 4-6: Chiang Mai cultural immersion\nDay 7-10: Island hopping in the south',
        maxGuests: 12,
        includedServices: [
            'Hostel Accommodation',
            'Local Transportation',
            'Some Meals',
            'Island Tours',
        ],
        createdAt: new Date('2024-01-20'),
        bookings: 25,
        startDate: new Date('2024-05-01'),
        endDate: new Date('2024-05-11'),
    },
];

export function TripManagement() {
    const [trips, setTrips] = useState<Trip[]>(initialTrips);
    const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        destination: '',
        duration: '',
        price: '',
        budget: 'mid-range' as Trip['budget'],
        description: '',
        itinerary: '',
        maxGuests: '',
        includedServices: '',
        startDate: undefined as Date | undefined,
        endDate: undefined as Date | undefined,
    });

    const resetForm = () => {
        setFormData({
            title: '',
            destination: '',
            duration: '',
            price: '',
            budget: 'mid-range',
            description: '',
            itinerary: '',
            maxGuests: '',
            includedServices: '',
            startDate: undefined,
            endDate: undefined,
        });
    };

    const handleCreateTrip = () => {
        if (!formData.title || !formData.destination || !formData.price) {
            toast.error('Please fill in all required fields');
            return;
        }

        const newTrip: Trip = {
            id: Date.now().toString(),
            title: formData.title,
            destination: formData.destination,
            duration: formData.duration,
            price: Number(formData.price),
            budget: formData.budget,
            status: 'draft',
            description: formData.description,
            itinerary: formData.itinerary,
            maxGuests: Number(formData.maxGuests) || 1,
            includedServices: formData.includedServices
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            startDate: formData.startDate,
            endDate: formData.endDate,
            createdAt: new Date(),
            bookings: 0,
        };

        setTrips([newTrip, ...trips]);
        setIsCreateDialogOpen(false);
        resetForm();
        toast.success('Trip created successfully!');
    };

    const handleEditTrip = () => {
        if (!selectedTrip) return;

        if (!formData.title || !formData.destination || !formData.price) {
            toast.error('Please fill in all required fields');
            return;
        }

        const updatedTrip: Trip = {
            ...selectedTrip,
            title: formData.title,
            destination: formData.destination,
            duration: formData.duration,
            price: Number(formData.price),
            budget: formData.budget,
            description: formData.description,
            itinerary: formData.itinerary,
            maxGuests: Number(formData.maxGuests) || 1,
            includedServices: formData.includedServices
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            startDate: formData.startDate,
            endDate: formData.endDate,
        };

        setTrips(trips.map((trip) => (trip.id === selectedTrip.id ? updatedTrip : trip)));
        setIsEditDialogOpen(false);
        setSelectedTrip(null);
        resetForm();
        toast.success('Trip updated successfully!');
    };

    const handleDeleteTrip = (id: string) => {
        const trip = trips.find((t) => t.id === id);
        if (trip && trip.bookings > 0) {
            toast.error(`Cannot delete trip with ${trip.bookings} active bookings`);
            return;
        }

        setTrips(trips.filter((trip) => trip.id !== id));
        toast.success('Trip deleted successfully!');
    };

    const handleStatusChange = (id: string, status: Trip['status']) => {
        setTrips(trips.map((trip) => (trip.id === id ? { ...trip, status } : trip)));
        toast.success(`Trip status updated to ${status}`);
    };

    const openEditDialog = (trip: Trip) => {
        setSelectedTrip(trip);
        setFormData({
            title: trip.title,
            destination: trip.destination,
            duration: trip.duration,
            price: trip.price.toString(),
            budget: trip.budget,
            description: trip.description,
            itinerary: trip.itinerary,
            maxGuests: trip.maxGuests.toString(),
            includedServices: trip.includedServices.join(', '),
            startDate: trip.startDate,
            endDate: trip.endDate,
        });
        setIsEditDialogOpen(true);
    };

    const openViewDialog = (trip: Trip) => {
        setSelectedTrip(trip);
        setIsViewDialogOpen(true);
    };

    const getBudgetColor = (budget: Trip['budget']) => {
        switch (budget) {
            case 'budget':
                return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
            case 'mid-range':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
            case 'luxury':
                return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
        }
    };

    const getStatusColor = (status: Trip['status']) => {
        switch (status) {
            case 'published':
                return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
            case 'draft':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
            case 'archived':
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
        }
    };

    const filteredTrips = (status?: string) => {
        if (!status || status === 'all') return trips;
        return trips.filter((trip) => trip.status === status);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl tracking-tight">Trip Management</h1>
                    <p className="text-muted-foreground">
                        Create, edit, and manage travel packages
                    </p>
                </div>
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                    <DialogTrigger asChild>
                        <Button onClick={resetForm} className="bg-blue-600 hover:bg-blue-700">
                            <Plus className="mr-2 h-4 w-4" />
                            Create Trip
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Create New Trip</DialogTitle>
                            <DialogDescription>
                                Create a new travel package for your customers
                            </DialogDescription>
                        </DialogHeader>
                        <TripForm
                            formData={formData}
                            setFormData={setFormData}
                            onSubmit={handleCreateTrip}
                            onCancel={() => setIsCreateDialogOpen(false)}
                            submitLabel="Create Trip"
                        />
                    </DialogContent>
                </Dialog>
            </div>

            <Tabs defaultValue="all" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">All Trips ({trips.length})</TabsTrigger>
                    <TabsTrigger value="published">
                        Published ({filteredTrips('published').length})
                    </TabsTrigger>
                    <TabsTrigger value="draft">
                        Drafts ({filteredTrips('draft').length})
                    </TabsTrigger>
                    <TabsTrigger value="archived">
                        Archived ({filteredTrips('archived').length})
                    </TabsTrigger>
                </TabsList>

                {['all', 'published', 'draft', 'archived'].map((tabValue) => (
                    <TabsContent key={tabValue} value={tabValue} className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    {tabValue === 'all'
                                        ? 'All Trips'
                                        : `${tabValue.charAt(0).toUpperCase() + tabValue.slice(1)} Trips`}{' '}
                                    ({filteredTrips(tabValue).length})
                                </CardTitle>
                                <CardDescription>
                                    {tabValue === 'all'
                                        ? 'Manage all your travel packages from this dashboard'
                                        : `View and manage ${tabValue} travel packages`}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-md border">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Trip</TableHead>
                                                <TableHead>Destination</TableHead>
                                                <TableHead>Duration</TableHead>
                                                <TableHead>Price</TableHead>
                                                <TableHead>Budget</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead>Bookings</TableHead>
                                                <TableHead className="text-right">
                                                    Actions
                                                </TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredTrips(tabValue).map((trip) => (
                                                <TableRow key={trip.id}>
                                                    <TableCell className="font-medium">
                                                        <div>
                                                            <div className="font-medium">
                                                                {trip.title}
                                                            </div>
                                                            <div className="text-sm text-muted-foreground line-clamp-1">
                                                                {trip.description}
                                                            </div>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center">
                                                            <MapPin className="mr-1 h-3 w-3 text-muted-foreground" />
                                                            {trip.destination}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center">
                                                            <Clock className="mr-1 h-3 w-3 text-muted-foreground" />
                                                            {trip.duration}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center">
                                                            <DollarSign className="mr-1 h-3 w-3 text-muted-foreground" />
                                                            ${trip.price.toLocaleString()}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Badge
                                                            className={getBudgetColor(trip.budget)}
                                                        >
                                                            {trip.budget}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Select
                                                            value={trip.status}
                                                            onValueChange={(value: string) =>
                                                                handleStatusChange(
                                                                    trip.id,
                                                                    value as Trip['status']
                                                                )
                                                            }
                                                        >
                                                            <SelectTrigger className="w-32">
                                                                <SelectValue />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                <SelectItem value="draft">
                                                                    Draft
                                                                </SelectItem>
                                                                <SelectItem value="published">
                                                                    Published
                                                                </SelectItem>
                                                                <SelectItem value="archived">
                                                                    Archived
                                                                </SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center">
                                                            <Users className="mr-1 h-3 w-3 text-muted-foreground" />
                                                            {trip.bookings}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => openViewDialog(trip)}
                                                            >
                                                                <Eye className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => openEditDialog(trip)}
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() =>
                                                                    handleDeleteTrip(trip.id)
                                                                }
                                                                disabled={trip.bookings > 0}
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                ))}
            </Tabs>

            {/* Edit Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Edit Trip</DialogTitle>
                        <DialogDescription>Make changes to the selected trip</DialogDescription>
                    </DialogHeader>
                    <TripForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={handleEditTrip}
                        onCancel={() => setIsEditDialogOpen(false)}
                        submitLabel="Update Trip"
                    />
                </DialogContent>
            </Dialog>

            {/* View Dialog */}
            <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Trip Details</DialogTitle>
                        <DialogDescription>View complete trip information</DialogDescription>
                    </DialogHeader>
                    {selectedTrip && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h3 className="font-semibold">Basic Information</h3>
                                    <div className="space-y-2 mt-2">
                                        <p>
                                            <span className="font-medium">Title:</span>{' '}
                                            {selectedTrip.title}
                                        </p>
                                        <p>
                                            <span className="font-medium">Destination:</span>{' '}
                                            {selectedTrip.destination}
                                        </p>
                                        <p>
                                            <span className="font-medium">Duration:</span>{' '}
                                            {selectedTrip.duration}
                                        </p>
                                        <p>
                                            <span className="font-medium">Price:</span> $
                                            {selectedTrip.price.toLocaleString()}
                                        </p>
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium">Budget:</span>
                                            <Badge className={getBudgetColor(selectedTrip.budget)}>
                                                {selectedTrip.budget}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium">Status:</span>
                                            <Badge className={getStatusColor(selectedTrip.status)}>
                                                {selectedTrip.status}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-semibold">Statistics</h3>
                                    <div className="space-y-2 mt-2">
                                        <p>
                                            <span className="font-medium">Max Guests:</span>{' '}
                                            {selectedTrip.maxGuests}
                                        </p>
                                        <p>
                                            <span className="font-medium">Total Bookings:</span>{' '}
                                            {selectedTrip.bookings}
                                        </p>
                                        <p>
                                            <span className="font-medium">Created:</span>{' '}
                                            {selectedTrip.createdAt.toLocaleDateString()}
                                        </p>
                                        {selectedTrip.startDate && (
                                            <p>
                                                <span className="font-medium">Start Date:</span>{' '}
                                                {selectedTrip.startDate.toLocaleDateString()}
                                            </p>
                                        )}
                                        {selectedTrip.endDate && (
                                            <p>
                                                <span className="font-medium">End Date:</span>{' '}
                                                {selectedTrip.endDate.toLocaleDateString()}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-semibold">Description</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {selectedTrip.description}
                                </p>
                            </div>

                            <div>
                                <h3 className="font-semibold">Itinerary</h3>
                                <pre className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap">
                                    {selectedTrip.itinerary}
                                </pre>
                            </div>

                            <div>
                                <h3 className="font-semibold">Included Services</h3>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {selectedTrip.includedServices.map((service, index) => (
                                        <Badge key={index} variant="outline">
                                            {service}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}

interface TripFormProps {
    formData: any;
    setFormData: (data: any) => void;
    onSubmit: () => void;
    onCancel?: () => void;
    submitLabel: string;
}

function TripForm({ formData, setFormData, onSubmit, onCancel, submitLabel }: TripFormProps) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Trip Title *</Label>
                    <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="Enter trip title"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="destination">Destination *</Label>
                    <Input
                        id="destination"
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        placeholder="City, Country"
                        required
                    />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                        id="duration"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        placeholder="e.g., 5 days"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="price">Price ($) *</Label>
                    <Input
                        id="price"
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="2500"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="budget">Budget Tier</Label>
                    <Select
                        value={formData.budget}
                        onValueChange={(value: string) =>
                            setFormData({ ...formData, budget: value })
                        }
                    >
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="budget">Budget</SelectItem>
                            <SelectItem value="mid-range">Mid-range</SelectItem>
                            <SelectItem value="luxury">Luxury</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief description of the trip"
                    rows={3}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="itinerary">Detailed Itinerary</Label>
                <Textarea
                    id="itinerary"
                    value={formData.itinerary}
                    onChange={(e) => setFormData({ ...formData, itinerary: e.target.value })}
                    placeholder="Day-by-day itinerary (e.g., Day 1: Arrival and city tour...)"
                    rows={6}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="maxGuests">Max Guests</Label>
                    <Input
                        id="maxGuests"
                        type="number"
                        value={formData.maxGuests}
                        onChange={(e) => setFormData({ ...formData, maxGuests: e.target.value })}
                        placeholder="4"
                        min="1"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="includedServices">Included Services</Label>
                    <Input
                        id="includedServices"
                        value={formData.includedServices}
                        onChange={(e) =>
                            setFormData({ ...formData, includedServices: e.target.value })
                        }
                        placeholder="Hotel, Guide, Meals, Transport (comma separated)"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                className={cn(
                                    'w-full justify-start text-left font-normal',
                                    !formData.startDate && 'text-muted-foreground'
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {formData.startDate
                                    ? format(formData.startDate, 'PPP')
                                    : 'Pick a date'}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={formData.startDate}
                                onSelect={(date: Date | undefined) =>
                                    setFormData({ ...formData, startDate: date })
                                }
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="space-y-2">
                    <Label>End Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                className={cn(
                                    'w-full justify-start text-left font-normal',
                                    !formData.endDate && 'text-muted-foreground'
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {formData.endDate ? format(formData.endDate, 'PPP') : 'Pick a date'}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={formData.endDate}
                                onSelect={(date: Date | undefined) =>
                                    setFormData({ ...formData, endDate: date })
                                }
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                {onCancel && (
                    <Button variant="outline" onClick={onCancel}>
                        Cancel
                    </Button>
                )}
                <Button onClick={onSubmit} className="bg-blue-600 hover:bg-blue-700">
                    {submitLabel}
                </Button>
            </div>
        </div>
    );
}
