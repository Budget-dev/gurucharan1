import Link from 'next/link';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin, ArrowUpRight, Armchair } from 'lucide-react';

export function Footer() {
  const primaryPhone = "9008637620";
  const secondaryPhone = "8660502195";

  return (
    <footer className="bg-foreground text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-4 space-y-8">
          <Link href="/" className="flex items-center space-x-4 group">
            <div className="w-10 h-10 flex items-center justify-center transition-all duration-500">
              <Armchair className="w-8 h-8 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-2xl font-bold text-white transition-colors">
                GuruCharan
              </span>
              <span className="text-[8px] tracking-[0.4em] uppercase text-white/40 font-bold">
                INTERIORS
              </span>
            </div>
          </Link>
          <p className="text-sm text-white/50 leading-relaxed font-light max-w-sm">
            Setting the standard for luxury living in India. We combine Vastu-compliant architecture with global design aesthetics to create timeless spaces.
          </p>
          <div className="flex space-x-5">
            <Link href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <Instagram size={18} />
            </Link>
            <Link href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <Facebook size={18} />
            </Link>
            <Link href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
              <Linkedin size={18} />
            </Link>
          </div>
          <div className="mt-4 flex flex-col space-y-1">
            <div className="opacity-30 text-[9px] uppercase tracking-widest font-bold">
              GSTIN: 29AROPB5110F2Z1
            </div>
            <div className="opacity-30 text-[9px] uppercase tracking-widest font-bold">
              Proprietor: YESUBALA B
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-headline text-xl mb-8 text-primary">Quick Links</h4>
          <ul className="space-y-4 text-[13px] font-medium tracking-wide uppercase text-white/60">
            <li><Link href="/" className="hover:text-primary transition-colors flex items-center group">Home <ArrowUpRight className="ml-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
            <li><Link href="/#about" className="hover:text-primary transition-colors flex items-center group">About Us <ArrowUpRight className="ml-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
            <li><Link href="/gallery" className="hover:text-primary transition-colors flex items-center group">Portfolio <ArrowUpRight className="ml-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors flex items-center group">Contact <ArrowUpRight className="ml-1 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /></Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-headline text-xl mb-8 text-primary">Our Expertise</h4>
          <ul className="space-y-4 text-[13px] font-medium tracking-wide uppercase text-white/60">
            <li><Link href="/services/interior-design" className="hover:text-primary transition-colors">Full Home Interior</Link></li>
            <li><Link href="/services/modular-kitchens" className="hover:text-primary transition-colors">Modular Kitchens</Link></li>
            <li><Link href="/services/living-spaces" className="hover:text-primary transition-colors">Living Rooms</Link></li>
            <li><Link href="/services/wardrobes" className="hover:text-primary transition-colors">Luxury Wardrobes</Link></li>
            <li><Link href="/services/commercial" className="hover:text-primary transition-colors">Commercial Design</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-headline text-xl mb-8 text-primary">Get in Touch</h4>
          <ul className="space-y-6 text-sm text-white/60 font-light">
            <li className="flex items-start space-x-4">
              <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
              <span className="leading-relaxed">168, J P Nagar 1st Phase,<br />Bengaluru 560078</span>
            </li>
            <li className="flex flex-col space-y-3">
              <div className="flex items-center space-x-4">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <Link href={`tel:+91${primaryPhone}`} className="text-lg font-medium text-white hover:text-primary transition-colors">+91 {primaryPhone}</Link>
              </div>
              <div className="flex items-center space-x-4 ml-9">
                <Link href={`tel:+91${secondaryPhone}`} className="text-lg font-medium text-white hover:text-primary transition-colors">+91 {secondaryPhone}</Link>
              </div>
            </li>
            <li className="flex items-center space-x-4 group">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <Link href="mailto:hello@gurucharaninteriors.com" className="hover:text-primary transition-colors">hello@gurucharaninteriors.com</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[10px] text-white/30 tracking-[0.3em] uppercase font-bold">
          &copy; {new Date().getFullYear()} Guru Charan Interiors. All Rights Reserved.
        </p>
        <div className="flex space-x-8 text-[10px] text-white/30 tracking-[0.3em] uppercase font-bold">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
