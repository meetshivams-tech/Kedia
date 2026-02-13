import React, { useState } from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'Modern Minimalist Apartment',
    category: 'Residential',
    location: 'Rohini, Delhi',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
    year: '2023'
  },
  {
    id: '2',
    title: 'Luxury Villa Renovation',
    category: 'Residential',
    location: 'Gurgaon',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    year: '2023'
  },
  {
    id: '3',
    title: 'Tech Startup Office',
    category: 'Commercial',
    location: 'Noida',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    year: '2022'
  },
  {
    id: '4',
    title: 'Contemporary Kitchen',
    category: 'Residential',
    location: 'Pitampura, Delhi',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop',
    year: '2023'
  },
  {
    id: '5',
    title: 'Boutique Coffee Shop',
    category: 'Commercial',
    location: 'South Delhi',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
    year: '2022'
  },
  {
    id: '6',
    title: 'Master Bedroom Suite',
    category: 'Residential',
    location: 'Model Town, Delhi',
    image: 'https://images.unsplash.com/photo-1616594039964-40891a909d99?q=80&w=1200&auto=format&fit=crop',
    year: '2023'
  }
];

export const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-8">Our Portfolio</h1>
        
        {/* Filters */}
        <div className="flex space-x-6 border-b border-gray-200 pb-4 mb-10 overflow-x-auto">
          {['All', 'Residential', 'Commercial'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category as any)}
              className={`text-sm font-medium uppercase tracking-widest pb-4 -mb-4 transition-colors whitespace-nowrap ${
                filter === category 
                  ? 'text-primary border-b-2 border-primary' 
                  : 'text-gray-500 hover:text-dark'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 mb-4">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-serif font-medium text-dark group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-sm text-gray-500">{project.location}</p>
                </div>
                <span className="text-xs font-bold border border-gray-200 px-2 py-1 text-gray-500">{project.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};