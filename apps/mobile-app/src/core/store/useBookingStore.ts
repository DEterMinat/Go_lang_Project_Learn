import { create } from 'zustand';
import { bookingService, BookingSlot } from '../services/bookingService';

interface BookingState {
  slots: BookingSlot[];
  isLoading: boolean;
  error: string | null;
  fetchSlots: (date: string, serviceId: number) => Promise<void>;
  bookAppointment: (serviceId: number, date: string, time: string) => Promise<void>;
}

export const useBookingStore = create<BookingState>((set) => ({
  slots: [],
  isLoading: false,
  error: null,

  fetchSlots: async (date, serviceId) => {
    set({ isLoading: true, error: null });
    try {
      const slots = await bookingService.getAvailableSlots(date, serviceId);
      set({ slots, isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.message || 'Failed to fetch slots', 
        isLoading: false 
      });
    }
  },

  bookAppointment: async (serviceId, date, time) => {
    set({ isLoading: true, error: null });
    try {
      await bookingService.createBooking({ serviceId, date, time });
      set({ isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.message || 'Booking failed', 
        isLoading: false 
      });
      throw error;
    }
  }
}));
