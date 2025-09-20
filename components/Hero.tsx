import { Button } from './ui/button';
import { ArrowRight, MapPin, Calendar, Star, Users, Navigation, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
            {/* Decorative elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-200/20 rounded-full blur-2xl"></div>
                <div className="absolute top-40 right-20 w-24 h-24 bg-teal-200/30 rounded-full blur-xl"></div>
                <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-orange-200/20 rounded-full blur-3xl"></div>
            </div>

            <div className="relative pt-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-20 items-center min-h-[calc(100vh-80px)]">
                        {/* Left Content */}
                        <div className="space-y-8 flex flex-col justify-center text-center lg:text-left">
                            {/* Badge */}
                            <div className="flex justify-center lg:justify-start">
                                <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-blue-200">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                        <span className="text-sm font-semibold text-blue-700">
                                            Smart Travel Planning
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Main Heading */}
                            <div className="space-y-6">
                                <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
                                    Explore Saudi Arabia
                                    <span className="block text-blue-600">Your Way</span>
                                </h1>

                                <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                    Discover hidden gems, plan perfect itineraries, and experience
                                    the authentic culture of Saudi Arabia with our intelligent
                                    travel companion.
                                </p>
                            </div>

                            {/* Feature highlights */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0">
                                <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-gray-100">
                                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                                        <MapPin className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800">50+ Cities</p>
                                        <p className="text-sm text-gray-500">To explore</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-gray-100">
                                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                                        <Calendar className="h-5 w-5 text-amber-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800">Custom Plans</p>
                                        <p className="text-sm text-gray-500">AI-powered</p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start max-w-lg mx-auto lg:mx-0">
                                <Button
                                    size="lg"
                                    className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                                >
                                    <Navigation className="mr-2 h-5 w-5" />
                                    Start Your Journey
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="px-8 py-6 rounded-2xl border-2 border-gray-300 bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:border-emerald-300"
                                >
                                    <Play className="mr-2 h-4 w-4" />
                                    Watch Demo
                                </Button>
                            </div>

                            {/* Social proof */}
                            <div className="flex items-center gap-6 pt-6 justify-center lg:justify-start max-w-lg mx-auto lg:mx-0">
                                <div className="flex -space-x-2">
                                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full border-2 border-white"></div>
                                    <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full border-2 border-white"></div>
                                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full border-2 border-white"></div>
                                    <div className="w-10 h-10 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center">
                                        <span className="text-xs font-semibold text-gray-600">
                                            +2K
                                        </span>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-1">
                                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                        <span className="ml-2 text-sm font-semibold text-gray-700">
                                            4.9/5
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500">From 2,000+ travelers</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Content - Travel App Interface */}
                        <div className="relative flex justify-center lg:justify-end">
                            <div className="relative">
                                {/* Floating Background Elements */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-20 -left-10 w-40 h-40 bg-gradient-to-br from-orange-200/20 to-pink-200/20 rounded-full blur-3xl"></div>

                                {/* Main device mockup */}
                                <div className="relative mx-auto max-w-3xl">
                                    <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 overflow-hidden ring-1 ring-gray-900/5">
                                        {/* Safari Browser Header */}
                                        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-3 border-b border-gray-200/80 flex items-center gap-3">
                                            <div className="flex gap-2">
                                                <div className="w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                                                <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-sm"></div>
                                                <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm"></div>
                                            </div>
                                            <div className="flex-1 bg-white rounded-lg px-4 py-2 text-sm text-gray-600 border border-gray-200 flex items-center shadow-sm">
                                                <span className="text-gray-400 mr-2">🔒</span>
                                                <span className="font-medium">jadwel.com/chat</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="w-6 h-6 bg-gray-300 rounded opacity-50"></div>
                                                <div className="w-6 h-6 bg-gray-300 rounded opacity-50"></div>
                                            </div>
                                        </div>

                                        {/* App Interface */}
                                        <div className="flex h-[500px]">
                                            {/* Sidebar */}
                                            <div className="w-56 bg-gradient-to-b from-gray-50 to-gray-100/50 border-r border-gray-200/60 px-5 py-6">
                                                <div className="mb-6">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <div className="w-7 h-7 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                                                            <span className="text-white text-xs font-bold">
                                                                J
                                                            </span>
                                                        </div>
                                                        <h2 className="font-bold text-gray-900 text-base">
                                                            Jadwel AI
                                                        </h2>
                                                    </div>
                                                    <p className="text-xs text-gray-600 leading-relaxed">
                                                        Your intelligent travel assistant
                                                    </p>
                                                </div>

                                                <div className="space-y-3">
                                                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200/50 shadow-sm">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                                            <span className="text-xs font-semibold text-blue-900">
                                                                Current Chat
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-blue-800 font-medium">
                                                            Riyadh Travel Planning
                                                        </p>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                                            Recent Chats
                                                        </h3>
                                                        <div className="space-y-1">
                                                            <div className="p-2 rounded-lg text-xs text-gray-700 hover:bg-white/60 cursor-pointer transition-all duration-200 hover:shadow-sm border border-transparent hover:border-gray-200">
                                                                📍 Jeddah Food Guide
                                                            </div>
                                                            <div className="p-2 rounded-lg text-xs text-gray-700 hover:bg-white/60 cursor-pointer transition-all duration-200 hover:shadow-sm border border-transparent hover:border-gray-200">
                                                                🏛️ AlUla Adventure
                                                            </div>
                                                            <div className="p-2 rounded-lg text-xs text-gray-700 hover:bg-white/60 cursor-pointer transition-all duration-200 hover:shadow-sm border border-transparent hover:border-gray-200">
                                                                🌊 Eastern Province Trip
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Chat Area */}
                                            <div className="flex-1 flex flex-col bg-gradient-to-b from-white to-gray-50/30">
                                                {/* Chat Messages */}
                                                <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                                                    {/* AI Guide Helper */}
                                                    <div className="flex justify-center mb-4">
                                                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-full px-4 py-2 border border-blue-200/60">
                                                            <div className="flex items-center gap-2 text-sm">
                                                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                                                <span className="text-blue-700 font-medium">
                                                                    AI Guide Active
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* AI Welcome Message */}
                                                    <div className="flex gap-4">
                                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                                                            <span className="text-lg">🤖</span>
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl rounded-tl-md p-4 shadow-sm border border-gray-100">
                                                                <p className="text-gray-800 mb-2">
                                                                    Welcome to Jadwel! 👋 I'm your
                                                                    AI travel assistant for Saudi
                                                                    Arabia.
                                                                </p>
                                                                <p className="text-gray-600">
                                                                    Ask me anything about exploring
                                                                    Saudi Arabia - from hidden gems
                                                                    to local cuisine
                                                                    recommendations!
                                                                </p>
                                                                <span className="text-xs text-gray-500 mt-2 block">
                                                                    Today at 2:14 PM
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* User Message */}
                                                    <div className="flex justify-end">
                                                        <div className="max-w-md">
                                                            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl rounded-tr-md p-4 shadow-lg">
                                                                <p>
                                                                    I want to visit Riyadh for 2
                                                                    days. What are the must-see
                                                                    places and best traditional
                                                                    restaurants?
                                                                </p>
                                                                <span className="text-xs text-blue-100 mt-2 block">
                                                                    2:15 PM
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* AI Response */}
                                                    <div className="flex gap-4">
                                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                            <span className="text-lg">🤖</span>
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="bg-gray-50 rounded-2xl rounded-tl-md p-4 shadow-sm">
                                                                <p className="text-gray-800 mb-3">
                                                                    Excellent choice! Here's your
                                                                    personalized 2-day Riyadh
                                                                    experience:
                                                                </p>

                                                                <div className="space-y-3 mb-4">
                                                                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                                                                        <h4 className="font-medium text-gray-900 mb-2">
                                                                            🏙️ Must-Visit Places
                                                                        </h4>
                                                                        <div className="space-y-1 text-sm text-gray-700">
                                                                            <div className="flex items-center gap-2">
                                                                                <span className="text-blue-600">
                                                                                    📍
                                                                                </span>
                                                                                <span>
                                                                                    Kingdom Centre &
                                                                                    Sky Bridge
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex items-center gap-2">
                                                                                <span className="text-orange-600">
                                                                                    🏛️
                                                                                </span>
                                                                                <span>
                                                                                    Masmak Fortress
                                                                                    (Historic)
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex items-center gap-2">
                                                                                <span className="text-purple-600">
                                                                                    🕌
                                                                                </span>
                                                                                <span>
                                                                                    Diriyah Historic
                                                                                    District
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>

                                                                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                                                                        <h4 className="font-medium text-gray-900 mb-2">
                                                                            🍽️ Traditional
                                                                            Restaurants
                                                                        </h4>
                                                                        <div className="space-y-2 text-sm">
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-700">
                                                                                    Al Najdiyah
                                                                                    Village
                                                                                </span>
                                                                                <span className="text-yellow-500">
                                                                                    ⭐ 4.8
                                                                                </span>
                                                                            </div>
                                                                            <div className="flex justify-between items-center">
                                                                                <span className="text-gray-700">
                                                                                    Najd Village
                                                                                    Restaurant
                                                                                </span>
                                                                                <span className="text-yellow-500">
                                                                                    ⭐ 4.7
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <span className="text-xs text-gray-500">
                                                                    2:16 PM
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Typing indicator */}
                                                    <div className="flex gap-4">
                                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                            <span className="text-lg">🤖</span>
                                                        </div>
                                                        <div className="bg-gray-50 rounded-2xl rounded-tl-md p-4 shadow-sm">
                                                            <div className="flex gap-1">
                                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Chat Input */}
                                                <div className="border-t border-gray-200 p-4 bg-white">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex-1 bg-gray-100 rounded-full px-4 py-3 flex items-center gap-3">
                                                            <span className="text-gray-500">
                                                                Ask about destinations, restaurants,
                                                                activities, or local insights...
                                                            </span>
                                                            <div className="flex-1"></div>
                                                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
                                                                <div className="w-4 h-4 border-l-2 border-b-2 border-white transform rotate-45 translate-x-0.5"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating elements */}
                                <div className="absolute -left-16 top-20 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-3 border border-gray-200/50 max-w-xs transform -rotate-1 hover:scale-105 transition-all duration-300">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                            <Star className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 text-sm">
                                                Best Restaurant
                                            </p>
                                            <p className="text-xs text-gray-600">
                                                Al Najdiyah Village
                                            </p>
                                            <div className="flex items-center mt-1">
                                                <Star className="h-3 w-3 text-amber-400 fill-current" />
                                                <span className="text-xs text-gray-500 ml-1">
                                                    4.8 • Traditional
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute -right-16 bottom-20 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 max-w-xs px-3 py-3 transform rotate-1 hover:scale-105 transition-all duration-300">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
                                            <Navigation className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 text-sm">
                                                Smart Route
                                            </p>
                                            <p className="text-xs text-gray-600">
                                                3 stops optimized
                                            </p>
                                            <p className="text-xs text-blue-600 font-medium">
                                                Save 45 min
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Background decorations */}
                                <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-emerald-200 to-teal-200 rounded-full opacity-20 blur-2xl"></div>
                                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-orange-200 to-red-200 rounded-full opacity-30 blur-xl"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
