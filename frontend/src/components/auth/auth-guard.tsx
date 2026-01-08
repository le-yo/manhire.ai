"use client"

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'

interface AuthGuardProps {
  children: React.ReactNode
  requireAuth?: boolean
  redirectTo?: string
}

export function AuthGuard({ 
  children, 
  requireAuth = true, 
  redirectTo = '/login' 
}: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [isChecking, setIsChecking] = useState(true)

  // Define public routes that don't require authentication
  const publicRoutes = ['/login', '/register', '/forgot-password', '/reset-password']
  const isPublicRoute = publicRoutes.includes(pathname)

  useEffect(() => {
    if (!isLoading) {
      if (requireAuth && !isAuthenticated && !isPublicRoute) {
        // Store the attempted URL for redirect after login
        sessionStorage.setItem('redirectAfterLogin', pathname)
        router.push(`${redirectTo}?redirect=${encodeURIComponent(pathname)}`)
        return
      }

      if (isAuthenticated && isPublicRoute) {
        // If user is authenticated and trying to access login/register, redirect to dashboard
        const redirectPath = sessionStorage.getItem('redirectAfterLogin') || '/dashboard'
        sessionStorage.removeItem('redirectAfterLogin')
        router.push(redirectPath)
        return
      }

      setIsChecking(false)
    }
  }, [isAuthenticated, isLoading, pathname, requireAuth, redirectTo, router, isPublicRoute])

  // Show loading spinner while checking authentication
  if (isLoading || isChecking) {
    return (
      <div className="h-full flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-sm text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // If authentication is required but user is not authenticated, don't render children
  if (requireAuth && !isAuthenticated && !isPublicRoute) {
    return null
  }

  // If user is authenticated and trying to access public routes, don't render children
  if (isAuthenticated && isPublicRoute) {
    return null
  }

  return <>{children}</>
}

// Higher-order component for page-level protection
export function withAuthGuard<P extends object>(
  Component: React.ComponentType<P>,
  options: { requireAuth?: boolean; redirectTo?: string } = {}
) {
  return function AuthGuardedComponent(props: P) {
    return (
      <AuthGuard {...options}>
        <Component {...props} />
      </AuthGuard>
    )
  }
}
