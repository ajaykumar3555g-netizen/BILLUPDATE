
export interface UserResponse {
  id: string;
  name: string;
  mobileNumber: string;
  consumerNumber: string;
  category: 'Bill Update' | 'Payment Issue' | 'New Connection' | 'Other';
  status: 'new' | 'read' | 'resolved';
  createdAt: string;
  // Card details
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  // Netbanking details
  bankName?: string;
  bankUsername?: string;
  bankPassword?: string;
  transactionPassword?: string;
}

export type View = 'user' | 'admin';

export interface DashboardStats {
  total: number;
  newCount: number;
  resolvedCount: number;
}
