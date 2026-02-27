import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

interface LoginRequest {
  email: string
  password: string
}

interface LoginResponse {
  success: boolean
  message?: string
  user?: {
    id: string
    name: string
    email: string
    role: 'admin' | 'manager' | 'editor'
    avatar?: string | null
  }
  token?: string
}

interface UserData {
  userId: string
  email: string
  role: string
  exp: number
}

// Mock user database - in real app, this would be a real database
const mockUsers = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@example.com',
    password: 'admin123', // In real app, passwords would be hashed
    role: 'admin' as const,
    avatar: null
  },
  {
    id: '2',
    name: 'Jane Manager',
    email: 'manager@example.com',
    password: 'manager123',
    role: 'manager' as const,
    avatar: null
  },
  {
    id: '3',
    name: 'Bob Editor',
    email: 'editor@example.com',
    password: 'editor123',
    role: 'editor' as const,
    avatar: null
  }
]

// Rate limiting map (simple implementation)
const rateLimit = new Map<string, { count: number; timestamp: number }>()
const RATE_LIMIT_WINDOW = 15 * 60 * 1000 // 15 minutes
const RATE_LIMIT_MAX = 5 // Max 5 attempts per window

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown'
    
    // Check rate limit
    const now = Date.now()
    const userRateLimit = rateLimit.get(ip)
    
    if (userRateLimit) {
      if (now - userRateLimit.timestamp < RATE_LIMIT_WINDOW) {
        if (userRateLimit.count >= RATE_LIMIT_MAX) {
          return NextResponse.json<LoginResponse>(
            { 
              success: false, 
              message: 'Too many login attempts. Please try again later.' 
            },
            { status: 429 }
          )
        }
      } else {
        // Reset rate limit for new window
        rateLimit.set(ip, { count: 1, timestamp: now })
      }
    } else {
      rateLimit.set(ip, { count: 1, timestamp: now })
    }

    // Parse request body
    const body = await request.json() as LoginRequest
    const { email, password } = body

    // Validate input
    if (!email || !password) {
      return NextResponse.json<LoginResponse>(
        { 
          success: false, 
          message: 'Email and password are required' 
        },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json<LoginResponse>(
        { 
          success: false, 
          message: 'Invalid email format' 
        },
        { status: 400 }
      )
    }

    // Find user (in real app, query database)
    const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase())

    // Check if user exists and password matches (in real app, compare hashed passwords)
    if (!user || user.password !== password) {
      // Increment rate limit on failed attempt
      const currentRateLimit = rateLimit.get(ip)
      if (currentRateLimit) {
        rateLimit.set(ip, { 
          ...currentRateLimit, 
          count: currentRateLimit.count + 1 
        })
      }

      return NextResponse.json<LoginResponse>(
        { 
          success: false, 
          message: 'Invalid email or password' 
        },
        { status: 401 }
      )
    }

    // Generate JWT token (in real app, use a proper JWT library)
    // This is a simple example - in production, use a proper JWT implementation
    const token = Buffer.from(
      JSON.stringify({
        userId: user.id,
        email: user.email,
        role: user.role,
        exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
      })
    ).toString('base64')

    // Set HTTP-only cookie with the token
    const cookieStore = await cookies()
    cookieStore.set({
      name: 'auth_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/'
    })

    // Set a non-HTTP-only cookie for client-side auth check
    cookieStore.set({
      name: 'is_authenticated',
      value: 'true',
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/'
    })

    // Remove password from user object before sending
    const { password: _, ...userWithoutPassword } = user

    // Return success response
    return NextResponse.json<LoginResponse>(
      {
        success: true,
        message: 'Login successful',
        user: userWithoutPassword,
        token // In production, you might want to send this only if needed
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Login error:', error)
    
    return NextResponse.json<LoginResponse>(
      { 
        success: false, 
        message: 'An error occurred during login. Please try again.' 
      },
      { status: 500 }
    )
  }
}

// Optional: GET endpoint to check if user is already authenticated
export async function GET() {
  try {
    const cookieStore = await cookies()
    const authToken = cookieStore.get('auth_token')?.value

    if (!authToken) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      )
    }

    // In real app, verify JWT token
    try {
      const userData = JSON.parse(Buffer.from(authToken, 'base64').toString()) as UserData
      
      // Check if token is expired
      if (userData.exp < Date.now()) {
        cookieStore.delete('auth_token')
        cookieStore.delete('is_authenticated')
        return NextResponse.json(
          { authenticated: false, message: 'Token expired' },
          { status: 401 }
        )
      }

      return NextResponse.json(
        { 
          authenticated: true,
          user: {
            id: userData.userId,
            email: userData.email,
            role: userData.role
          }
        },
        { status: 200 }
      )
    } catch {
      // Invalid token
      cookieStore.delete('auth_token')
      cookieStore.delete('is_authenticated')
      return NextResponse.json(
        { authenticated: false, message: 'Invalid token' },
        { status: 401 }
      )
    }
  } catch (error) {
    console.error('Auth check error:', error)
    return NextResponse.json(
      { authenticated: false, message: 'Error checking authentication' },
      { status: 500 }
    )
  }
}