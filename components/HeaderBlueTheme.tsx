import { useNavigate, useLocation } from 'react-router';
import { useState } from 'react';
import {
    Menu,
    Globe,
    User,
    MapPin,
    Plane,
    Settings,
    Moon,
    Sun,
    X,
    MessageCircle,
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { useTheme } from './ThemeContext';

export function Header() {
    const navigate = useNavigate();
    const { darkMode, toggleDarkMode } = useTheme();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    return (
        <header className="w-full bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div
                        className="flex items-center space-x-3 cursor-pointer group"
                        onClick={() => navigate('/')}
                    >
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg blur-sm group-hover:blur-md transition-all duration-300 opacity-20"></div>
                            <div className="relative bg-gradient-to-r from-blue-600 to-blue-700 p-2 rounded-lg">
                                <Plane className="h-5 w-5 text-white transform group-hover:rotate-12 transition-transform duration-300" />
                            </div>
                        </div>
                        <div>
                            <span className="text-xl bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent font-bold dark:from-blue-400 dark:to-blue-500">
                                Jadwala
                            </span>
                            <div className="text-xs text-muted-foreground -mt-1">
                                Travel Reimagined
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links - Hidden on mobile */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        <button
                            onClick={() => navigate('/destinations')}
                            className="px-4 py-2 rounded-lg text-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 font-medium flex items-center space-x-2"
                        >
                            <MapPin className="h-4 w-4" />
                            <span>Destinations</span>
                        </button>
                        <button
                            onClick={() => navigate('/trip-planner')}
                            className="px-4 py-2 rounded-lg text-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 font-medium flex items-center space-x-2"
                        >
                            <Plane className="h-4 w-4" />
                            <span>Plan Trip</span>
                        </button>
                        <button
                            onClick={() => navigate('/tour-guide')}
                            className="px-4 py-2 rounded-lg text-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 font-medium flex items-center space-x-2"
                        >
                            <MessageCircle className="h-4 w-4" />
                            <span>AI Guide</span>
                        </button>
                        <button
                            onClick={() => navigate('/admin')}
                            className="px-4 py-2 rounded-lg text-foreground hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 font-medium flex items-center space-x-2"
                        >
                            <Settings className="h-4 w-4" />
                            <span>Admin</span>
                        </button>
                    </nav>

                    {/* User Actions */}
                    <div className="flex items-center space-x-2">
                        {/* Theme Toggle */}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={toggleDarkMode}
                            className="hidden sm:flex hover:bg-accent rounded-full w-10 h-10 p-0 transition-all duration-200 hover:scale-105"
                            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        >
                            {darkMode ? (
                                <Sun className="h-4 w-4 text-yellow-500" />
                            ) : (
                                <Moon className="h-4 w-4 text-blue-600" />
                            )}
                        </Button>

                        {/* Profile Button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="hidden sm:flex hover:bg-accent rounded-lg"
                            onClick={() => navigate('/profile')}
                        >
                            <User className="h-4 w-4 mr-2" />
                            <span>Profile</span>
                        </Button>

                        {/* CTA Button */}
                        <Button
                            size="sm"
                            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hidden sm:flex"
                            onClick={() => navigate('/trip-planner')}
                        >
                            <Plane className="h-4 w-4 mr-2" />
                            Start Planning
                        </Button>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="lg:hidden hover:bg-accent rounded-full w-10 h-10 p-0"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-4 w-4" />
                            ) : (
                                <Menu className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-background border-t border-border shadow-lg animate-in slide-in-from-top-2 duration-200">
                    <div className="container mx-auto px-4 py-4 space-y-2">
                        <button
                            onClick={() => {
                                navigate('/destinations');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 rounded-lg transition-all duration-200"
                        >
                            <MapPin className="h-5 w-5" />
                            <span className="font-medium">Destinations</span>
                        </button>
                        <button
                            onClick={() => {
                                navigate('/trip-planner');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 rounded-lg transition-all duration-200"
                        >
                            <Plane className="h-5 w-5" />
                            <span className="font-medium">Plan Trip</span>
                        </button>
                        <button
                            onClick={() => {
                                navigate('/tour-guide');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 rounded-lg transition-all duration-200"
                        >
                            <MessageCircle className="h-5 w-5" />
                            <span className="font-medium">AI Tour Guide</span>
                        </button>
                        <button
                            onClick={() => {
                                navigate('/admin');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-foreground hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 rounded-lg transition-all duration-200"
                        >
                            <Settings className="h-5 w-5" />
                            <span className="font-medium">Admin</span>
                        </button>
                        <button
                            onClick={() => {
                                navigate('/profile');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-foreground hover:bg-accent rounded-lg transition-all duration-200"
                        >
                            <User className="h-5 w-5" />
                            <span className="font-medium">Profile</span>
                        </button>
                        <div className="pt-2 border-t border-border">
                            <Button
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                                onClick={() => {
                                    navigate('/trip-planner');
                                    setIsMobileMenuOpen(false);
                                }}
                            >
                                <Plane className="h-4 w-4 mr-2" />
                                Start Planning Your Trip
                            </Button>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                            <span className="text-sm text-muted-foreground">Theme</span>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={toggleDarkMode}
                                className="flex items-center space-x-2"
                            >
                                {darkMode ? (
                                    <Sun className="h-4 w-4 text-yellow-500" />
                                ) : (
                                    <Moon className="h-4 w-4 text-blue-600" />
                                )}
                                <span className="text-sm">{darkMode ? 'Light' : 'Dark'}</span>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
