import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Button } from '../components/Button';
import { ArrowRight, Home as HomeIcon, Briefcase, PenTool, CheckCircle, LayoutTemplate, Box } from 'lucide-react';

const ServiceCard: React.FC<{ title: string; icon: React.ReactNode }> = ({ title, icon }) => (
  <div className="bg-light p-8 border border-transparent hover:border-secondary transition-all duration-300 group cursor-pointer h-full flex flex-col items-start justify-between">
    <div className="mb-6 text-dark group-hover:text-primary transition-colors">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-serif font-semibold mb-2 text-dark">{title}</h3>
      <p className="text-sm text-gray-500 mb-4">Customized design solutions delivered with precision.</p>
      <span className="text-xs font-bold text-primary tracking-widest uppercase flex items-center group-hover:translate-x-2 transition-transform">
        Explore <ArrowRight size={12} className="ml-2" />
      </span>
    </div>
  </div>
);

const ProjectCard: React.FC<{ title: string; location: string; image: string }> = ({ title, location, image }) => (
  <div className="group relative overflow-hidden cursor-pointer">
    <div className="aspect-[4/5] overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
      />
    </div>
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
      <h3 className="text-white text-2xl font-serif mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{title}</h3>
      <p className="text-secondary text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{location}</p>
    </div>
  </div>
);

export const Home: React.FC = () => {
  return (
    <div className="w-full">
      <Hero />

      {/* About Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] bg-gray-200 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop" 
                  alt="Elegant Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-secondary p-8 hidden md:block max-w-xs">
                <p className="text-dark font-serif text-3xl font-bold mb-1">100+</p>
                <p className="text-dark text-sm tracking-wide uppercase">Projects Delivered Successfully</p>
              </div>
            </div>
            
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2 block">About Us</span>
              <h2 className="text-4xl lg:text-5xl font-serif text-dark mb-8 leading-tight">Redefining Spaces with Elegance & Utility</h2>
              <div className="space-y-6 text-gray-600 font-light mb-10">
                <p>
                  At Kedia Interiors, we believe your space should be a reflection of who you are. Based in Rohini, Delhi, we specialize in creating luxury residential and commercial interiors that are as functional as they are beautiful.
                </p>
                <p>
                  Unlike others, we own our manufacturing unit, ensuring every piece of furniture is crafted to perfection with complete transparency on materials and budget.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-start">
                   <div className="bg-light p-2 mr-4 text-primary"><CheckCircle size={20} /></div>
                   <div>
                     <h4 className="font-bold text-dark text-sm">In-House Production</h4>
                     <p className="text-xs text-gray-500 mt-1">Quality control guaranteed</p>
                   </div>
                </div>
                <div className="flex items-start">
                   <div className="bg-light p-2 mr-4 text-primary"><CheckCircle size={20} /></div>
                   <div>
                     <h4 className="font-bold text-dark text-sm">Transparent Pricing</h4>
                     <p className="text-xs text-gray-500 mt-1">No hidden costs</p>
                   </div>
                </div>
              </div>

              <Link to="/about">
                <Button variant="primary" className="rounded-none">More About Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif text-dark mb-4">Our Expertise</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Comprehensive interior design solutions customized for every requirement.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard title="Residential Interiors" icon={<HomeIcon size={32} strokeWidth={1.5} />} />
            <ServiceCard title="Commercial Spaces" icon={<Briefcase size={32} strokeWidth={1.5} />} />
            <ServiceCard title="Furniture Manufacturing" icon={<Box size={32} strokeWidth={1.5} />} />
            <ServiceCard title="Space Planning" icon={<LayoutTemplate size={32} strokeWidth={1.5} />} />
            <ServiceCard title="2D & 3D Visualization" icon={<PenTool size={32} strokeWidth={1.5} />} />
            <ServiceCard title="Turnkey Projects" icon={<CheckCircle size={32} strokeWidth={1.5} />} />
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-between items-end">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2 block">Portfolio</span>
            <h2 className="text-4xl font-serif text-dark">Selected Works</h2>
          </div>
          <Link to="/portfolio" className="hidden md:block">
            <Button variant="ghost" className="text-dark hover:bg-light">View All Projects <ArrowRight size={16} className="ml-2" /></Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ProjectCard 
            title="Modern Apartment" 
            location="Rohini, Delhi" 
            image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop" 
          />
          <ProjectCard 
            title="The Luxe Villa" 
            location="Gurgaon, NCR" 
            image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop" 
          />
          <ProjectCard 
            title="Minimalist Office" 
            location="Noida, NCR" 
            image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" 
          />
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link to="/portfolio">
            <Button variant="outline" fullWidth>View All Projects</Button>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center text-primary mb-6">
             {[...Array(5)].map((_,i) => <StarIcon key={i} />)}
          </div>
          <h2 className="text-2xl md:text-4xl font-serif italic text-dark mb-8 leading-relaxed">
            "Kedia Interiors transformed our vision into reality. The team's attention to detail, especially the custom furniture, was outstanding. Highly recommended for anyone looking for premium work in Delhi."
          </h2>
          <div>
            <p className="font-bold text-dark text-lg">Shikha Sharma</p>
            <p className="text-gray-500 text-sm">Residential Client, Delhi</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-serif mb-6">Ready to Design Your Dream Space?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg">
            Book a free consultation today and let's discuss how we can bring your ideas to life within your budget.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button className="bg-white text-primary hover:bg-gray-100 rounded-none w-full sm:w-auto px-8 py-4">
                Book Consultation
              </Button>
            </Link>
            <a href="tel:09899831338">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-none w-full sm:w-auto px-8 py-4">
                Call: 098998 31338
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

const StarIcon = () => (
  <svg className="w-6 h-6 fill-current mx-1" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);