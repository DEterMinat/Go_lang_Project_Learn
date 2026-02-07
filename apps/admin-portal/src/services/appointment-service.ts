import apiClient from '@/lib/api-client';
import { Appointment } from '@/types/backend';

export const appointmentService = {
  getToday: async (): Promise<Appointment[]> => {
    try {
        const response = await apiClient.get<Appointment[]>('/appointments/today');
        return response.data;
    } catch (error) {
        console.warn("Appointments fetch failed, using mock data for DEMO", error);
        return [
            {
                id: 1,
                user_id: 101,
                service_id: 5,
                start_time: new Date(Date.now() + 3600000).toISOString(),
                end_time: new Date(Date.now() + 7200000).toISOString(),
                status: 'CONFIRMED',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                user: {
                    id: 101,
                    full_name: 'Mock Patient 1',
                    email: 'mock1@example.com',
                    role: 'CUSTOMER',
                    created_at: '',
                    updated_at: ''
                },
                service: {
                    id: 5,
                    name: 'Mock Service Treatment',
                    price: 1500,
                    duration_minutes: 60,
                    is_active: true,
                    created_at: '',
                    updated_at: ''
                }
            },
             {
                id: 2,
                user_id: 102,
                service_id: 6,
                start_time: new Date(Date.now() + 10800000).toISOString(),
                end_time: new Date(Date.now() + 14400000).toISOString(),
                status: 'PENDING',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                user: {
                    id: 102,
                    full_name: 'Mock Patient 2',
                    email: 'mock2@example.com',
                    role: 'CUSTOMER',
                    created_at: '',
                    updated_at: ''
                },
                service: {
                    id: 6,
                    name: 'Mock Facial Deluxe',
                    price: 3500,
                    duration_minutes: 90,
                    is_active: true,
                    created_at: '',
                    updated_at: ''
                }
            }
        ];
    }
  },
  
  getById: async (id: number): Promise<Appointment> => {
    const response = await apiClient.get<Appointment>(`/appointments/${id}`);
    return response.data;
  },
  
  create: async (data: Partial<Appointment>): Promise<Appointment> => {
    const response = await apiClient.post<Appointment>('/appointments', data);
    return response.data;
  }
};
