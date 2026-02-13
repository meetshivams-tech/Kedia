import React from 'react';
import { Home, Briefcase, Box, Layout, Settings, PenTool } from 'lucide-react';

const ServiceDetail: React.FC<{ title: string; desc: string; icon: React.ReactNode; items: string[] }> = ({ title, desc, icon, items }) => (
  <div className="bg-white border border-gray-100 p-8 hover:shadow-lg transition-shadow duration-300">
    <div className="text-primary mb-6">{icon}</div>
    <h3 className="text-2xl font-serif font-bold text-dark mb-4">{title}</h3>
    <p className="text-gray-600 mb-6">{desc}</p>
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-center text-sm text-gray-500">
          <span className="w-1.5 h-1.5 bg-secondary rounded-full mr-2"></span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export const ServicesPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6">Our Services</h1>
          <p className="text-gray-600 text-lg">
            We offer a comprehensive suite of interior design and manufacturing services to bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceDetail 
            title="Residential Interiors"
            desc="Creating warm, functional, and luxurious homes tailored to your family's needs."
            icon={<Home size={40} strokeWidth={1} />}
            items={['Living Rooms', 'Modular Kitchens', 'Master Bedrooms', 'Kids Rooms', 'Wardrobes']}
          />
          <ServiceDetail 
            title="Commercial Interiors"
            desc="Designing productive and inspiring workspaces, retail stores, and commercial establishments."
            icon={<Briefcase size={40} strokeWidth={1} />}
            items={['Corporate Offices', 'Retail Showrooms', 'Cafes & Restaurants', 'Clinics', 'Boutique Studios']}
          />
          <ServiceDetail 
            title="Furniture Manufacturing"
            desc="Bespoke furniture crafted in our own unit to ensure perfect fit and premium quality."
            icon={<Box size={40} strokeWidth={1} />}
            items={['Sofas & Armchairs', 'Dining Tables', 'Beds & Headboards', 'Custom Cabinetry', 'Accent Pieces']}
          />
          <ServiceDetail 
            title="Concept & Planning"
            desc="Strategic space planning to optimize flow and functionality before design begins."
            icon={<Layout size={40} strokeWidth={1} />}
            items={['Space Optimization', 'Layout Planning', 'Traffic Flow Analysis', 'Structural Changes', 'Vaastu Compliance']}
          />
          <ServiceDetail 
            title="Project Execution"
            desc="End-to-end project management ensuring timely delivery and budget adherence."
            icon={<Settings size={40} strokeWidth={1} />}
            items={['Turnkey Solutions', 'Vendor Management', 'Site Supervision', 'Quality Checks', 'Installation']}
          />
          <ServiceDetail 
            title="3D Visualization"
            desc="High-quality renderings to help you visualize the final outcome before we start."
            icon={<PenTool size={40} strokeWidth={1} />}
            items={['3D Modeling', 'Photorealistic Renders', 'Material Selection', 'Lighting Design', 'Virtual Walkthroughs']}
          />
        </div>
      </div>
    </div>
  );
};