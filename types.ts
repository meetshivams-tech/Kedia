export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Furniture';
  location: string;
  image: string;
  description?: string;
  year?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}