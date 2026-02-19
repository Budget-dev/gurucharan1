
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Menu, X, ChevronDown, Armchair } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const services = [
  { name: 'Full Home Interior', href: '/services/interior-design' },
  { name: 'Modular Kitchens', href: '/services/modular-kitchens' },
  { name: 'Living Room Design', href: '/services/living-spaces' },
  { name: 'Luxury Wardrobes', href: '/services/wardrobes' },
  { name: 'Residential Luxury', href: '/services/residential' },
  { name: 'Commercial Spaces', href: '/services/commercial' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  if (!mounted) return null;

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12',
      isScrolled ? 'glass-nav shadow-sm py-4' : 'bg-transparent py-6 md:py-8'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Animated Brand Identity */}
        <Link href="/" className="flex items-center space-x-4 group">
          <div className="w-10 h-10 flex items-center justify-center transition-all duration-500 animate-pulse-slow">
            <Armchair className={cn(
              "w-8 h-8 transition-colors",
              isScrolled ? "text-primary" : "text-white"
            )} />
          </div>
          <div className="flex flex-col">
            <span className={cn(
              "font-headline text-2xl md:text-3xl tracking-tighter font-bold leading-none transition-colors",
              !isScrolled ? "text-white" : "text-foreground"
            )}>
              GuruCharan
            </span>
            <span className={cn(
              "text-[9px] tracking-[0.5em] uppercase font-bold mt-1 transition-colors",
              !isScrolled ? "text-primary" : "text-primary/70"
            )}>
              INTERIORS
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-[12px] font-bold uppercase tracking-[0.2em] transition-all luxury-underline",
                isScrolled ? "text-foreground/70 hover:text-foreground" : "text-white/80 hover:text-white",
                pathname === link.href && "active-nav text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(
              "flex items-center space-x-1 text-[12px] font-bold uppercase tracking-[0.2em] transition-all outline-none",
              isScrolled ? "text-foreground/70 hover:text-foreground" : "text-white/80 hover:text-white"
            )}>
              <span>Services</span>
              <ChevronDown className="w-3 h-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white border-border min-w-[240px] p-2 rounded-xl shadow-2xl">
              {services.map((service) => (
                <DropdownMenuItem key={service.name} asChild className="rounded-lg">
                  <Link href={service.href} className="w-full cursor-pointer py-3 px-4 text-[10px] font-bold uppercase tracking-widest hover:bg-secondary/30 hover:text-primary transition-all">
                    {service.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
           <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              isScrolled ? "text-foreground bg-primary/10" : "text-white bg-white/10 backdrop-blur-sm"
            )}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-background z-[60] p-10 flex flex-col animate-in fade-in slide-in-from-right duration-500">
          <div className="flex justify-between items-center mb-16">
            <Link href="/" className="flex flex-col" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="font-headline text-3xl font-bold">GuruCharan</span>
              <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold">INTERIORS</span>
            </Link>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-secondary/30 rounded-full">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex flex-col space-y-8 overflow-y-auto pb-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-4xl font-headline font-bold text-foreground active:text-primary transition-colors border-b border-border/50 pb-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="pt-8">
              <h3 className="text-primary text-[10px] font-bold uppercase tracking-[0.5em] mb-8">Designer Services</h3>
              <div className="grid grid-cols-1 gap-6">
                {services.map((service) => (
                  <Link
                    key={service.name}
                    href={service.href}
                    className="block text-2xl font-medium text-foreground/60 active:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
