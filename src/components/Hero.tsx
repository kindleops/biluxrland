import React, { useEffect, useState } from 'react';
import { Plane, Anchor, Building2 } from 'lucide-react';
import Button from './ui/Button';

const Hero = () => {
  const [currentBg, setCurrentBg] = useState(0);
  
  const backgrounds = [
    { icon: Plane, name: 'jet' },
    { icon: Anchor, name: 'yacht' },
    { icon: Building2, name: 'skyline' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Overlays */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 transition-opacity duration-2000 ${currentBg === 0 ? 'opacity-30' : 'opacity-0'} bg-gradient-to-br from-amber-900/20 via-black to-slate-900`} />
        <div className={`absolute inset-0 transition-opacity duration-2000 ${currentBg === 1 ? 'opacity-30' : 'opacity-0'} bg-gradient-to-br from-blue-900/20 via-black to-slate-800`} />
        <div className={`absolute inset-0 transition-opacity duration-2000 ${currentBg === 2 ? 'opacity-30' : 'opacity-0'} bg-gradient-to-br from-purple-900/20 via-black to-gray-900`} />
      </div>

      {/* Animated Background Icons */}
      <div className="absolute inset-0 flex items-center justify-center">
        {backgrounds.map((bg, index) => (
          <div
            key={index}
            className={`absolute transition-all duration-2000 ${
              currentBg === index 
                ? 'opacity-10 scale-100 rotate-0' 
                : 'opacity-0 scale-110 rotate-12'
            }`}
          >
            <bg.icon size={400} className="text-amber-400/30" />
          </div>
        ))}
      </div>

      {/* Floating Card Animation */}
      <div className="absolute right-1/4 top-1/2 transform -translate-y-1/2">
        <div className="relative">
          <div className="w-80 h-48 bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-2xl shadow-2xl transform rotate-12 animate-float border border-amber-400/20">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent rounded-2xl" />
            <div className="p-6 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <h3 className="text-amber-400 text-xl font-bold tracking-wider">BILUXR</h3>
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full" />
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-2">BLACK CARD</p>
                <p className="text-white text-lg font-light tracking-widest">•••• •••• •••• ••••</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-light mb-6 bg-gradient-to-r from-white via-amber-100 to-amber-400 bg-clip-text text-transparent leading-tight">
          Access the World<br />
          <span className="font-thin">Reserved for the Few</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed mb-12 max-w-3xl mx-auto">
          Biluxr Black Card unlocks global concierge, elite experiences, and private access to the world's most exclusive opportunities.
        </p>

        <Button variant="primary" size="lg" className="animate-pulse-gold">
          Request Invitation
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-px h-16 bg-gradient-to-b from-amber-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default Hero;