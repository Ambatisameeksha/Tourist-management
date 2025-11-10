import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Booking, Package } from '../types';

interface BookingState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  createBooking: (packageDetails: Package, travelDate: string, travelers: number) => Promise<Booking>;
  fetchUserBookings: (userId: string) => Promise<void>;
  cancelBooking: (bookingId: string) => Promise<void>;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: [],
      loading: false,
      error: null,
      
      createBooking: async (packageDetails: Package, travelDate: string, travelers: number) => {
        set({ loading: true, error: null });
        
        // Simulate API call
        try {
          await new Promise(resolve => setTimeout(resolve, 700));
          
          const booking: Booking = {
            id: `booking-${Date.now()}`,
            userId: '1', // In a real app, this would be the authenticated user's ID
            packageId: packageDetails.id,
            packageDetails,
            bookingDate: new Date().toISOString(),
            travelDate,
            travelers,
            status: 'confirmed',
            totalAmount: packageDetails.price * travelers
          };
          
          set(state => ({ 
            bookings: [...state.bookings, booking],
            loading: false 
          }));
          
          return booking;
        } catch (error) {
          set({ error: 'Failed to create booking', loading: false });
          throw error;
        }
      },
      
      fetchUserBookings: async (userId: string) => {
        set({ loading: true, error: null });
        
        // Simulate API call
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          // No need to do anything as the bookings are already in the store
          set({ loading: false });
        } catch (error) {
          set({ error: 'Failed to fetch bookings', loading: false });
          throw error;
        }
      },
      
      cancelBooking: async (bookingId: string) => {
        set({ loading: true, error: null });
        
        // Simulate API call
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          
          set(state => ({ 
            bookings: state.bookings.map(booking => 
              booking.id === bookingId 
                ? { ...booking, status: 'cancelled' } 
                : booking
            ),
            loading: false 
          }));
        } catch (error) {
          set({ error: 'Failed to cancel booking', loading: false });
          throw error;
        }
      }
    }),
    {
      name: 'booking-storage'
    }
  )
);