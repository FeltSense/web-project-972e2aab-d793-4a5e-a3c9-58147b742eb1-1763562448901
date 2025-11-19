import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sophie Laurent",
      role: "Fashion Editor",
      image: "https://i.pravatar.cc/150?img=47",
      rating: 5,
      quote: "Élégance Boutique has transformed my wardrobe entirely. Every piece is carefully curated and exudes timeless sophistication. The quality and attention to detail are unmatched."
    },
    {
      id: 2,
      name: "Isabella Chen",
      role: "Creative Director",
      image: "https://i.pravatar.cc/150?img=44",
      rating: 5,
      quote: "I've never experienced such personalized service. The styling consultations are exceptional, and each garment feels like it was made just for me. Truly a luxury shopping experience."
    },
    {
      id: 3,
      name: "Victoria Beaumont",
      role: "Entrepreneur",
      image: "https://i.pravatar.cc/150?img=32",
      rating: 5,
      quote: "From elegant evening wear to sophisticated business attire, Élégance Boutique is my go-to destination. The exclusive collections and impeccable craftsmanship speak for themselves."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what our discerning clientele says about their experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-gray-300" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <svg
                    key={index}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 italic mb-8 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-gray-100"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Join our exclusive community of satisfied clients
          </p>
          <button className="bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors duration-300 font-semibold">
            Book Your Styling Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;