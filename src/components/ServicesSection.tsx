
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Motion } from '@/components/ui/motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface Service {
  title: string;
  description: string;
  image: string;
  price: string;
  fullDescription: string;
  includes: string[];
}

const services: Service[] = [
  {
    title: "Wedding Decoration",
    description: "Transform your venue into a magical setting with our bespoke wedding decoration services.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop",
    price: "From ₹50,000",
    fullDescription: "Our premium wedding decoration service transforms any venue into a breathtaking fairy-tale setting. We work with fresh flowers, elegant fabrics, ambient lighting, and custom props to create a look that's uniquely yours.",
    includes: [
      "Custom theme design & concept board",
      "Premium floral arrangements",
      "Stage & mandap decoration",
      "Table centerpieces & chair covers",
      "Entrance & pathway décor",
      "Ambient lighting design",
      "Photo booth setup",
      "Day-of decoration setup & teardown",
    ],
  },
  {
    title: "Reception Setup",
    description: "Create lasting memories with our elegant and sophisticated reception arrangements.",
    image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&auto=format&fit=crop",
    price: "From ₹35,000",
    fullDescription: "Our reception setup services ensure your celebration is as stylish and comfortable as it is memorable. From seating plans to table settings, we handle every detail to perfection.",
    includes: [
      "Premium furniture rental",
      "Table setting & centerpieces",
      "Dance floor setup",
      "Sound & DJ coordination",
      "Buffet & bar station design",
      "Guest seating plan",
      "Backdrop & accent lighting",
      "Welcome signage & menus",
    ],
  },
  {
    title: "Cultural Celebrations",
    description: "Embrace your heritage with our culturally authentic decoration and setup services.",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&auto=format&fit=crop",
    price: "From ₹40,000",
    fullDescription: "We specialize in honoring cultural traditions while adding a modern aesthetic touch. Whether it's a Sangeet, Mehndi, Haldi, or any traditional ceremony, we bring your cultural vision to life.",
    includes: [
      "Cultural theme consultation",
      "Traditional décor elements",
      "Ritualistic setup & props",
      "Ethnic floral arrangements",
      "Music & entertainment coordination",
      "Traditional food station design",
      "Customized invitations & signage",
      "Cultural costume coordination",
    ],
  },
  {
    title: "Corporate Events",
    description: "Professional event management for conferences, galas, product launches, and team-building.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop",
    price: "From ₹25,000",
    fullDescription: "Elevate your corporate image with meticulously planned events. From intimate boardroom meetings to grand product launches, we deliver professionalism with flair.",
    includes: [
      "Venue sourcing & management",
      "AV equipment & tech setup",
      "Branding & signage design",
      "Catering coordination",
      "Guest registration & management",
      "Photography & videography",
      "Post-event analytics report",
      "VIP hospitality management",
    ],
  },
  {
    title: "Birthday Parties",
    description: "Themed birthday celebrations for all ages — from magical first birthdays to milestone events.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&auto=format&fit=crop",
    price: "From ₹15,000",
    fullDescription: "We create unforgettable birthday experiences with creative themes, stunning decorations, and seamless coordination. Perfect for children's parties, sweet sixteens, or elegant milestone celebrations.",
    includes: [
      "Custom theme design",
      "Balloon & décor installations",
      "Cake & dessert table styling",
      "Entertainment & activities",
      "Party favors & goodie bags",
      "Photography setup",
      "Invitation design",
      "Full event coordination",
    ],
  },
  {
    title: "Baby Showers",
    description: "Tender, beautiful celebrations welcoming the newest member of your family.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&auto=format&fit=crop",
    price: "From ₹20,000",
    fullDescription: "Our baby shower planning service creates the perfect celebration for expectant parents. With tender themes, elegant décor, and thoughtful touches, we make this special milestone truly memorable.",
    includes: [
      "Gender reveal setups",
      "Pastel & themed décor",
      "Custom dessert table",
      "Games & activities coordination",
      "Guest book & memory station",
      "Floral arrangements",
      "Gift table & display",
      "Complete event coordination",
    ],
  },
];

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-white to-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <Motion
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">What We Offer</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our range of premium event services designed to make your special day truly memorable
            </p>
          </Motion>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Motion
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden card-hover group bg-white border-0 shadow-md">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                      {service.price}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-accent hover:text-accent-hover font-semibold transition-colors inline-flex items-center gap-1 group/btn"
                  >
                    Learn More
                    <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </Card>
            </Motion>
          ))}
        </div>
      </div>

      {/* Service Detail Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-lg bg-white max-h-[85vh] overflow-y-auto">
          {selectedService && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">{selectedService.title}</DialogTitle>
                <DialogDescription className="text-accent font-semibold text-base">
                  {selectedService.price}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <p className="text-muted-foreground mb-4">{selectedService.fullDescription}</p>
                <h4 className="font-bold text-lg mb-3">What's Included:</h4>
                <ul className="space-y-2 mb-6">
                  {selectedService.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-accent mt-0.5">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full bg-accent text-white hover:bg-accent-hover rounded-full">
                  <Link to="/booking">Book This Service</Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ServicesSection;
