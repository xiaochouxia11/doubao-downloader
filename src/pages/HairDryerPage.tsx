
import React from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import ProductFeatures from '../components/ProductFeatures';

const HairDryerPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HeroSection />
        <ProductFeatures />
      </main>
      <footer className="py-12 px-6 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold tracking-tight text-gray-900 mb-4">
            AURA
          </div>
          <p className="text-gray-500 text-sm">
            © 2025 AURA. 保留所有权利。
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HairDryerPage;
