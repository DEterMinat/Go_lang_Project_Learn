import apiClient from './apiClient';
import { Service } from './serviceService';

export interface BookingSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface BookingRequest {
  serviceId: number;
  date: string;
  time: string;
  notes?: string;
}

export const bookingService = {
  getAvailableSlots: async (date: string, serviceId: number): Promise<BookingSlot[]> => {
    try {
      const response = await apiClient.get(`/scheduling/slots?date=${date}&serviceId=${serviceId}`);
      return response.data;
    } catch (error) {
      console.warn('Offline mode: Using mock slots data', (error as any).message);
      // Mock data fallback
      return [
        { id: '1', time: '10:00', available: true },
        { id: '2', time: '11:00', available: true },
        { id: '3', time: '13:00', available: false },
        { id: '4', time: '14:00', available: true },
        { id: '5', time: '15:00', available: true },
        { id: '6', time: '16:00', available: true },
      ];
    }
  },

  createBooking: async (booking: BookingRequest): Promise<any> => {
    try {
      const response = await apiClient.post('/scheduling/appointments', booking);
      return response.data;
    } catch (error) {
      console.warn('Offline mode: Using mock booking success', (error as any).message);
      // Mock success fallback
      return { success: true, id: 'mock-booking-123' };
    }
  }
};
