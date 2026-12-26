import { createContext, useContext, useState, useEffect } from 'react'
import { authApi } from '../api/authApi'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const data = await authApi.getMe()
      setUser(data.user)
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    const data = await authApi.login(email, password)
    setUser(data.user)
    return data
  }

  const register = async (name, email, password, role = 'consumer', profilePicture = null) => {
    const data = await authApi.register(name, email, password, role, profilePicture)
    setUser(data.user)
    return data
  }

  const logout = async () => {
    await authApi.logout()
    setUser(null)
  }

  const updateProfile = async (profilePicture) => {
    const data = await authApi.updateProfile(profilePicture)
    setUser(data.user)
    return data
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
