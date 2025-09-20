import React from 'react';

export function TrustSection() {
  const partners = [
    { name: "Saudi Tourism Authority", logo: "🇸🇦" },
    { name: "Visit Saudi", logo: "✈️" },
    { name: "NEOM", logo: "🏙️" },
    { name: "AlUla", logo: "🏛️" },
    { name: "Red Sea Global", logo: "🌊" },
    { name: "Diriyah Gate", logo: "🕌" }
  ];

  return (
    <section className="py-16 bg-gray-50 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-muted-foreground text-sm uppercase tracking-wide font-medium">
            Trusted by leading Saudi tourism partners
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="flex flex-col items-center space-y-2 opacity-70 hover:opacity-100 transition-opacity duration-300"
            >
              <div className="text-3xl">{partner.logo}</div>
              <span className="text-xs text-muted-foreground font-medium text-center">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <p className="text-muted-foreground text-sm">
            Join 50,000+ travelers exploring Saudi Arabia with confidence
          </p>
        </div>
      </div>
    </section>
  );
}