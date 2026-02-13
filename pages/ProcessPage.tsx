import React from 'react';
import { MessageSquare, PenTool, Calculator, Hammer, Key } from 'lucide-react';

const ProcessStep: React.FC<{ number: string; title: string; desc: string; icon: React.ReactNode }> = ({ number, title, desc, icon }) => (
  <div className="flex flex-col items-center text-center p-6 relative z-10">
    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
      {icon}
    </div>
    <h3 className="text-xl font-serif font-bold text-dark mb-3">{title}</h3>
    <p className="text-gray-600 text-sm max-w-xs">{desc}</p>
    <span className="absolute -top-4 -right-4 text-6xl font-serif text-gray-100 -z-10 font-bold opacity-50">{number}</span>
  </div>
);

export const ProcessPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6">How We Work</h1>
          <p className="text-gray-600 text-lg">
            A seamless, transparent journey from concept to handover. We handle everything so you don't have to.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-14 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <ProcessStep 
              number="01" 
              title="Consultation" 
              desc="We meet to understand your vision, requirements, and budget." 
              icon={<MessageSquare size={24} />}
            />
            <ProcessStep 
              number="02" 
              title="Concept" 
              desc="Our designers create 2D layouts and 3D visualizations for approval." 
              icon={<PenTool size={24} />}
            />
            <ProcessStep 
              number="03" 
              title="Budgeting" 
              desc="Detailed BOQ tailored to your selected materials and finishes." 
              icon={<Calculator size={24} />}
            />
            <ProcessStep 
              number="04" 
              title="Execution" 
              desc="Manufacturing and on-site work begins with strict supervision." 
              icon={<Hammer size={24} />}
            />
            <ProcessStep 
              number="05" 
              title="Handover" 
              desc="Final styling, deep cleaning, and handing over your dream space." 
              icon={<Key size={24} />}
            />
          </div>
        </div>

        {/* Manufacturing Highlight */}
        <div className="mt-24 bg-dark text-white p-12 lg:p-16 rounded-sm overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Our Manufacturing Advantage</h2>
              <p className="text-gray-400 mb-6">
                Unlike many designers who outsource, Kedia Interiors operates its own state-of-the-art manufacturing unit. This allows us to:
              </p>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-300">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Ensure superior material quality
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Customize dimensions to the millimeter
                </li>
                <li className="flex items-center text-gray-300">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Deliver faster than market standards
                </li>
              </ul>
            </div>
            <div className="h-64 lg:h-80 bg-gray-800 rounded-sm overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop" 
                alt="Manufacturing Workshop" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};