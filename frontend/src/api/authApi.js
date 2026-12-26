import axios from 'axios'

const API_BASE_URL = '/api'

// Create axios instance with credentials enabled for cookies
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
})

// Auth API functions
export const authApi = {
  // Register a new user
  register: async (name, email, password, role = 'consumer', profilePicture = null) => {
    const response = await api.post('/auth/register', { name, email, password, role, profilePicture })
    return response.data
  },

  // Login user
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  // Logout user
  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },

  // Get current user (protected)
  getMe: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },
  updateProfile: async (profilePicture) => {
    const response = await api.put('/auth/profile', { profilePicture })
    return response.data
  },
}

export default api
