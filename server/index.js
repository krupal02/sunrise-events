import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory "database"
const bookings = [];
const contacts = [];
const testimonials = [
  {
    id: 1,
    name: "Priya & Arjun Sharma",
    eventType: "Wedding",
    rating: 5,
    review: "Sunrise Events made our wedding absolutely magical. Every detail was perfect — from the floral arrangements to the lighting. Our guests are still talking about it months later!",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop",
    createdAt: new Date("2025-12-15").toISOString(),
  },
  {
    id: 2,
    name: "Rahul Mehta",
    eventType: "Corporate Event",
    rating: 5,
    review: "We hired Sunrise Events for our annual company gala and they exceeded all expectations. The team was professional, creative, and incredibly responsive. Highly recommend!",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop",
    createdAt: new Date("2026-01-20").toISOString(),
  },
  {
    id: 3,
    name: "Anita Desai",
    eventType: "Birthday Party",
    rating: 5,
    review: "My daughter's first birthday was everything I dreamed of and more. The butterfly garden theme was executed flawlessly. Thank you, Sunrise Events!",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop",
    createdAt: new Date("2026-02-10").toISOString(),
  },
];

let nextId = 4;

// ====== BOOKINGS ======
app.post('/api/bookings', (req, res) => {
  const booking = {
    id: nextId++,
    ...req.body,
    createdAt: new Date().toISOString(),
    status: 'pending',
  };
  bookings.push(booking);
  console.log(`📋 New booking received from ${booking.name} for ${booking.eventType}`);
  res.status(201).json({
    success: true,
    message: 'Booking request received successfully!',
    booking,
  });
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

// ====== CONTACT ======
app.post('/api/contact', (req, res) => {
  const contact = {
    id: nextId++,
    ...req.body,
    createdAt: new Date().toISOString(),
    read: false,
  };
  contacts.push(contact);
  console.log(`✉️  New contact message from ${contact.name}: ${contact.message.substring(0, 50)}...`);
  res.status(201).json({
    success: true,
    message: 'Message received successfully!',
    contact,
  });
});

app.get('/api/contact', (req, res) => {
  res.json(contacts);
});

// ====== TESTIMONIALS ======
app.get('/api/testimonials', (req, res) => {
  res.json(testimonials);
});

app.post('/api/testimonials', (req, res) => {
  const testimonial = {
    id: nextId++,
    ...req.body,
    photo: req.body.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(req.body.name)}&background=FFB6C1&color=2D3436`,
    createdAt: new Date().toISOString(),
  };
  testimonials.push(testimonial);
  console.log(`⭐ New testimonial from ${testimonial.name}: ${testimonial.rating}/5 stars`);
  res.status(201).json(testimonial);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`\n🌅 Sunrise Events API Server`);
  console.log(`   Running on http://localhost:${PORT}`);
  console.log(`   Endpoints:`);
  console.log(`     POST /api/bookings    — Submit a booking`);
  console.log(`     GET  /api/bookings    — List all bookings`);
  console.log(`     POST /api/contact     — Submit a contact message`);
  console.log(`     GET  /api/contact     — List all messages`);
  console.log(`     GET  /api/testimonials — List all testimonials`);
  console.log(`     POST /api/testimonials — Submit a testimonial`);
  console.log(`     GET  /api/health      — Health check\n`);
});
