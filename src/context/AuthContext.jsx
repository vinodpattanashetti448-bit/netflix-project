/**
 * AuthContext - Manages authentication state with localStorage persistence
 * Frontend-only auth: no backend; users stored in localStorage
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'netfixs_users'
const CURRENT_USER_KEY = 'netfixs_current_user'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // On mount: restore current user from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CURRENT_USER_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setUser(parsed)
      }
    } catch (e) {
      console.error('Auth restore failed:', e)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = useCallback((email, password) => {
    const usersJson = localStorage.getItem(STORAGE_KEY)
    const users = usersJson ? JSON.parse(usersJson) : []
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) return false
    const { password: _, ...userWithoutPassword } = found
    setUser(userWithoutPassword)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword))
    return true
  }, [])

  const signUp = useCallback((name, email, password) => {
    const usersJson = localStorage.getItem(STORAGE_KEY)
    const users = usersJson ? JSON.parse(usersJson) : []
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) return false
    const newUser = { name, email, password }
    users.push(newUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    const { password: _, ...userWithoutPassword } = newUser
    setUser(userWithoutPassword)
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword))
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(CURRENT_USER_KEY)
  }, [])

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signUp,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
