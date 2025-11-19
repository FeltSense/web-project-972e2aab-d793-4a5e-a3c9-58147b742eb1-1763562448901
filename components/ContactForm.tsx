'use client'
import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      setStatus('sending');
      await fetch('https://deep-api-server-2moiw.kinsta.app/api/form-submissions', {
        method: 'POST',
        body: formData
      });
      setStatus('success');
      e.currentTarget.reset();
    } catch (error) {
      setStatus('error');
    }
  };
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-lg text-gray-600">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
            <input 
              type="text"
              id="name"
              name="name" 
              required 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all outline-none" 
              placeholder="Your name" 
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
            <input 
              type="email"
              id="email"
              name="email" 
              required 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all outline-none" 
              placeholder="your.email@example.com" 
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">Phone Number</label>
            <input 
              type="tel"
              id="phone"
              name="phone" 
              required 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all outline-none" 
              placeholder="+1 (555) 000-0000" 
            />
          </div>
          
          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">Message</label>
            <textarea 
              id="message"
              name="message" 
              required 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all outline-none resize-none" 
              rows={6} 
              placeholder="Tell us how we can help you..."
            ></textarea>
          </div>
          
          <button 
            type="submit"
            disabled={status === 'sending'}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          
          {status === 'success' && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 text-center font-medium">Thank you! Your message has been sent successfully.</p>
            </div>
          )}
          
          {status === 'error' && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-center font-medium">Something went wrong. Please try again.</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
