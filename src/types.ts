export interface Suite {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  size: string;
  bed: string;
  view: string;
  features: string[];
  rating: number;
  detailedDescription: string;
}

export interface Amenity {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  hours: string;
  location: string;
  highlights: string[];
  highlights_description?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  text: string;
  rating: number;
  location: string;
}

export interface BookingState {
  checkIn: string;
  checkOut: string;
  guests: number;
  suiteId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
}
