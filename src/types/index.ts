export interface User {
  id: number
  username: string
  email: string
  full_name: string
  phone?: string
  role?: string
  avatar?: string
}

export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
  full_name: string
  phone?: string
}

export interface AuthResponse {
  user: User
  token?: string
  access?: string
  refresh?: string
}

export interface NewsItem {
  id: number
  title: string
  content: string
  summary?: string
  category: string
  image?: string
  created_at: string
  updated_at: string
  author?: string
}

export interface Company {
  id: number
  name: string
  description?: string
  commander?: string
}

export interface Soldier {
  id: number
  name: string
  rank: string
  company_id: number
  company_name?: string
  phone?: string
  email?: string
  status?: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp?: string
}

export interface NewsMonth {
  id: number
  month: string
  year: number
  created_at: string
}

export interface QuanNhan {
  id: number
  ho_ten: string
  don_vi: string
  chuc_vu: string
  xep_loai?: string
}

