import React from 'react';
import { HeroSection } from './components/HeroSection';
import { CardsSection } from './components/CardsSection';
import { CarouselSection } from './components/CarouselSection';
import { FeaturesSection } from './components/FeaturesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { StatsSection } from './components/StatsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { LoadersDemo } from './components/LoaderAnimations';
import { ScrollAnimations } from './components/ScrollAnimations';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* 01_Hero */}
      <HeroSection />
      
      {/* 02_Cards */}
      <CardsSection />
      
      {/* 03_Carousel */}
      <CarouselSection />
      
      {/* 04_Features */}
      <FeaturesSection />
      
      {/* 05_Testimonials */}
      <TestimonialsSection />
      
      {/* 06_Stats_Graph */}
      <StatsSection />
      
      {/* 07_Showcase */}
      <PortfolioSection />
      
      {/* 08_Loader */}
      <LoadersDemo />
      
      {/* 09_Scroll_PopUp */}
      <ScrollAnimations />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's build something amazing together. Contact us to discuss your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-4 rounded-xl font-medium hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl">
              Start Your Project
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-medium hover:bg-white/10 transition-all duration-200">
              Schedule a Call
            </button>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-700">
            <p className="text-gray-400">
              © 2025 Modern Design Agency. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}