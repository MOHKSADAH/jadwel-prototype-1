import React from 'react';
import { Star, Quote } from 'lucide-react';

export function ReviewsSection() {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Travel Blogger",
      avatar: "👩‍💼",
      rating: 5,
      text: "Saudi Journey made exploring Saudi Arabia incredibly easy. The AI recommendations for restaurants were spot-on, and the multi-day trips were perfectly planned. Highly recommend!",
      trip: "Riyadh to AlUla Adventure"
    },
    {
      name: "Ahmed Al-Rashid",
      role: "Business Executive",
      avatar: "👨‍💼",
      rating: 5,
      text: "As a frequent traveler, I was impressed by the local insights and hidden gems this app revealed. The interactive map feature helped me discover places I never knew existed.",
      trip: "Eastern Province Explorer"
    },
    {
      name: "Emily Chen",
      role: "Adventure Seeker",
      avatar: "👩‍🎓",
      rating: 5,
      text: "The one-day city trips feature is fantastic! Perfect for weekend getaways. The app's suggestions for activities and dining made every trip memorable and authentic.",
      trip: "Jeddah Day Trip"
    },
    {
      name: "Mohammed Hassan",
      role: "Local Guide",
      avatar: "👨‍🏫",
      rating: 5,
      text: "Even as someone who knows Saudi Arabia well, this app surprised me with new recommendations. The way it combines technology with local knowledge is impressive.",
      trip: "Central Region Discovery"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real experiences from real travelers who discovered Saudi Arabia with Saudi Journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 relative">
              <div className="absolute top-4 right-4">
                <Quote className="w-6 h-6 text-emerald-200" />
              </div>
              
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-3">{review.avatar}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{review.name}</h3>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed text-sm">
                "{review.text}"
              </p>

              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-emerald-600 font-medium">
                  {review.trip}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            <span className="font-semibold text-gray-900">4.9/5</span> average rating from <span className="font-semibold text-gray-900">2,500+</span> reviews
          </p>
        </div>
      </div>
    </section>
  );
}