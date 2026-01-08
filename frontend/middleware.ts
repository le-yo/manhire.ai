import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define public routes that don't require authentication
const publicRoutes = [
  '/login',
  '/register',
  '/forgot-password',
  '/reset-password',
  '/candidate',
  '/candidate/login',
  '/candidate/register',
  '/candidate/forgot-password',
  '/clear-session',
  '/',
  '/api/auth/login',
  '/api/auth/register',
  '/api/auth/refresh',
  '/api/auth/forgot-password',
  '/api/candidate/auth/login',
  '/api/candidate/auth/register'
]

// Define API routes that should be protected
const protectedApiRoutes = [
  '/api/jobs',
  '/api/applications',
  '/api/users',
  '/api/dashboard'
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Skip middleware for static files, images, and Next.js internals
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/static/') ||
    pathname.includes('.') ||
    pathname.startsWith('/favicon')
  ) {
    return NextResponse.next()
  }

  // Check if the current route is public FIRST
  const isPublicRoute = publicRoutes.some(route => {
    if (route === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(route)
  })

  // ALWAYS allow access to public routes for unauthenticated users
  // This is the key fix - check public routes BEFORE authentication
  if (isPublicRoute) {
    const isAuthenticated = checkAuthentication(request)
    
    // If not authenticated, always allow access to public routes
    if (!isAuthenticated) {
      return NextResponse.next()
    }
    
    // If authenticated, handle login/register page redirects
    // but still allow access to other public routes
    const userRole = getUserRole(request)
    
    // HR login/register redirects (only if authenticated as HR)
    if ((pathname === '/login' || pathname === '/register') && userRole && userRole !== 'CANDIDATE') {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    
    // Candidate login/register redirects (only if authenticated as candidate)
    if ((pathname === '/candidate/login' || pathname === '/candidate/register') && userRole === 'CANDIDATE') {
      return NextResponse.redirect(new URL('/candidate/dashboard', request.url))
    }
    
    // Root redirect based on role
    if (pathname === '/' && userRole) {
      if (userRole === 'CANDIDATE') {
        return NextResponse.redirect(new URL('/candidate/dashboard', request.url))
      } else {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }
    }
    
    // Allow access to all other public routes
    return NextResponse.next()
  }

  // Get authentication status for protected routes
  const isAuthenticated = checkAuthentication(request)
  
  // If user is not authenticated and trying to access protected route
  if (!isAuthenticated) {
    // For API routes, return 401
    if (pathname.startsWith('/api/')) {
      return new NextResponse(
        JSON.stringify({ error: 'Unauthorized' }),
        { 
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }
    
    // For page routes, redirect to appropriate login based on path
    if (pathname.startsWith('/candidate/')) {
      const loginUrl = new URL('/candidate/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    } else {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // If we reach here, user is authenticated and accessing a protected route
  // Allow access
  return NextResponse.next()
}

function getUserRole(request: NextRequest): string | null {
  // Try to get role from a custom header or cookie
  const roleHeader = request.headers.get('x-user-role')
  if (roleHeader) {
    return roleHeader
  }
  
  // In a real implementation, you would decode the JWT token from the cookie
  // For now, we'll return null and let the client-side handle role-based routing
  return null
}

function checkAuthentication(request: NextRequest): boolean {
  // Check for JWT token in Authorization header
  const authHeader = request.headers.get('authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    // In a real app, you would validate the JWT token here
    return true
  }

  // Check for authentication cookie
  const authCookie = request.cookies.get('auth-token')
  if (authCookie) {
    return true
  }

  // Check for localStorage-based auth (for client-side routing)
  // Since middleware runs on server, we need to check cookies or headers
  // We'll use a custom header that the client can set
  const clientAuth = request.headers.get('x-client-auth')
  if (clientAuth === 'true') {
    return true
  }

  return false
}

// Configure which routes this middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
