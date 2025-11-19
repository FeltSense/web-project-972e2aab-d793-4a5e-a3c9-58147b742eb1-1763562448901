import React from 'react';
import { Sparkles, Crown, Star, Award } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'Seasonal Collection Showcase',
      description: 'Discover our curated seasonal collections featuring the latest trends and timeless pieces. Each collection is carefully designed with a hero section highlighting statement pieces that define the season\'s elegance.',
      features: ['New arrivals weekly', 'Exclusive preview access', 'Trend highlights']
    },
    {
      icon: Crown,
      title: 'Product Categories & Filtering',
      description: 'Navigate our extensive catalog with advanced filtering options across women\'s wear, accessories, shoes, and bags. Find your perfect piece with precision search by size, color, style, and price range.',
      features: ['Smart search filters', 'Category organization', 'Quick view options']
    },
    {
      icon: Star,
      title: 'Designer Collections & Lookbook',
      description: 'Explore featured designer collections and our curated lookbook gallery. Get inspired by complete outfit ensembles, styling ideas, and exclusive collaborations with renowned fashion designers.',
      features: ['Designer spotlights', 'Lookbook inspiration', 'Styled ensembles']
    },
    {
      icon: Award,
      title: 'Personalized Style Guide',
      description: 'Access comprehensive size guides, expert styling tips, and personalized recommendations tailored to your preferences. Our style advisors help you find pieces that complement your unique aesthetic.',
      features: ['Interactive size guide', 'Styling consultation', 'Personal recommendations']
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience luxury fashion with our comprehensive suite of services designed to elevate your shopping experience and personal style.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
              >
                {/* Icon */}
                <div className="bg-amber-50 p-3 rounded-lg w-fit mb-6">
                  <Icon className="w-8 h-8 text-amber-600" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-300">
              Explore Collections
            </button>
            <button className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300">
              Book Style Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}