import { create } from 'zustand';
import { serviceService, Service } from '../services/serviceService';

interface ServiceState {
  services: Service[];
  isLoading: boolean;
  error: string | null;
  fetchServices: () => Promise<void>;
}

export const useServiceStore = create<ServiceState>((set) => ({
  services: [],
  isLoading: false,
  error: null,

  fetchServices: async () => {
    set({ isLoading: true, error: null });
    try {
      const services = await serviceService.getAllServices();
      set({ services, isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.message || 'Failed to fetch services', 
        isLoading: false 
      });
    }
  },
}));
