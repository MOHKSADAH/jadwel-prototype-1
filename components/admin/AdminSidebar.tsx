import { Link, useLocation } from 'react-router';
import { cn } from '../../app/lib/utils';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import {
    Home,
    MapPin,
    Calendar,
    Users,
    Settings,
    BarChart3,
    PlusCircle,
    Edit3,
    Plane,
} from 'lucide-react';

const sidebarItems = [
    {
        title: 'Dashboard',
        href: '/admin',
        icon: Home,
    },
    {
        title: 'Trip Management',
        href: '/admin/trips',
        icon: Calendar,
    },
    {
        title: 'Destinations',
        href: '/admin/destinations',
        icon: MapPin,
    },
    {
        title: 'Users',
        href: '/admin/users',
        icon: Users,
    },
    {
        title: 'Analytics',
        href: '/admin/analytics',
        icon: BarChart3,
    },
    {
        title: 'Settings',
        href: '/admin/settings',
        icon: Settings,
    },
];

export function AdminSidebar() {
    const location = useLocation();

    return (
        <div className="w-64 border-r bg-card shadow-sm">
            <div className="flex h-16 items-center border-b px-6">
                <Link to="/" className="flex items-center space-x-2">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-1.5 rounded-lg">
                        <Plane className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-lg bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                        Jadwala Admin
                    </span>
                </Link>
            </div>

            <ScrollArea className="flex-1">
                <div className="space-y-2 p-4">
                    <div className="space-y-1">
                        {sidebarItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.href;

                            return (
                                <Button
                                    key={item.href}
                                    variant={isActive ? 'secondary' : 'ghost'}
                                    className={cn(
                                        'w-full justify-start',
                                        isActive &&
                                            'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                                    )}
                                    asChild
                                >
                                    <Link to={item.href}>
                                        <Icon className="mr-3 h-4 w-4" />
                                        {item.title}
                                    </Link>
                                </Button>
                            );
                        })}
                    </div>

                    <Separator />

                    <div className="space-y-1">
                        <p className="px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            Quick Actions
                        </p>
                        <Button variant="ghost" className="w-full justify-start text-sm" size="sm">
                            <PlusCircle className="mr-3 h-4 w-4" />
                            Create Trip
                        </Button>
                        <Button variant="ghost" className="w-full justify-start text-sm" size="sm">
                            <Edit3 className="mr-3 h-4 w-4" />
                            Edit Content
                        </Button>
                    </div>
                </div>
            </ScrollArea>
        </div>
    );
}
