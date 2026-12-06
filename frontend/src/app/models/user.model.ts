export interface User {
  id: number;
  username: string;
  password?: string;
  fullName: string;
  email: string;
  phone?: string;
  role: 'ADMIN' | 'STUDENT';
  department?: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  type: string;
  id: number;
  username: string;
  fullName: string;
  email: string;
  role: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  department?: string;
}
