import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Élégance Boutique</h3>
          <p className="text-gray-400 mb-4">
            Timeless fashion and sophisticated style for the modern individual.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Shop Section */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Shop</h3>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            New Arrivals
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Women's Collection
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Men's Collection
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Accessories
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Sale
          </a>
        </div>

        {/* Company Section */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Company</h3>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            About Us
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Our Story
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Careers
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Sustainability
          </a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">
            Contact
          </a>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Contact</h3>
          <div className="flex items-start mb-3">
            <MapPin className="w-5 h-5 text-gray-400 mr-2 mt-1 flex-shrink-0" />
            <span className="text-gray-400">
              123 Fashion Avenue<br />
              Paris, France 75001
            </span>
          </div>
          <div className="flex items-center mb-3">
            <Phone className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" />
            <span className="text-gray-400">+33 1 23 45 67 89</span>
          </div>
          <div className="flex items-center mb-3">
            <Mail className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" />
            <span className="text-gray-400">hello@elegance.com</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center text-gray-500 mb-4 md:mb-0">
            © 2024 Élégance Boutique. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
