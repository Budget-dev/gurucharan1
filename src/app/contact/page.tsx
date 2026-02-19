"use client";

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const primaryPhone = "9008637620";
  const secondaryPhone = "8660502195";

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    vision: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construct the WhatsApp message
    const message = `*New Inquiry from Guru Charan Interiors Website*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Project Type:* ${formData.projectType}%0A` +
      `*Vision:* ${formData.vision}`;

    const whatsappUrl = `https://wa.me/91${primaryPhone}?text=${message}`;

    // Redirect to WhatsApp after a brief delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitting(false);
      toast({
        title: "Redirecting to WhatsApp",
        description: "Please send the pre-filled message to our design team.",
      });
    }, 800);
  };

  return (
    <div className="pt-32 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <header className="text-center mb-20">
          <span className="text-primary text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Get In Touch</span>
          <h1 className="font-headline text-5xl md:text-7xl mb-8 leading-tight">Start Your Design Journey</h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            From conceptual luxury to flawless execution, our studio is ready to bring your vision to life. Experience premium Indian interiors like never before.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="bg-secondary/20 p-10 rounded-3xl border border-border/50">
              <h2 className="font-headline text-3xl mb-10">Studio Information</h2>
              <div className="space-y-10">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white shadow-md flex items-center justify-center rounded-2xl shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase tracking-widest text-foreground/40 mb-1">Direct Lines</h4>
                    <div className="space-y-1">
                      <p className="text-xl font-medium">+91 {primaryPhone}</p>
                      <p className="text-xl font-medium">+91 {secondaryPhone}</p>
                    </div>
                    <p className="text-xs text-foreground/50 mt-2">Mon-Sat, 10 AM - 7 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white shadow-md flex items-center justify-center rounded-2xl shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase tracking-widest text-foreground/40 mb-1">Email Inquiry</h4>
                    <p className="text-xl">hello@gurucharaninteriors.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white shadow-md flex items-center justify-center rounded-2xl shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] uppercase tracking-widest text-foreground/40 mb-1">Visit Our Studio</h4>
                    <p className="text-lg leading-relaxed text-foreground/70 italic">168, J P Nagar 1st Phase, Bengaluru 560078</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 border border-primary/20 rounded-3xl bg-primary/5">
              <h3 className="font-headline text-2xl mb-4">Instant WhatsApp Connect</h3>
              <p className="text-foreground/60 mb-8 leading-relaxed">Skip the form and chat directly with our design consultants for a quick estimate.</p>
              <div className="flex flex-col gap-4">
                <Button asChild className="w-full rounded-full bg-[#25D366] text-white hover:bg-[#20bd5c] px-8 h-14 border-none shadow-xl hover:scale-105 transition-all">
                  <a href={`https://wa.me/91${primaryPhone}?text=Hi Guru Charan Studio, I'd like to book a consultation.`}>
                    <MessageCircle className="mr-2 w-5 h-5" /> Chat with Principal Designer
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full rounded-full border-primary text-primary hover:bg-primary/5 px-8 h-14 shadow-sm">
                   <a href={`tel:+91${secondaryPhone}`}>
                    <Phone className="mr-2 w-5 h-5" /> Call Design Team
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-10 md:p-14 rounded-3xl shadow-2xl border border-border/30">
              <div className="mb-10 flex items-center justify-between">
                <h3 className="font-headline text-3xl">Inquiry Form</h3>
                <div className="flex items-center text-xs font-bold uppercase tracking-tighter text-primary bg-primary/10 px-3 py-1 rounded-full">
                  <Clock className="w-3 h-3 mr-1" /> 24h Response
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/40 ml-1">Full Name</label>
                    <Input 
                      required 
                      placeholder="Enter your name" 
                      className="h-14 bg-secondary/10 border-border/50 focus:border-primary/50 text-base"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/40 ml-1">Phone Number</label>
                    <Input 
                      required 
                      type="tel" 
                      placeholder="+91 xxxxx xxxxx" 
                      className="h-14 bg-secondary/10 border-border/50 focus:border-primary/50 text-base"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/40 ml-1">Email Address</label>
                    <Input 
                      required 
                      type="email" 
                      placeholder="example@mail.com" 
                      className="h-14 bg-secondary/10 border-border/50 focus:border-primary/50 text-base"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/40 ml-1">Project Type</label>
                    <Select onValueChange={(value) => setFormData({...formData, projectType: value})}>
                      <SelectTrigger className="h-14 bg-secondary/10 border-border/50 text-base">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Luxury Residential</SelectItem>
                        <SelectItem value="kitchen">Premium Modular Kitchen</SelectItem>
                        <SelectItem value="commercial">Commercial/Office</SelectItem>
                        <SelectItem value="wardrobe">Designer Wardrobes</SelectItem>
                        <SelectItem value="renovation">Full Home Renovation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-foreground/40 ml-1">Project Vision</label>
                  <Textarea 
                    required 
                    placeholder="Tell us about your requirements, area in sqft, and preferred style..." 
                    className="min-h-[160px] bg-secondary/10 border-border/50 focus:border-primary/50 resize-none text-base p-5"
                    value={formData.vision}
                    onChange={(e) => setFormData({...formData, vision: e.target.value})}
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full h-16 rounded-full bg-primary text-white text-lg font-bold tracking-widest border-none shadow-2xl hover:shadow-primary/30 transition-all hover:scale-[1.02] active:scale-95">
                  {isSubmitting ? "Redirecting..." : "Submit Inquiry"} <Send className="ml-3 w-5 h-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Map Embed */}
      <section className="mt-32 h-[550px] w-full relative grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden shadow-2xl">
        <div className="absolute top-10 left-10 z-10 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white hidden md:block">
            <h4 className="font-headline text-xl mb-2">Guru Charan Interiors</h4>
            <p className="text-sm text-foreground/60 mb-4">Visit us at J P Nagar 1st Phase.</p>
            <Button size="sm" variant="outline" className="rounded-full text-xs font-bold uppercase tracking-widest border-primary text-primary">Get Directions</Button>
        </div>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.636653140507!2d77.5878!3d12.9150!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15088914b48b%3A0xc074b483017a02c!2sJ.%20P.%20Nagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
}
