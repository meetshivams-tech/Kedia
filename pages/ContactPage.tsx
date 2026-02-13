import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: 'Residential',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! We will contact you shortly.');
    setFormData({ name: '', phone: '', email: '', type: 'Residential', message: '' });
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-8">Get In Touch</h1>
            <p className="text-gray-600 mb-10 text-lg">
              Ready to start your journey? Contact us for a free consultation or visit our studio in Rohini.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start">
                <div className="bg-light p-3 rounded-none mr-4 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark">Phone</h3>
                  <p className="text-gray-600 mt-1">+91 098998 31338</p>
                  <p className="text-sm text-gray-500 mt-1">Mon-Sat 10am - 8pm</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-light p-3 rounded-none mr-4 text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark">Email</h3>
                  <p className="text-gray-600 mt-1">hello@kediainteriors.com</p>
                  <p className="text-sm text-gray-500 mt-1">We reply within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-light p-3 rounded-none mr-4 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark">Studio Address</h3>
                  <p className="text-gray-600 mt-1">
                    Sector 7, Rohini<br />
                    New Delhi, Delhi 110085
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gray-200 relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.114827184297!2d77.110!3d28.704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d013000000000%3A0x0!2sSector+7%2C+Rohini%2C+Delhi!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy">
              </iframe>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 lg:p-12 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-serif font-bold text-dark mb-6">Book a Consultation</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="Mobile Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                <select 
                  className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option>Residential Interior</option>
                  <option>Commercial Interior</option>
                  <option>Furniture Design</option>
                  <option>Consultation Only</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tell us about your project</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="Location, requirements, estimated timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <Button type="submit" fullWidth className="py-4 text-lg">
                Send Enquiry
              </Button>
              <p className="text-xs text-gray-500 text-center mt-4">
                We respect your privacy. No spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};