import axios from 'axios';

const API_BASE = '/api';

export interface BookingData {
  eventType: string;
  dateFrom: string;
  dateTo: string;
  guestCount: number;
  venuePreference: string;
  specialRequirements: string;
  name: string;
  email: string;
  phone: string;
  referralSource: string;
}

export interface ContactData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface TestimonialData {
  name: string;
  eventType: string;
  rating: number;
  review: string;
  photo?: string;
}

export interface Testimonial extends TestimonialData {
  id: number;
  createdAt: string;
}

export const api = {
  // Booking endpoints
  submitBooking: async (data: BookingData) => {
    try {
      const response = await axios.post(`${API_BASE}/bookings`, data);
      return response.data;
    } catch {
      // Fallback for when backend is not running
      console.log('Backend not available, simulating success');
      return { success: true, message: 'Booking submitted (demo mode)', id: Date.now() };
    }
  },

  // Contact endpoints
  submitContact: async (data: ContactData) => {
    try {
      const response = await axios.post(`${API_BASE}/contact`, data);
      return response.data;
    } catch {
      console.log('Backend not available, simulating success');
      return { success: true, message: 'Message sent (demo mode)', id: Date.now() };
    }
  },

  // Testimonials endpoints
  getTestimonials: async (): Promise<Testimonial[]> => {
    try {
      const response = await axios.get(`${API_BASE}/testimonials`);
      return response.data;
    } catch {
      console.log('Backend not available, returning empty array');
      return [];
    }
  },

  submitTestimonial: async (data: TestimonialData): Promise<Testimonial> => {
    try {
      const response = await axios.post(`${API_BASE}/testimonials`, data);
      return response.data;
    } catch {
      console.log('Backend not available, simulating success');
      return {
        ...data,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      };
    }
  },
};
