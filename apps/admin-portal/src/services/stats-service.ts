import apiClient from '@/lib/api-client';
import { DashboardStats } from '@/types/backend';

export const statsService = {
  getOverview: async (): Promise<DashboardStats> => {
    try {
        const response = await apiClient.get<DashboardStats>('/stats/overview');
        return response.data;
    } catch (error) {
        console.warn("Basic stats fetch failed, using mock data for DEMO", error);
        return {
            totalRevenue: 1240000,
            newPatients: 124,
            occupancyHeader: 92,
            growth: { revenue: 14.2, patients: 5.2 }
        };
    }
  }
};
