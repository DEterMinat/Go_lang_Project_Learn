export type UserRole = 'ADMIN' | 'DOCTOR' | 'STAFF' | 'CUSTOMER';
export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
export type TransactionStatus = 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED';
export type PaymentMethod = 'CREDIT_CARD' | 'CASH' | 'TRANSFER' | 'INSURANCE';
export type InvoiceStatus = 'DRAFT' | 'ISSUED' | 'VOID' | 'PAID';

export interface User {
  id: number;
  email: string;
  full_name: string;
  role: UserRole;
  phone_number?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: number;
  name: string;
  description?: string;
  price: number;
  duration_minutes: number;
  category?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: number;
  user_id: number;
  doctor_id?: number;
  service_id: number;
  start_time: string;
  end_time: string;
  status: AppointmentStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
  
  // Joined fields for convenience
  user?: User;
  doctor?: User;
  service?: Service;
}

export interface Transaction {
  id: number;
  appointment_id: number;
  amount: number;
  payment_method: PaymentMethod;
  status: TransactionStatus;
  transaction_date: string;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  totalRevenue: number;
  newPatients: number;
  occupancyHeader: number;
  growth: {
    revenue: number;
    patients: number;
  };
}
