import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowRight, MessageCircle, Ruler, Pencil, Shapes, Construction, CheckCircle2, Key, Star, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const serviceData: Record<string, any> = {
  'interior-design': {
    title: 'Full Home Interior',
    subtitle: 'Bespoke Indian Luxury & Vastu Compliant Spaces',
    desc: 'Our full home interior service is tailored for modern Indian families seeking a blend of cultural heritage and contemporary luxury. We specialize in high-end apartments and villas in Bangalore, ensuring every square foot is a statement of elegance. From intricate woodwork to premium false ceilings, we bring a holistic vision to life.',
    img: 'portfolio-1',
    offers: [
      'Vastu-Compliant Spatial Planning',
      'Hyper-Realistic 3D Walkthroughs',
      'Custom Handcrafted Woodwork',
      'Italian Marble & Premium Flooring',
      'Smart Home Automation Integration',
      'Artistic False Ceiling Designs'
    ],
  },
  'modular-kitchens': {
    title: 'Modular Kitchens',
    subtitle: 'High-Performance Ergonomics for Indian Cooking',
    desc: 'Designed for the rigors of Indian culinary traditions, our modular kitchens prioritize heavy-duty functionality. We use BWR/BWP Grade Marine Plywood to withstand humidity and heat, while providing seamless storage for diverse Indian masalas and heavy cookware.',
    img: 'service-kitchen',
    offers: [
      'High-Suction Chimney Integration',
      'BWR/BWP Grade Marine Plywood',
      'Anti-Scratch Acrylic & Glass Finishes',
      'Multi-Tier Spice & Oil Pull-outs',
      'Quartz & Nano-White Countertops',
      'Soft-Close Tandem Box Systems'
    ],
  },
  'living-spaces': {
    title: 'Living Room Design',
    subtitle: 'The Soul of Your Home: Statement Living',
    desc: 'We transform living rooms into grand stages for gathering. Our designs focus on creating a powerful first impression with statement walls, customized pooja room integrations, and ambient lighting that highlights textures.',
    img: 'service-living',
    offers: [
      'Designer TV Units & Bar Counters',
      'Integrated Pooja Room Concepts',
      'Custom Velvet & Leather Upholstery',
      'Cove & Profile Lighting Systems',
      'Premium Texture Wall Paints',
      'Space-Defining Partitions'
    ],
  },
  'wardrobes': {
    title: 'Luxury Wardrobes',
    subtitle: 'Floor-to-Ceiling Storage Masterpieces',
    desc: 'Our wardrobe solutions maximize vertical space with floor-to-ceiling designs that offer organized storage. We focus on premium sliding mechanisms and specialized vanity sections, perfect for modern Indian professional lifestyles.',
    img: 'portfolio-3',
    offers: [
      'Sliding & Openable Master Systems',
      'Built-in Vanity & Jewelry Chests',
      'Internal LED Sensor Lighting',
      'Anti-Tarnish Fabric Lining',
      'Floor-to-Ceiling Seamless Finish',
      'High-Gloss Lacquered Glass Doors'
    ],
  },
  'residential': {
    title: 'Residential Projects',
    subtitle: 'Complete Turnkey Home Transformations',
    desc: 'From bare shell to a fully finished dream home, our turnkey residential service manages everything. We handle civil works, electrical, plumbing, and interiors, ensuring a hassle-free experience with a single point of contact.',
    img: 'service-residential',
    offers: [
      'End-to-End Civil & Electrical Works',
      'Premium Paint & Wallpaper Finishes',
      'Custom Furniture Manufacturing',
      'Site Supervision & Quality Audits',
      'On-Time Handover Guarantee',
      'Post-Completion Service Warranty'
    ],
  },
  'commercial': {
    title: 'Commercial Spaces',
    subtitle: 'Branded Environments & Productive Offices',
    desc: 'We design commercial spaces that reflect brand identity and foster productivity. Our expertise ranges from boutique retail outlets to premium corporate offices across Bangalore and other metros.',
    img: 'service-office',
    offers: [
      'Ergonomic Workstation Layouts',
      'Retail Visual Merchandising Design',
      'Soundproof Conference Rooms',
      'Reception & Lounge Area Branding',
      'HVAC & Fire Safety Planning',
      'Modern Cafeteria & Breakout Zones'
    ],
  }
};

