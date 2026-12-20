import { createContext, useContext, useState } from 'react'

// Create context with default null values
const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  token: null,
})

export const useAuth = () => useContext(AuthContext)

// Provider component for use at root level
export const AuthProvider = ({ children }) => {
  // Check for existing token on load
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('token')
    if (storedToken && storedUser) {
      return JSON.parse(storedUser)
    }
    return null
  })

  const [isAuthenticated, setIsAuthenticated] = useState(!!user)

  const login = (userData, token) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, token: localStorage.getItem('token') }}>
      {children}
    </AuthContext.Provider>
  )
}