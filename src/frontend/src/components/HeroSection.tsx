import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/generated/hero-background.dim_1920x1080.png" 
          alt="Real Estate Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="text-primary">DEAL PROPERTIES</span>
          </h1>
          <p className="text-2xl md:text-4xl lg:text-5xl text-foreground font-extrabold mb-6 leading-tight drop-shadow-sm">
            Your trusted partner for real estate in the NALASOPARA, VASAI, NAIGAON, VIRAR area
          </p>
          <p className="text-lg md:text-2xl lg:text-3xl text-foreground/95 font-bold mb-8 max-w-2xl leading-relaxed">
            Helping first-time homebuyers, growing families, and seasoned investors find their perfect property with personalized service and local expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              onClick={scrollToContact}
              className="text-base font-semibold"
            >
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-base font-semibold"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
