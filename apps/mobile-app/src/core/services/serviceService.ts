import apiClient from './apiClient';

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: number;
  category?: string;
  image?: any; // Supports require() or { uri: string }
}

export const serviceService = {
  getAllServices: async (): Promise<Service[]> => {
    try {
      const response = await apiClient.get('/services');
      return response.data;
    } catch (error) {
      console.warn('Offline mode: Using mock services data', (error as any).message);
      // Fallback mock data for development
      return [
        {
          id: 1,
          name: 'Thermage FLX',
          description: 'Skin tightening & lifting',
          price: 45000,
          duration: 60,
          category: 'Facial',
          image: require('../../../assets/services/thermage.png'),
        },
        {
          id: 2,
          name: 'HIFU Treatment',
          description: 'Non-invasive facelift',
          price: 15000,
          duration: 45,
          category: 'Facial',
          image: require('../../../assets/services/hifu.png'),
        },
        {
          id: 3,
          name: 'IV Drip Therapy',
          description: 'Vitamin infusion',
          price: 2900,
          duration: 30,
          category: 'Body',
          image: require('../../../assets/services/iv_drip.png'),
        },
      ];
    }
  },

  getServiceById: async (id: number): Promise<Service> => {
    try {
      const response = await apiClient.get(`/services/${id}`);
      return response.data;
    } catch (error) {
      console.warn(`Error fetching service ${id}, using mock data:`, error);
      // Fallback mock
      return {
        id: id,
        name: 'Thermage FLX (Mock)',
        description: 'Skin tightening & lifting (Mock Data)',
        price: 45000,
        duration: 60,
        category: 'Facial',
      };
    }
  }
};
