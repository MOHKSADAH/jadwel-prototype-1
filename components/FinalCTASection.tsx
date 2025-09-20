import React from 'react';
import { ArrowRight, Download, Smartphone } from 'lucide-react';

export function FinalCTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-700 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-white/10 rounded-full blur-2xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Smartphone className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Explore Saudi Arabia?
          </h2>
          
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of travelers discovering the Kingdom's hidden gems. Download Saudi Journey today and start your adventure with AI-powered recommendations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="bg-white text-emerald-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2 text-lg shadow-lg">
              <Download className="w-5 h-5" />
              Download Free App
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-700 transition-colors duration-200 flex items-center gap-2 text-lg">
              Start Planning Trip
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-white">Free</div>
              <div className="text-emerald-100">Download & Basic Features</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-emerald-100">Customer Support</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-white">200+</div>
              <div className="text-emerald-100">Curated Destinations</div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-emerald-500/30">
            <p className="text-emerald-100 text-sm">
              🇸🇦 Proudly supporting Saudi Vision 2030 • Trusted by 50,000+ travelers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}