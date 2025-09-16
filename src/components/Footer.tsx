import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import Button from './ui/Button';

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Invitation request:', formData);
  };

  return (
    <footer className="relative py-20 px-6">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-900/80 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          {/* Brand Section */}
          <div>
            <h2 className="text-4xl md:text-5xl font-light mb-6 bg-gradient-to-r from-white to-amber-400 bg-clip-text text-transparent">
              BILUXR
            </h2>
            <p className="text-xl text-gray-400 font-light leading-relaxed mb-8 max-w-lg">
              The world's most advanced concierge and black card brand. Access redefined for the discerning few.
            </p>
            
            <div className="flex space-x-6">
              <a
                href="https://crunchbase.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-amber-400 transition-colors duration-300 group"
              >
                <ExternalLink size={20} className="group-hover:scale-110 transition-transform duration-300" />
                <span>Crunchbase</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-amber-400 transition-colors duration-300 group"
              >
                <ExternalLink size={20} className="group-hover:scale-110 transition-transform duration-300" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Invite-Only Contact Form */}
          <div>
            <h3 className="text-2xl font-light mb-2 text-white">Request Invitation</h3>
            <p className="text-gray-400 mb-6">Join the exclusive circle of global operators</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none transition-colors duration-300"
                  required
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none transition-colors duration-300"
                  required
                />
              </div>
              
              <input
                type="text"
                placeholder="Company / Title"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none transition-colors duration-300"
              />
              
              <textarea
                rows={4}
                placeholder="Tell us about your luxury requirements"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-black/50 border border-gray-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-amber-400/50 focus:outline-none transition-colors duration-300 resize-none"
                required
              />
              
              <Button type="submit" variant="primary" className="w-full">
                Submit Invitation Request
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="pt-8 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>&copy; 2025 Biluxr. All rights reserved. Invite only.</p>
            <p className="mt-2 md:mt-0">Luxury redefined for the modern elite.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;