const steps = [
  { icon: <Ruler className="w-6 h-6" />, title: 'Measurement', desc: 'Detailed site measurement and Vastu requirement analysis.' },
  { icon: <Pencil className="w-6 h-6" />, title: 'Design', desc: 'Mood boards and initial 2D furniture layouts for approval.' },
  { icon: <Shapes className="w-6 h-6" />, title: 'Visualization', desc: 'Ultra-HD renders to show you exactly how your space will look.' },
  { icon: <Construction className="w-6 h-6" />, title: 'Execution', desc: 'Factory-finish manufacturing and on-site expert supervision.' },
  { icon: <CheckCircle2 className="w-6 h-6" />, title: 'Installation', desc: 'White-glove installation with zero-mess final cleanup.' },
  { icon: <Key className="w-6 h-6" />, title: 'Handover', desc: 'The big reveal with a comprehensive 10-year warranty certificate.' },
];

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = serviceData[id] || serviceData['interior-design'];
  const imageData = PlaceHolderImages.find(img => img.id === data.img);

  return (
    <div className="flex flex-col w-full">
      {/* Banner */}
      <section className="relative h-[60vh] w-full flex items-end pb-16 overflow-hidden">
        <Image 
          src={imageData?.imageUrl || 'https://picsum.photos/1920/1080'} 
          alt={data.title} 
          fill 
          className="object-cover" 
          priority 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full animate-fade-up">
          <div className="flex items-center space-x-3 text-primary mb-4">
            <Star className="w-4 h-4 fill-primary" />
            <span className="text-[11px] uppercase tracking-[0.4em] font-bold">Premium Design Standard</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl text-white mb-4 leading-none">{data.title}</h1>
          <div className="max-w-2xl border-l-4 border-primary pl-6 py-1">
            <p className="text-white/80 text-lg md:text-xl font-light tracking-wide">{data.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Craftsmanship Excellence</span>
            <h2 className="font-headline text-4xl md:text-5xl mb-8 leading-tight">Elevated Spatial Design</h2>
            <p className="text-xl text-foreground/70 leading-relaxed mb-10 font-light italic border-b border-primary/10 pb-10">
              "{data.desc}"
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 mb-12">
              {data.offers.map((offer: string, idx: number) => (
                <div key={idx} className="flex items-start space-x-3 group">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-all duration-300">
                    <Check className="w-2.5 h-2.5 text-primary group-hover:text-white" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-foreground/80 leading-tight">{offer}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-8 border-t border-border/50">
               <div className="flex items-center space-x-3 bg-secondary/10 px-5 py-2.5 rounded-full border border-primary/20">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">10 Year Warranty</span>
               </div>
               <div className="flex items-center space-x-3 bg-secondary/10 px-5 py-2.5 rounded-full border border-primary/20">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-[9px] font-bold uppercase tracking-widest">45-Day Handover</span>
               </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-3xl border-8 border-white ring-1 ring-border/30">
            <Image 
               src={imageData?.imageUrl || 'https://picsum.photos/800/1000'} 
               alt="Service Detail" 
               fill 
               className="object-cover" 
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-28 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div className="max-w-2xl">
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">The Lifecycle</span>
              <h2 className="font-headline text-4xl md:text-6xl mb-6">Meticulous Handover</h2>
              <p className="text-foreground/60 text-lg font-light leading-relaxed">A systematic approach from Vastu analysis to factory-finish installation for zero-compromise living.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2rem] shadow-sm border border-border/40 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
                <div className="w-14 h-14 bg-background text-primary flex items-center justify-center rounded-2xl mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                  {step.icon}
                </div>
                <div className="text-primary/5 text-8xl font-headline absolute -top-4 -right-4 pointer-events-none font-bold select-none">{idx + 1}</div>
                <h3 className="font-headline text-2xl mb-4 uppercase tracking-wider">{step.title}</h3>
                <p className="text-foreground/60 leading-relaxed font-light text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-36 bg-foreground text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080')] opacity-5 mix-blend-overlay grayscale" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-headline text-5xl md:text-7xl mb-12 leading-tight font-bold">Your Vision <span className="text-primary italic underline decoration-primary/30 underline-offset-8">Perfected</span>.</h2>
          <div className="flex flex-col items-center justify-center gap-8">
            <div className="flex flex-col sm:flex-row gap-8 w-full justify-center">
              <Button asChild size="lg" className="rounded-full bg-[#25D366] text-white hover:bg-[#20bd5c] px-12 h-16 text-lg border-none shadow-2xl transition-all hover:scale-105 active:scale-95">
                <a href={`https://wa.me/919008637620?text=I'm interested in premium ${data.title} services.`}>
                  <MessageCircle className="mr-3 w-6 h-6" /> WhatsApp Consultation
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-primary/40 text-primary hover:bg-primary hover:text-white px-12 h-16 text-lg bg-transparent backdrop-blur-sm font-bold uppercase tracking-widest">
                <Link href="/contact">Book Studio Visit</Link>
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 text-white/40 text-[10px] tracking-[0.5em] uppercase font-bold">
              <span>+91 90086 37620</span>
              <span className="hidden sm:inline">|</span>
              <span>+91 86605 02195</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
