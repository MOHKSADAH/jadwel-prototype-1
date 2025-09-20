import { useNavigate, useLocation } from 'react-router';
import { useState } from 'react';
import { Button } from './ui/button';
import { ChevronDown, ChevronUp, Settings } from 'lucide-react';

export function DevNavigation() {
    const navigate = useNavigate();
    const location = useLocation();
    const [isCollapsed, setIsCollapsed] = useState(false);

    const pages = [
        {
            path: '/',
            label: 'Home Page',
            description: 'Hero, Featured Destinations, Trip Planner, Features',
        },
        {
            path: '/destinations',
            label: 'All Destinations',
            description: 'Complete destinations listing',
        },
        {
            path: '/destinations/paris',
            label: 'Destination Detail',
            description: 'Individual destination page (Paris)',
        },
        {
            path: '/trip-planner',
            label: 'Trip Planner',
            description: 'Advanced trip planning interface',
        },
        {
            path: '/trip/sample',
            label: 'Trip Details',
            description: 'Trip itinerary and details page',
        },
        { path: '/profile', label: 'User Profile', description: 'User profile management' },
        {
            path: '/tour-guide',
            label: 'Tour Guide',
            description: 'AI-powered tour guide with chatbot',
        },
        { path: '/admin', label: 'Admin Dashboard', description: 'Admin dashboard and management' },
    ] as const;

    return (
        <div className="border-b border-border bg-card shadow-sm">
            <div className="max-w-7xl mx-auto">
                {/* Header with collapse toggle */}
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-2">
                        <Settings className="h-5 w-5 text-primary" />
                        <h2 className="text-primary font-medium">
                            Development Navigation - Jadwala Pages
                        </h2>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="flex items-center gap-2"
                    >
                        {isCollapsed ? (
                            <>
                                Show Pages <ChevronDown className="h-4 w-4" />
                            </>
                        ) : (
                            <>
                                Hide <ChevronUp className="h-4 w-4" />
                            </>
                        )}
                    </Button>
                </div>

                {/* Collapsible content */}
                {!isCollapsed && (
                    <div className="px-4 pb-4">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
                            {pages.map((page) => (
                                <Button
                                    key={page.path}
                                    variant={
                                        location.pathname === page.path ? 'default' : 'outline'
                                    }
                                    size="sm"
                                    onClick={() => navigate(page.path)}
                                    className="h-auto p-3 flex flex-col items-start text-left"
                                >
                                    <span className="font-medium">{page.label}</span>
                                    <span className="text-xs opacity-70 mt-1">
                                        {page.description}
                                    </span>
                                </Button>
                            ))}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            Current Page:{' '}
                            <span className="font-medium text-primary">{location.pathname}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
