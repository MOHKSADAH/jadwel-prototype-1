import React from 'react';
import {
    Calendar,
    Map,
    Bot,
    Clock,
    Users,
    Utensils,
    Camera,
    Star,
    Zap,
    Globe,
    Shield,
} from 'lucide-react';

const features = [
    {
        icon: Calendar,
        title: 'Personalized Day Trips',
        description:
            'Plan the perfect day in any Saudi city with AI-powered recommendations for restaurants, attractions, and activities tailored to your preferences.',
        color: 'bg-blue-50 text-blue-700',
        highlights: ['Smart daily planning', 'Restaurant recommendations', 'Curated experiences'],
    },
    {
        icon: Map,
        title: 'Multi-Day Adventures',
        description:
            'Discover Saudi Arabia through comprehensive multi-day journeys with detailed itineraries and optimized routes across regions.',
        color: 'bg-slate-50 text-slate-700',
        highlights: ['Optimized routes', 'Detailed itineraries', 'Cross-region travel'],
    },
    {
        icon: Bot,
        title: 'Advanced AI Assistant',
        description:
            'Natural language processing technology understands your preferences and delivers personalized recommendations that match your travel style.',
        color: 'bg-amber-50 text-amber-700',
        highlights: [
            'Natural language understanding',
            'Personalized suggestions',
            'Learning preferences',
        ],
    },
];

const stats = [
    { icon: Users, value: '50+', label: 'Saudi Cities' },
    { icon: Utensils, value: '1000+', label: 'Premium Restaurants' },
    { icon: Camera, value: '500+', label: 'Tourist Attractions' },
    { icon: Star, value: '4.9', label: 'User Rating' },
];

export function FeaturesSection() {
    return (
        <section id="features" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-blue-50 rounded-full px-6 py-3 shadow-sm border border-blue-200 mb-6">
                        <Zap className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-700">Powerful Features</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                        Everything You Need to
                        <span className="block text-blue-600">Explore Saudi Arabia</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Discover the Kingdom's hidden gems with our intelligent travel platform
                        designed for modern explorers.
                    </p>
                </div>

                {/* Main Features */}
                <div className="grid lg:grid-cols-3 gap-8 mb-16">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-200"
                        >
                            <div
                                className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                            >
                                <feature.icon className="h-8 w-8" />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {feature.description}
                            </p>

                            <ul className="space-y-3">
                                {feature.highlights.map((highlight, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center text-sm text-gray-600"
                                    >
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                                        {highlight}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200/50 mb-20">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            Trusted by Travelers
                        </h3>
                        <p className="text-gray-600">
                            Join thousands who have discovered Saudi Arabia with us
                        </p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center group">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-gray-200">
                                    <stat.icon className="h-7 w-7 text-blue-600" />
                                </div>
                                <div className="text-3xl font-bold text-gray-900 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-600 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How it Works */}
                <div className="bg-slate-800 rounded-3xl p-12 text-white">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl lg:text-4xl font-bold mb-4">How It Works</h3>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                            Three simple steps to plan your perfect Saudi Arabia adventure
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center group">
                            <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                                1
                            </div>
                            <h4 className="text-xl font-bold mb-3">Choose Your Destination</h4>
                            <p className="text-slate-300 leading-relaxed">
                                Select the region or city you want to visit from our interactive map
                                of Saudi Arabia
                            </p>
                        </div>

                        <div className="text-center group">
                            <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                                2
                            </div>
                            <h4 className="text-xl font-bold mb-3">Tell Us Your Preferences</h4>
                            <p className="text-slate-300 leading-relaxed">
                                Share your interests and travel style using natural language - our
                                AI understands what you want
                            </p>
                        </div>

                        <div className="text-center group">
                            <div className="w-20 h-20 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                                3
                            </div>
                            <h4 className="text-xl font-bold mb-3">Get Your Perfect Plan</h4>
                            <p className="text-slate-300 leading-relaxed">
                                Receive a detailed itinerary with the best restaurants, attractions,
                                and activities for your journey
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
