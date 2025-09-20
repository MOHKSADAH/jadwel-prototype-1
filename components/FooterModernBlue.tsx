import {
    Plane,
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Mail,
    MapPin,
    Heart,
    Shield,
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

export function Footer() {
    return (
        <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-blue-800 dark:from-slate-950 dark:via-blue-950 dark:to-blue-900 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/10 to-blue-600/10"></div>
            </div>

            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg blur-sm opacity-50"></div>
                                <div className="relative bg-gradient-to-r from-blue-600 to-blue-700 p-3 rounded-lg">
                                    <Plane className="h-6 w-6 text-white" />
                                </div>
                            </div>
                            <div>
                                <h2 className="text-2xl bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent font-bold">
                                    Jadwala
                                </h2>
                                <p className="text-blue-200 text-sm">Travel Reimagined</p>
                            </div>
                        </div>
                        <p className="text-blue-100 dark:text-blue-200 mb-6 leading-relaxed max-w-md">
                            Discover amazing destinations and create unforgettable memories with
                            AI-powered travel planning.
                        </p>

                        {/* Newsletter */}
                        <div className="space-y-4">
                            <h4 className="text-lg font-medium">Stay Updated</h4>
                            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 max-w-md">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-white/10 border-white/20 text-white placeholder-blue-200 focus:bg-white/20 focus:border-blue-400 flex-1"
                                />
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap">
                                    Subscribe
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="mb-4 text-lg font-medium">Explore</h4>
                        <ul className="space-y-2 text-blue-200">
                            <li>
                                <a href="#" className="hover:text-white transition-colors">
                                    Destinations
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition-colors">
                                    Trip Planner
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white transition-colors">
                                    Travel Guides
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support & Social */}
                    <div>
                        <h4 className="mb-4 text-lg font-medium">Connect</h4>
                        <div className="space-y-3 text-blue-200 text-sm mb-6">
                            <div className="flex items-center space-x-2">
                                <Mail className="h-4 w-4" />
                                <span>hello@jadwala.com</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4" />
                                <span>Worldwide Adventures</span>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="flex space-x-3">
                            <a
                                href="#"
                                className="p-2 bg-white/10 rounded-lg hover:bg-blue-500/30 transition-all hover:scale-110"
                            >
                                <Facebook className="h-4 w-4" />
                            </a>
                            <a
                                href="#"
                                className="p-2 bg-white/10 rounded-lg hover:bg-blue-500/30 transition-all hover:scale-110"
                            >
                                <Twitter className="h-4 w-4" />
                            </a>
                            <a
                                href="#"
                                className="p-2 bg-white/10 rounded-lg hover:bg-blue-500/30 transition-all hover:scale-110"
                            >
                                <Instagram className="h-4 w-4" />
                            </a>
                            <a
                                href="#"
                                className="p-2 bg-white/10 rounded-lg hover:bg-blue-500/30 transition-all hover:scale-110"
                            >
                                <Youtube className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <Separator className="bg-white/20 mb-6" />

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="flex items-center space-x-2 text-blue-200 text-sm">
                        <Heart className="h-4 w-4 text-red-400" />
                        <span>© 2025 Jadwala. Made with love for travelers.</span>
                    </div>

                    <div className="flex items-center space-x-6 text-sm text-blue-200">
                        <a href="#" className="hover:text-white transition-colors">
                            Privacy
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            Terms
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            Support
                        </a>
                        <div className="flex items-center space-x-1">
                            <Shield className="h-3 w-3 text-green-400" />
                            <span className="text-green-300">Secure</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
