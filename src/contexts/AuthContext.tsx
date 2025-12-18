import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, LoginRequest, RegisterRequest, AuthResponse } from '../types'
import { apiRequest } from '../services/api'
import { API_CONFIG } from '../config/api'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Error parsing user:', error)
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (credentials: LoginRequest) => {
    try {
      const data = await apiRequest<AuthResponse>(API_CONFIG.ENDPOINTS.LOGIN, {
        method: 'POST',
        data: credentials,
      })

      const userData = data.user || data
      setUser(userData as User)
      localStorage.setItem('user', JSON.stringify(userData))
      
      if (data.token || data.access) {
        localStorage.setItem('token', data.token || data.access || '')
      }
    } catch (error: any) {
      throw new Error(error.detail || error.message || 'Đăng nhập thất bại')
    }
  }

  const register = async (data: RegisterRequest) => {
    try {
      const response = await apiRequest<AuthResponse>(API_CONFIG.ENDPOINTS.REGISTER, {
        method: 'POST',
        data,
      })

      const userData = response.user || response
      setUser(userData as User)
      localStorage.setItem('user', JSON.stringify(userData))
      
      if (response.token || response.access) {
        localStorage.setItem('token', response.token || response.access || '')
      }
    } catch (error: any) {
      throw new Error(error.detail || error.message || 'Đăng ký thất bại')
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

