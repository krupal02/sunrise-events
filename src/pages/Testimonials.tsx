
import { useState } from 'react';
import { Motion } from '@/components/ui/motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Star } from 'lucide-react';
import { toast } from 'sonner';
import { api, type Testimonial } from '@/lib/api';

const initialTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya & Arjun Sharma",
    eventType: "Wedding",
    rating: 5,
    review: "Sunrise Events made our wedding absolutely magical. Every detail was perfect — from the floral arrangements to the lighting. Our guests are still talking about it months later!",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop",
    createdAt: "2025-12-15",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    eventType: "Corporate Event",
    rating: 5,
    review: "We hired Sunrise Events for our annual company gala and they exceeded all expectations. The team was professional, creative, and incredibly responsive. Highly recommend!",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop",
    createdAt: "2026-01-20",
  },
  {
    id: 3,
    name: "Anita Desai",
    eventType: "Birthday Party",
    rating: 5,
    review: "My daughter's first birthday was everything I dreamed of and more. The butterfly garden theme was executed flawlessly. Thank you, Sunrise Events!",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop",
    createdAt: "2026-02-10",
  },
  {
    id: 4,
    name: "Vikram & Neha Singh",
    eventType: "Wedding",
    rating: 5,
    review: "From our engagement to the reception, Sunrise Events handled everything with grace. The décor was stunning and the coordination was seamless. Worth every penny!",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop",
    createdAt: "2026-03-05",
  },
  {
    id: 5,
    name: "Sunita Kapoor",
    eventType: "Baby Shower",
    rating: 5,
    review: "The most beautiful baby shower I could have imagined! The pastel theme was elegant and heartwarming. Every guest commented on how lovely everything was.",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop",
    createdAt: "2026-03-15",
  },
  {
    id: 6,
    name: "Amit Patel",
    eventType: "Corporate Event",
    rating: 4,
    review: "Our product launch event was a huge success thanks to the Sunrise Events team. They understood our brand vision perfectly and delivered a sophisticated, impactful experience.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop",
    createdAt: "2026-04-01",
  },
  {
    id: 7,
    name: "Kavita Reddy",
    eventType: "Cultural Celebration",
    rating: 5,
    review: "Our Sangeet night was absolutely spectacular! The blend of traditional and modern décor was breathtaking. Sunrise Events truly understands cultural celebrations.",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop",
    createdAt: "2026-04-20",
  },
  {
    id: 8,
    name: "Rajan Iyer",
    eventType: "Reception",
    rating: 5,
    review: "The reception setup was beyond our wildest dreams. The attention to detail, from the table settings to the lighting design, was impeccable. A truly five-star experience!",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop",
    createdAt: "2026-05-01",
  },
];

const eventTypes = ["Wedding", "Reception", "Corporate Event", "Birthday Party", "Cultural Celebration", "Baby Shower", "Other"];

const StarRating = ({
  rating,
  onRate,
  interactive = false,
}: {
  rating: number;
  onRate?: (r: number) => void;
  interactive?: boolean;
}) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onRate?.(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          className={`${interactive ? 'cursor-pointer' : 'cursor-default'} transition-transform ${
            interactive ? 'hover:scale-110' : ''
          }`}
        >
          <Star
            className={`h-5 w-5 ${
              star <= (hover || rating)
                ? 'fill-amber-400 text-amber-400'
                : 'text-gray-300'
            } transition-colors`}
          />
        </button>
      ))}
    </div>
  );
};

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [formData, setFormData] = useState({
    name: '',
    eventType: '',
    rating: 0,
    review: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.eventType || !formData.rating || !formData.review) {
      toast.error('Please fill in all fields');
      return;
    }

    // Optimistically add review
    const newTestimonial: Testimonial = {
      id: Date.now(),
      name: formData.name,
      eventType: formData.eventType,
      rating: formData.rating,
      review: formData.review,
      photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=FFB6C1&color=2D3436&size=150`,
      createdAt: new Date().toISOString(),
    };

    setTestimonials((prev) => [newTestimonial, ...prev]);
    toast.success('Thank you for your review! 🎉');

    // Send to backend
    api.submitTestimonial(formData);

    // Reset form
    setFormData({ name: '', eventType: '', rating: 0, review: '' });
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <Motion
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Client Love</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">What Our Clients Say</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real stories from real clients — discover why 500+ families trust us with their most precious celebrations
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {testimonials.map((testimonial, index) => (
            <Motion
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.5) }}
            >
              <Card className="p-6 bg-white border-0 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.photo}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-accent/30"
                  />
                  <div>
                    <h3 className="font-bold text-sm">{testimonial.name}</h3>
                    <p className="text-xs text-accent font-medium">{testimonial.eventType}</p>
                  </div>
                </div>
                <StarRating rating={testimonial.rating} />
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed flex-1 italic">
                  "{testimonial.review}"
                </p>
              </Card>
            </Motion>
          ))}
        </div>

        {/* Leave a Review */}
        <Motion
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Leave a Review</h2>
              <p className="text-muted-foreground">
                Had an event with us? We'd love to hear about your experience!
              </p>
            </div>

            <Card className="p-8 bg-white border-0 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Your Name</label>
                  <Input
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Event Type</label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    required
                  >
                    <option value="">Select event type</option>
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Your Rating</label>
                  <StarRating
                    rating={formData.rating}
                    onRate={(r) => setFormData({ ...formData, rating: r })}
                    interactive
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Your Review</label>
                  <textarea
                    className="w-full h-28 rounded-md border border-input bg-background px-3 py-2 text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    placeholder="Tell us about your experience..."
                    value={formData.review}
                    onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-white hover:bg-accent-hover rounded-full"
                >
                  Submit Review
                </Button>
              </form>
            </Card>
          </div>
        </Motion>
      </Motion>
    </main>
  );
};

export default TestimonialsPage;
