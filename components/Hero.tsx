import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { Star } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-slow-zoom"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop")',
          filter: 'brightness(0.6)'
        }}
      ></div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-fade-in-up">
          <div className="flex items-center space-x-2 text-primary mb-6">
            <Star className="fill-current" size={16} />
            <Star className="fill-current" size={16} />
            <Star className="fill-current" size={16} />
            <Star className="fill-current" size={16} />
            <Star className="fill-current" size={16} />
            <span className="text-white text-sm font-medium tracking-wide ml-2">4.9 Google Rating</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
            Creating Timeless <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-white">
              Spaces in Delhi
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl font-light leading-relaxed">
            Luxury Residential & Commercial Interiors tailored to your lifestyle and budget. Experience craftsmanship that speaks for itself.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact">
              <Button variant="primary" className="w-full sm:w-auto text-base px-8 py-4 rounded-none">
                Book Free Consultation
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" className="w-full sm:w-auto text-base px-8 py-4 rounded-none border-white text-white hover:bg-white hover:text-dark">
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};