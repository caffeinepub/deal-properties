import { Users, Home, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutSection() {
  const targetGroups = [
    {
      icon: Home,
      title: 'First-Time Homebuyers',
      description: 'Navigate the exciting journey of buying your first home with expert guidance and support every step of the way.'
    },
    {
      icon: Users,
      title: 'Growing Families',
      description: 'Find the perfect space for your expanding family with properties that match your lifestyle and future needs.'
    },
    {
      icon: TrendingUp,
      title: 'Seasoned Investors',
      description: 'Leverage our local market expertise to identify lucrative investment opportunities and maximize your returns.'
    }
  ];

  return (
    <section 
      id="about" 
      className="py-20 md:py-28 relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/assets/generated/ocean-bg.dim_1920x1080.png)' }}
    >
      {/* Semi-transparent overlay for text readability */}
      <div className="absolute inset-0 bg-background/85"></div>
      
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Your trusted partner for real estate in the <span className="text-primary">NALASOPARA, VASAI, NAIGAON, VIRAR</span> area
          </h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-maroon font-extrabold leading-relaxed mb-4">
            Helping first-time homebuyers, growing families, and seasoned investors find their perfect property with personalized service and local expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {targetGroups.map((group, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg bg-card/95 backdrop-blur-sm">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <group.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{group.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{group.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
