import React from 'react';

const Vision = () => {
  const luxuryHubs = [
    { city: 'Dubai', x: '75%', y: '40%' },
    { city: 'Miami', x: '25%', y: '45%' },
    { city: 'Los Angeles', x: '15%', y: '35%' },
    { city: 'London', x: '50%', y: '25%' },
    { city: 'Singapore', x: '80%', y: '60%' }
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light mb-8 bg-gradient-to-r from-white to-amber-400 bg-clip-text text-transparent">
            Global Presence
          </h2>
          <p className="text-3xl md:text-4xl font-thin text-gray-300 mb-4">
            Luxury isn't a service.
          </p>
          <p className="text-3xl md:text-4xl font-light text-amber-400">
            It's a system.
          </p>
        </div>

        {/* Animated Globe */}
        <div className="relative max-w-4xl mx-auto h-96 mb-16">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-800/30 via-black/50 to-gray-900/30 backdrop-blur-sm border border-gray-700/30" />
          
          {/* Globe Grid Lines */}
          <div className="absolute inset-0 rounded-full border-2 border-gray-600/20" />
          <div className="absolute inset-4 rounded-full border border-gray-600/10" />
          <div className="absolute inset-8 rounded-full border border-gray-600/10" />
          
          {/* Luxury Hub Markers */}
          {luxuryHubs.map((hub, index) => (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
              style={{ left: hub.x, top: hub.y }}
            >
              <div className="relative">
                <div className="w-4 h-4 bg-amber-400 rounded-full animate-pulse shadow-lg shadow-amber-400/50" />
                <div className="absolute inset-0 w-4 h-4 bg-amber-400 rounded-full animate-ping opacity-30" />
                
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-black/90 border border-amber-400/30 rounded-lg px-3 py-1 whitespace-nowrap">
                    <p className="text-amber-400 text-sm font-light">{hub.city}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Connecting Lines Animation */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(251, 191, 36)" stopOpacity="0" />
                <stop offset="50%" stopColor="rgb(251, 191, 36)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="rgb(251, 191, 36)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 25 45 Q 50 20 75 40 Q 80 50 80 60 Q 60 50 50 25 Q 30 30 15 35"
              stroke="url(#connectionGrad)"
              strokeWidth="0.5"
              fill="none"
              className="animate-pulse"
            />
          </svg>
        </div>

        <div className="text-center">
          <p className="text-lg text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
            From Dubai's golden skylines to Miami's exclusive shores, our global network ensures you're never more than a moment away from extraordinary.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Vision;