import React from 'react';
import { Check } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6">About Kedia Interiors</h1>
        <p className="text-gray-600 max-w-3xl text-lg leading-relaxed">
          Founded on the principles of integrity, craftsmanship, and personalized design, Kedia Interiors has established itself as a premier interior design firm in Delhi NCR.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop" 
              alt="Office Studio" 
              className="w-full h-auto shadow-xl"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-serif mb-6 text-dark">The Founder's Vision</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Led by Nikita, Kedia Interiors was born from a passion to bridge the gap between high-end luxury design and practical, budget-conscious execution. We understand that a home or office is a significant investment, and our goal is to maximize the value you get from every square foot.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              What sets us apart is our end-to-end capability. We don't just design; we manufacture. Our in-house production unit ensures that the custom furniture we design is built to exact specifications, quality standards, and timelines.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="bg-secondary/30 p-1 rounded-full"><Check size={16} className="text-primary" /></div>
                <span className="text-sm font-medium">10+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-secondary/30 p-1 rounded-full"><Check size={16} className="text-primary" /></div>
                <span className="text-sm font-medium">In-House Manufacturing</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-secondary/30 p-1 rounded-full"><Check size={16} className="text-primary" /></div>
                <span className="text-sm font-medium">Pan-India Execution</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-secondary/30 p-1 rounded-full"><Check size={16} className="text-primary" /></div>
                <span className="text-sm font-medium">4.9 Star Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="bg-light p-12 lg:p-20 text-center mb-20">
          <h2 className="text-3xl font-serif mb-8 text-dark">Our Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-4 text-primary">Transparency</h3>
              <p className="text-gray-600 text-sm">We provide detailed BOQs (Bill of Quantities) at the start. No hidden costs, no surprises during execution.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-primary">Customization</h3>
              <p className="text-gray-600 text-sm">Every space is unique. We tailor our designs to fit your lifestyle, aesthetic preferences, and functional needs.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-primary">Quality</h3>
              <p className="text-gray-600 text-sm">With our own manufacturing unit, we maintain strict quality control over materials and finishes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};