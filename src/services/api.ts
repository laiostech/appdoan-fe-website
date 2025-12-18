import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'
import { API_CONFIG, buildApiUrl } from '../config/api'

const axiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const apiRequest = async <T = any>(
  endpoint: string,
  options?: AxiosRequestConfig
): Promise<T> => {
  try {
    const response: AxiosResponse<T> = await axiosInstance({
      url: endpoint,
      ...options,
    })
    return response.data
  } catch (error: any) {
    console.error('API Request Error:', error)
    throw error.response?.data || error
  }
}

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append('image', file)

  try {
    const response = await axiosInstance.post(
      API_CONFIG.ENDPOINTS.IMAGES_UPLOAD,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return `${API_CONFIG.BASE_URL}/api/images/${response.data.id}_${file.name}`
  } catch (error: any) {
    console.error('Image upload error:', error)
    throw error
  }
}

export default axiosInstance

