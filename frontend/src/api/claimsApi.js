import axios from 'axios'

const API_BASE_URL = '/api'

// Create axios instance with credentials enabled for cookies
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
})

// Claims API functions
export const claimsApi = {
  // Get all claims for the current user
  getClaims: async () => {
    const response = await api.get('/claims')
    return response.data
  },

  // Get a single claim by ID
  getClaim: async (id) => {
    const response = await api.get(`/claims/${id}`)
    return response.data
  },

  // Create a new claim
  createClaim: async (claimData) => {
    const response = await api.post('/claims', claimData)
    return response.data
  },

  // Update a claim
  updateClaim: async (id, claimData) => {
    const response = await api.put(`/claims/${id}`, claimData)
    return response.data
  },

  // Delete a claim
  deleteClaim: async (id) => {
    const response = await api.delete(`/claims/${id}`)
    return response.data
  },
}

export default api