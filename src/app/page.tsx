import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Clock, Palette, Hammer, CheckCircle, Award, ShieldCheck, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const services = [
    { title: 'Full Home Interior', icon: <Palette className="w-6 h-6" />, desc: 'Bespoke conceptualization and aesthetic spatial planning.', id: 'interior-design', img: PlaceHolderImages.find(i => i.id === 'portfolio-1')?.imageUrl },
    { title: 'Modular Kitchens', icon: <Hammer className="w-6 h-6" />, desc: 'High-performance ergonomic solutions with BWR Marine Plywood.', id: 'modular-kitchens', img: PlaceHolderImages.find(i => i.id === 'portfolio-2')?.imageUrl },
    { title: 'Master Bedroom', icon: <Star className="w-6 h-6" />, desc: 'Curated personal sanctuaries with premium finishes and textures.', id: 'wardrobes', img: 'https://i.ibb.co/k6GvYcY3/Whats-App-Image-2026-02-13-at-7-04-16-PM.jpg' },
  ];

  const features = [
    { title: 'Vastu Compliant', icon: <Palette className="w-8 h-8" /> },
    { title: 'BWR Marine Plywood', icon: <ShieldCheck className="w-8 h-8" /> },
    { title: '45-Day Handover', icon: <Clock className="w-8 h-8" /> },
    { title: 'In-House Factory', icon: <Hammer className="w-8 h-8" /> },
    { title: 'Transparent Pricing', icon: <CheckCircle className="w-8 h-8" /> },
    { title: '10 Year Warranty', icon: <Award className="w-8 h-8" /> },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1️⃣ Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <Image
          src={PlaceHolderImages.find(i => i.id === 'hero-interior')?.imageUrl || ''}
          alt="Luxury Interior"
          fill
          className="object-cover scale-105"
          priority
          data-ai-hint="luxury interior"
        />
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 text-center px-6 animate-fade-up">
          <span className="text-primary text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] mb-6 block">Premium Design Studio</span>
          <h1 className="font-headline text-5xl md:text-8xl text-white mb-8 max-w-5xl mx-auto leading-[1.1]">
            Elevating Indian Living Through <span className="text-primary italic">Refined</span> Design
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light tracking-wide leading-relaxed">
            Specializing in Vastu-compliant luxury residences and modern modular solutions delivered with precision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button asChild size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 px-12 h-16 text-lg border-none transition-all shadow-2xl">
              <Link href="/gallery">Explore Portfolio</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-foreground px-12 h-16 text-lg transition-all">
              <Link href="/contact">Book Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2️⃣ About Section */}
      <section id="about" className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-3xl group">
            <Image
              src={PlaceHolderImages.find(i => i.id === 'about-interior')?.imageUrl || ''}
              alt="About GuruCharan Interiors"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              data-ai-hint="interior office"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl" />
          </div>
          
          <div className="flex flex-col space-y-10">
            <div>
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Crafting Excellence</span>
              <h2 className="font-headline text-4xl md:text-6xl mb-6 leading-tight">The GuruCharan Philosophy</h2>
              <div className="w-24 h-1 bg-primary rounded-full mb-10" />
              <p className="text-xl text-foreground/70 leading-relaxed mb-8 font-light">
                At GuruCharan Interiors, we don't just design spaces; we curate lifestyles. As Bangalore's premier boutique studio, we specialize in high-end residential and commercial projects that harmonize Vastu principles with contemporary aesthetics.
              </p>
              <p className="text-lg text-foreground/60 leading-relaxed font-light">
                Our vertically integrated factory ensures that every modular unit—from high-suction kitchens to seamless wardrobes—is built with BWR Grade Marine Plywood and premium hardware, guaranteeing longevity and luxury.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12">
              <div className="border-l-2 border-primary/20 pl-6">
                <span className="text-5xl font-headline text-primary mb-2 block font-bold">12+</span>
                <span className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold">Years of Mastery</span>
              </div>
              <div className="border-l-2 border-primary/20 pl-6">
                <span className="text-5xl font-headline text-primary mb-2 block font-bold">600+</span>
                <span className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold">Homes Delivered</span>
              </div>
            </div>
            
            <Button asChild variant="link" className="w-fit text-primary font-bold p-0 h-auto text-sm uppercase tracking-widest group">
              <Link href="/contact" className="flex items-center">
                Our Design Process <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 3️⃣ Featured Work Section */}
      <section className="py-24 md:py-32 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Our Expertise</span>
            <h2 className="font-headline text-4xl md:text-6xl mb-6">Signature Services</h2>
            <p className="text-foreground/60 max-w-xl mx-auto text-lg font-light">Refining the art of living through specialized modular and bespoke design solutions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <Link key={idx} href={`/services/${service.id}`} className="group">
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-3xl transition-all duration-700 border border-transparent hover:border-primary/20">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.img || ''}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                      <span className="text-white text-xs font-bold uppercase tracking-widest">View Design Details</span>
                    </div>
                  </div>
                  <div className="p-10">
                    <div className="mb-6 text-primary p-4 bg-primary/5 w-fit rounded-2xl">{service.icon}</div>
                    <h3 className="font-headline text-3xl mb-4">{service.title}</h3>
                    <p className="text-foreground/60 text-base leading-relaxed mb-8 font-light">{service.desc}</p>
                    <div className="flex items-center text-primary text-[10px] font-bold uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform">
                      Explore Service <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4️⃣ Cinematic Experience Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-modern-living-room-4433-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center mx-auto mb-10 shadow-3xl animate-pulse cursor-pointer group">
            <Play className="w-8 h-8 text-white fill-white group-hover:scale-110 transition-transform" />
          </div>
          <h2 className="font-headline text-4xl md:text-7xl text-white mb-6 leading-tight">The Art of <span className="text-primary italic">Movement</span></h2>
          <p className="text-white/80 text-lg md:text-xl font-light mb-12 leading-relaxed">
            Experience our spaces in motion. From soft-close precision to ambient transitions, we design for every moment of your lifestyle.
          </p>
          <Button asChild variant="outline" className="rounded-full border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-foreground px-12 h-16 font-bold uppercase tracking-widest text-xs">
            <Link href="/gallery">Watch Portfolio Reel</Link>
          </Button>
        </div>
      </section>

      {/* 🏆 Why Choose Us Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">The Advantage</span>
            <h2 className="font-headline text-4xl md:text-6xl mb-6">Why GuruCharan</h2>
            <div className="w-24 h-1 bg-primary rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-16">
            {features.map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-6 group">
                <div className="p-8 bg-secondary/30 rounded-full text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white shadow-sm group-hover:shadow-primary/20">
                  {feature.icon}
                </div>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-foreground/80 leading-relaxed">{feature.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-secondary/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-headline text-5xl md:text-7xl mb-10 leading-tight">Your Dream Home <br /> <span className="text-primary italic">Awaits</span> Execution.</h2>
          <p className="text-xl md:text-2xl text-foreground/70 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
            Experience the standard of boutique interiors. Connect with our principal designer for a personalized walkthrough.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button asChild size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 px-14 h-18 text-lg border-none shadow-3xl transition-all hover:scale-[1.03]">
              <Link href="/contact">Book Studio Visit Today</Link>
            </Button>
            <div className="flex flex-col space-y-3">
              <Button asChild variant="outline" size="lg" className="rounded-full border-primary/20 px-14 h-18 text-lg font-bold bg-white shadow-xl">
                <Link href="tel:+919008637620">Call +91 90086 37620</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-primary/20 px-14 h-18 text-lg font-bold bg-white shadow-xl">
                <Link href="tel:+918660502195">Call +91 86605 02195</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
