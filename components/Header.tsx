import { useNavigate, useLocation } from 'react-router';
import { useState } from 'react';
import { Search, Menu, Globe, User, MapPin, Plane, Settings, Moon, Sun, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { useTheme } from './ThemeContext';
import { DestinationSelector } from './DestinationSelector';

export function Header() {
    const navigate = useNavigate();
    const { darkMode, toggleDarkMode } = useTheme();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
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
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur-sm group-hover:blur-md transition-all duration-300 opacity-20"></div>
                            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                                <Plane className="h-5 w-5 text-white transform group-hover:rotate-12 transition-transform duration-300" />
                            </div>
                        </div>
                        <div>
                            <span className="text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold">
                                Jadwala
                            </span>
                            <div className="text-xs text-gray-500 -mt-1">Travel Reimagined</div>
                        </div>
                    </div>

                    {/* Navigation Links - Hidden on mobile */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        <button
                            onClick={() => navigate('/')}
                            className="px-4 py-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 font-medium flex items-center space-x-2"
                        >
                            <MapPin className="h-4 w-4" />
                            <span>Destinations</span>
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="px-4 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200 font-medium flex items-center space-x-2"
                        >
                            <Plane className="h-4 w-4" />
                            <span>Plan Trip</span>
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="px-4 py-2 rounded-lg text-gray-700 hover:text-green-600 hover:bg-green-50 transition-all duration-200 font-medium flex items-center space-x-2"
                        >
                            <Settings className="h-4 w-4" />
                            <span>Admin</span>
                        </button>
                        <button className="px-4 py-2 rounded-lg text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200 font-medium">
                            About
                        </button>
                    </nav>

                    {/* Search Bar - Hidden on small screens */}
                    <div className="hidden xl:flex items-center space-x-4">
                        <div className="relative w-80">
                            <DestinationSelector
                                value={searchQuery}
                                onChange={setSearchQuery}
                                placeholder="Where to next?"
                            />
                        </div>
                    </div>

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

                        {/* Search Toggle - Mobile */}
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="lg:hidden hover:bg-gray-100 rounded-full w-10 h-10 p-0"
                        >
                            <Search className="h-4 w-4" />
                        </Button>

                        {/* Profile Button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="hidden sm:flex hover:bg-gray-100 rounded-lg"
                            onClick={() => navigate('/')}
                        >
                            <User className="h-4 w-4 mr-2" />
                            <span>Profile</span>
                        </Button>

                        {/* CTA Button */}
                        <Button
                            size="sm"
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hidden sm:flex"
                            onClick={() => navigate('/')}
                        >
                            <Plane className="h-4 w-4 mr-2" />
                            Start Planning
                        </Button>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="lg:hidden hover:bg-gray-100 rounded-full w-10 h-10 p-0"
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

                {/* Mobile Search Overlay */}
                {isSearchOpen && (
                    <div className="lg:hidden border-t border-border bg-background p-4 animate-in slide-in-from-top-2 duration-200">
                        <DestinationSelector
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder="Search destinations..."
                        />
                    </div>
                )}
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-background border-t border-border shadow-lg animate-in slide-in-from-top-2 duration-200">
                    <div className="container mx-auto px-4 py-4 space-y-2">
                        <button
                            onClick={() => {
                                navigate('/');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-all duration-200"
                        >
                            <MapPin className="h-5 w-5" />
                            <span className="font-medium">Destinations</span>
                        </button>
                        <button
                            onClick={() => {
                                navigate('/');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-all duration-200"
                        >
                            <Plane className="h-5 w-5" />
                            <span className="font-medium">Plan Trip</span>
                        </button>
                        <button
                            onClick={() => {
                                navigate('/');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-all duration-200"
                        >
                            <Settings className="h-5 w-5" />
                            <span className="font-medium">Admin</span>
                        </button>
                        <button
                            onClick={() => {
                                navigate('/');
                                setIsMobileMenuOpen(false);
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-all duration-200"
                        >
                            <User className="h-5 w-5" />
                            <span className="font-medium">Profile</span>
                        </button>
                        <div className="pt-2 border-t border-gray-100">
                            <Button
                                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                                onClick={() => {
                                    navigate('/');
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
