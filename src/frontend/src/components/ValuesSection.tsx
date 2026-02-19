import { Shield, Heart, MessageCircle, UserCheck } from 'lucide-react';

export default function ValuesSection() {
  const values = [
    {
      icon: Shield,
      title: 'Transparency',
      description: 'Clear, honest communication at every stage. No hidden fees, no surprises—just straightforward guidance you can trust.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'We put your interests first, always. Our reputation is built on ethical practices and genuine care for our clients.'
    },
    {
      icon: MessageCircle,
      title: 'Open Communication',
      description: 'Stay informed throughout your journey. We\'re always available to answer questions and provide updates.'
    },
    {
      icon: UserCheck,
      title: 'Personalized Service',
      description: 'Your needs are unique, and so is our approach. We tailor our services to match your specific goals and preferences.'
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We pride ourselves on delivering a seamless and stress-free experience. 
            Our core values guide everything we do, ensuring you receive the highest level of service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="flex gap-6 p-8 rounded-2xl bg-card border-2 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex-shrink-0">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
