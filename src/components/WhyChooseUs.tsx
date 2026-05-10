
import { Motion } from '@/components/ui/motion';
import { Trophy, CalendarCheck, Heart, PhoneCall } from 'lucide-react';

const stats = [
  {
    icon: Trophy,
    number: "10+",
    label: "Years Experience",
    description: "Over a decade of creating unforgettable events across India",
  },
  {
    icon: CalendarCheck,
    number: "500+",
    label: "Events Planned",
    description: "From intimate gatherings to grand celebrations, we've done it all",
  },
  {
    icon: Heart,
    number: "100%",
    label: "Client Satisfaction",
    description: "Our clients love us — and their glowing reviews prove it",
  },
  {
    icon: PhoneCall,
    number: "24/7",
    label: "Support",
    description: "Always available to handle any last-minute needs or emergencies",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-secondary to-white">
      <div className="container mx-auto">
        <Motion
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Our Promise</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We don't just plan events — we craft experiences that leave lasting impressions
          </p>
        </Motion>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Motion
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 group border border-border/50"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <stat.icon className="h-8 w-8" />
              </div>
              <h3 className="text-4xl font-bold gradient-text mb-1">{stat.number}</h3>
              <p className="font-semibold text-foreground mb-2">{stat.label}</p>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </Motion>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
