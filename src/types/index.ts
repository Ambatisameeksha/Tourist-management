export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface Package {
  id: string;
  title: string;
  description: string;
  destination: string;
  imageUrl: string;
  price: number;
  duration: string;
  rating: number;
  inclusions: string[];
  featured?: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  packageId: string;
  packageDetails: Package;
  bookingDate: string;
  travelDate: string;
  travelers: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  totalAmount: number;
}

export type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};