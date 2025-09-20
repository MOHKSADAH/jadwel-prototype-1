import React from 'react';
import { MapPin, Clock, Users, Star, Shield, Zap } from 'lucide-react';

export function WhyChooseUsSection() {
  const stats = [
    {
      icon: MapPin,
      number: "200+",
      label: "Destinations",
      description: "Curated locations across all regions"
    },
    {
      icon: Users,
      number: "50K+",
      label: "Happy Travelers",
      description: "Satisfied customers and growing"
    },
    {
      icon: Star,
      number: "4.9/5",
      label: "Rating",
      description: "Average customer satisfaction"
    },
    {
      icon: Clock,
      number: "24/7",
      label: "Support",
      description: "Round-the-clock assistance"
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "All trips are planned with safety as our top priority, following local guidelines and regulations."
    },
    {
      icon: Zap,
      title: "AI-Powered Recommendations",
      description: "Get personalized restaurant and activity suggestions based on your preferences and travel style."
    },
    {
      icon: MapPin,
      title: "Local Expertise",
      description: "Our recommendations come from local experts who know Saudi Arabia's hidden gems and best experiences."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Saudi Journey?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience Saudi Arabia like never before with our comprehensive travel platform designed for modern explorers.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center group-hover:bg-emerald-200 transition-colors duration-300">
                  <stat.icon className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</div>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}