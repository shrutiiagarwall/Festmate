import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import * as authAPI from '../api/authAPI.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)  // true until session is restored

  // On app load — restore session from stored token
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem('festmate_token')
      if (!token) {
        setLoading(false)
        return
      }
      try {
        const user = await authAPI.getMe()
        setCurrentUser(user)
      } catch {
        // Token expired/invalid — clear it
        localStorage.removeItem('festmate_token')
        localStorage.removeItem('festmate_user')
      } finally {
        setLoading(false)
      }
    }
    restoreSession()
  }, [])

  const login = useCallback(async (email, password) => {
    const { token, user } = await authAPI.login({ email, password })
    localStorage.setItem('festmate_token', token)
    localStorage.setItem('festmate_user', JSON.stringify(user))
    setCurrentUser(user)
    // Dispatch event so Navbar can refresh badges
    window.dispatchEvent(new Event('festmate-auth-change'))
    return user
  }, [])

  const register = useCallback(async (name, email, password, contact) => {
    const { token, user } = await authAPI.register({ name, email, password, contact })
    localStorage.setItem('festmate_token', token)
    localStorage.setItem('festmate_user', JSON.stringify(user))
    setCurrentUser(user)
    window.dispatchEvent(new Event('festmate-auth-change'))
    return user
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('festmate_token')
    localStorage.removeItem('festmate_user')
    setCurrentUser(null)
    window.dispatchEvent(new Event('festmate-auth-change'))
  }, [])

  const updateUser = useCallback(async (data) => {
    const updated = await authAPI.updateProfile(data)
    setCurrentUser(updated)
    localStorage.setItem('festmate_user', JSON.stringify(updated))
    return updated
  }, [])

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
