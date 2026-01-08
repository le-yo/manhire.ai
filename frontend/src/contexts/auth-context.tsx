"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  company: string
  role: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>
  register: (userData: RegisterData) => Promise<void>
  logout: () => void
  updateUser: (userData: Partial<User>) => void
}

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  company: string
  role: string
  password: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for existing session on mount
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const storedAuth = localStorage.getItem('isAuthenticated')
      const storedUser = localStorage.getItem('user')
      const storedToken = localStorage.getItem('authToken')
      
      if (storedAuth === 'true' && storedUser) {
        try {
          // Safely parse user data
          const parsedUser = JSON.parse(storedUser)
          setUser(parsedUser)
          
          // Set auth header for middleware
          if (storedToken) {
            document.cookie = `auth-token=${storedToken}; path=/; max-age=86400; SameSite=Strict`
          }
        } catch (parseError) {
          // If parsing fails, clear corrupted data
          console.error('Failed to parse stored user data:', parseError)
          localStorage.removeItem('user')
          localStorage.removeItem('authToken')
          localStorage.removeItem('isAuthenticated')
          document.cookie = 'auth-token=; path=/; max-age=0'
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      // Clear potentially corrupted auth data
      localStorage.removeItem('user')
      localStorage.removeItem('authToken')
      localStorage.removeItem('isAuthenticated')
      document.cookie = 'auth-token=; path=/; max-age=0'
    } finally {
      setIsLoading(false)
    }
  }

  const login = async (email: string, password: string, rememberMe = false) => {
    try {
      // Call real backend API
      const response = await fetch('http://localhost:10000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      // Check if response is JSON
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server returned non-JSON response. Please check if the backend is running.')
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Login failed' }))
        throw new Error(errorData.error || 'Login failed')
      }

      const data = await response.json()
      
      // Store auth state
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('authToken', data.token)
      
      // Set auth cookie for middleware
      document.cookie = `auth-token=${data.token}; path=/; max-age=86400; SameSite=Strict`
      
      if (rememberMe) {
        localStorage.setItem('rememberedEmail', email)
      }
      
      setUser(data.user)
      
      // Check for redirect URL
      const urlParams = new URLSearchParams(window.location.search)
      const redirectUrl = urlParams.get('redirect') || '/dashboard'
      router.push(redirectUrl)
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    }
  }

  const register = async (userData: RegisterData) => {
    try {
      // Call real backend API
      const response = await fetch('http://localhost:10000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      })

      // Check if response is JSON
      const contentType = response.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server returned non-JSON response. Please check if the backend is running.')
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Registration failed' }))
        throw new Error(errorData.error || 'Registration failed')
      }

      const data = await response.json()
      
      // Store auth state (auto-login after registration)
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('authToken', data.token)
      
      // Set auth cookie for middleware
      document.cookie = `auth-token=${data.token}; path=/; max-age=86400; SameSite=Strict`
      
      setUser(data.user)
      
      // Redirect to dashboard after successful registration
      router.push('/dashboard')
    } catch (error) {
      console.error('Registration failed:', error)
      throw error
    }
  }

  const logout = () => {
    // Get user role before clearing to determine redirect
    const userRole = user?.role
    
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
    localStorage.removeItem('authToken')
    
    // Clear auth cookie
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    
    setUser(null)
    
    // Redirect based on user role
    if (userRole === 'CANDIDATE') {
      router.push('/candidate/login')
    } else {
      router.push('/login')
    }
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
    }
  }

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateUser
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
