
export enum ChargeStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELED = 'CANCELED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  balance: number;
}

export interface Charge {
  id: string;
  originatorId: string;
  originatorName: string;
  recipientId: string;
  recipientCpf: string;
  amount: number;
  description: string;
  status: ChargeStatus;
  createdAt: string;
  paymentMethod?: 'BALANCE' | 'CREDIT_CARD';
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}
