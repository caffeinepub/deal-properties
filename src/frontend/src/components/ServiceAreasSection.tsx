import { MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ServiceAreasSection() {
  const areas = ['NALASOPARA', 'VASAI', 'NAIGAON', 'VIRAR'];

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <MapPin className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Our Service <span className="text-primary">Areas</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            We specialize in the following locations, bringing you unmatched local expertise and market insights.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {areas.map((area, index) => (
              <Badge 
                key={index} 
                variant="outline"
                className="text-lg px-8 py-3 font-semibold border-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default"
              >
                {area}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
            Whether you're looking for a charming suburban home or a downtown condo, 
            our deep knowledge of these areas ensures you find the perfect property.
          </p>
        </div>
      </div>
    </section>
  );
}
