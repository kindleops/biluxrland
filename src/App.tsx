import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Vision from './components/Vision';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <Hero />
      <Features />
      <Vision />
      <Footer />
    </div>
  );
}

export default App;