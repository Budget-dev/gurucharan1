
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Maximize2, ArrowUpRight } from 'lucide-react';

const categories = ["All", "Residential", "Modular Kitchen", "Wardrobes", "Commercial"];

const projects = [
  { id: 1, title: 'Whitefield Luxury Villa', category: 'Residential', img: 'portfolio-1', description: 'A complete turnkey villa transformation with Italian marble and customized pooja room integration.' },
  { id: 2, title: 'Electronic City Penthouse', category: 'Residential', img: 'service-residential', description: 'Modern minimalist design for high-rise living with mood-based profile lighting.' },
  { id: 3, title: 'Gourmet Island Kitchen', category: 'Modular Kitchen', img: 'portfolio-2', description: 'Anti-scratch acrylic finish with heavy-duty BWR marine plywood cabinetry.' },
  { id: 4, title: 'Master Suite Transformation', category: 'Residential', img: 'portfolio-bedroom-new', description: 'Premium wood textures and ambient lighting for a serene master suite experience.' },
  { id: 5, title: 'Tech Corridor Office', category: 'Commercial', img: 'portfolio-4', description: 'Ergonomic workspace designed for maximum productivity and brand expression.' },
  { id: 6, title: 'Indiranagar Master Wardrobe', category: 'Wardrobes', img: 'portfolio-3', description: 'Floor-to-ceiling sliding wardrobes with integrated vanity and sensor-based LED lighting.' },
  { id: 7, title: 'Contemporary Living Space', category: 'Residential', img: 'service-living', description: 'Custom TV unit and Vastu-compliant spatial planning for a balanced lifestyle.' },
  { id: 8, title: 'Designer Rest Space', category: 'Residential', img: 'service-bedroom', description: 'Ambient lighting and premium upholstery for serene rest and relaxation.' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <header className="text-center mb-16 animate-fade-up">
          <span className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Portfolio Showcase</span>
          <h1 className="font-headline text-5xl md:text-7xl mb-6">Our Latest Transformations</h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Explore our curated gallery of high-end interior projects across Bangalore. Every space tells a unique story of luxury and precision.
          </p>
          <div className="w-24 h-1 bg-primary rounded-full mx-auto mt-8" />
        </header>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 animate-fade-up">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-8 py-6 text-xs font-bold uppercase tracking-widest transition-all",
                activeCategory === cat 
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" 
                  : "border-border hover:border-primary hover:text-primary bg-white"
              )}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => {
            const imageData = PlaceHolderImages.find(img => img.id === project.img);
            return (
              <div 
                key={project.id} 
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 animate-fade-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={imageData?.imageUrl || 'https://picsum.photos/800/1000'}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <div className="flex justify-between items-start mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                        <Maximize2 className="w-5 h-5" />
                      </div>
                    </div>
                    <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-2 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      {project.category}
                    </span>
                    <h3 className="text-white font-headline text-2xl mb-2 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      {project.title}
                    </h3>
                    <p className="text-white/60 text-xs font-light leading-relaxed transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                      {project.description}
                    </p>
                    <div className="mt-6 flex items-center text-white text-xs font-bold uppercase tracking-widest border-t border-white/10 pt-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                      Project Details <ArrowUpRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-32 text-center animate-fade-up">
            <h3 className="font-headline text-3xl mb-4">New Projects Coming Soon</h3>
            <p className="text-foreground/50">We are currently documenting several exciting transformations in this category.</p>
          </div>
        )}

        <div className="mt-24 bg-secondary/20 p-12 rounded-[3rem] text-center">
            <h3 className="font-headline text-3xl mb-6">Ready to see your space here?</h3>
            <p className="text-foreground/60 mb-10 max-w-xl mx-auto">Contact our studio for a site visit and start your journey towards a designer home.</p>
            <Button asChild size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 px-10 h-16 border-none shadow-xl">
              <a href="tel:+919008637620">Book a Site Visit</a>
            </Button>
        </div>
      </div>
    </div>
  );
}
