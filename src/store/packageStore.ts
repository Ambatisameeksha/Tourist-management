import { create } from 'zustand';
import { Package } from '../types';

interface PackageState {
  packages: Package[];
  loading: boolean;
  error: string | null;
  fetchPackages: () => Promise<void>;
  getPackageById: (id: string) => Package | undefined;
}

// Mock data - would normally come from API
const mockPackages: Package[] = [
  {
    id: '1',
    title: 'Serene Beaches of Bali',
    description: 'Experience the stunning beaches, vibrant culture, and lush landscapes of Bali. This package includes visits to sacred temples, rice terraces, and top beach destinations.',
    destination: 'Bali, Indonesia',
    imageUrl: 'https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 1299,
    duration: '7 days, 6 nights',
    rating: 4.8,
    inclusions: ['Hotel', 'Breakfast', 'Airport Transfer', 'Guided Tours'],
    featured: true
  },
  {
    id: '2',
    title: 'Northern Lights Adventure',
    description: 'Witness the magical Aurora Borealis in the pristine wilderness of Iceland. Stay in comfortable accommodations with panoramic views and enjoy guided excursions.',
    destination: 'Reykjavik, Iceland',
    imageUrl: 'https://images.pexels.com/photos/1933239/pexels-photo-1933239.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 1899,
    duration: '6 days, 5 nights',
    rating: 4.9,
    inclusions: ['Hotel', 'All Meals', 'Northern Lights Tour', 'Blue Lagoon Visit'],
    featured: true
  },
  {
    id: '3',
    title: 'Heritage Tour of India',
    description: 'Explore the rich cultural heritage and historical monuments of India. Visit the Taj Mahal, majestic forts, and experience vibrant local markets.',
    destination: 'Delhi-Agra-Jaipur, India',
    imageUrl: 'https://images.pexels.com/photos/2868242/pexels-photo-2868242.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 1099,
    duration: '8 days, 7 nights',
    rating: 4.7,
    inclusions: ['Hotel', 'Breakfast', 'Private Transportation', 'English Speaking Guide'],
    featured: false
  },
  {
    id: '4',
    title: 'New York City Explorer',
    description: 'Experience the energy of New York City with this comprehensive urban adventure. See iconic landmarks, enjoy Broadway shows, and discover local neighborhoods.',
    destination: 'New York, USA',
    imageUrl: 'https://images.pexels.com/photos/2224861/pexels-photo-2224861.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 1599,
    duration: '5 days, 4 nights',
    rating: 4.6,
    inclusions: ['Hotel', 'City Pass', 'Airport Transfer', 'Broadway Show Ticket'],
    featured: false
  },
  {
    id: '5',
    title: 'Mediterranean Cruise',
    description: 'Sail through the beautiful Mediterranean Sea, visiting picturesque coastal towns in Italy, Greece, and Croatia. Enjoy onboard entertainment and excursions.',
    destination: 'Mediterranean',
    imageUrl: 'https://images.pexels.com/photos/1430672/pexels-photo-1430672.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 2299,
    duration: '10 days, 9 nights',
    rating: 4.9,
    inclusions: ['Cruise Cabin', 'All Meals', 'Onboard Entertainment', 'Port Excursions'],
    featured: true
  },
  {
    id: '6',
    title: 'Safari Adventure in Kenya',
    description: 'Experience the wildlife of Africa with this thrilling safari package. Witness the Big Five and the Great Migration in their natural habitat.',
    destination: 'Maasai Mara, Kenya',
    imageUrl: 'https://images.pexels.com/photos/4577739/pexels-photo-4577739.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    price: 2599,
    duration: '7 days, 6 nights',
    rating: 4.8,
    inclusions: ['Lodge Accommodation', 'All Meals', 'Game Drives', 'Local Guide'],
    featured: false
  }
];

export const usePackageStore = create<PackageState>((set, get) => ({
  packages: [],
  loading: false,
  error: null,
  
  fetchPackages: async () => {
    set({ loading: true, error: null });
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ packages: mockPackages, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch packages', loading: false });
    }
  },
  
  getPackageById: (id: string) => {
    return get().packages.find(pkg => pkg.id === id);
  }
}));