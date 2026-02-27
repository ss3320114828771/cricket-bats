import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

interface RegisterRequest {
  name: string
  email: string
  password: string
  confirmPassword: string
}

interface RegisterResponse {
  success: boolean
  message?: string
  user?: {
    id: string
    name: string
    email: string
    role: 'user' | 'admin' | 'manager' | 'editor'
    avatar?: string | null
  }
  token?: string
  errors?: {
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
  }
}

interface UserData {
  userId: string
  email: string
  role: string
  exp: number
}

// Mock user database - in real app, this would be a real database
let mockUsers = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@example.com',
    password: 'admin123', // In real app, passwords would be hashed
    role: 'admin' as const,
    avatar: null,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Jane Manager',
    email: 'manager@example.com',
    password: 'manager123',
    role: 'manager' as const,
    avatar: null,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Bob Editor',
    email: 'editor@example.com',
    password: 'editor123',
    role: 'editor' as const,
    avatar: null,
    createdAt: new Date().toISOString()
  }
]

// Rate limiting map (simple implementation)
const rateLimit = new Map<string, { count: number; timestamp: number }>()
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour
const RATE_LIMIT_MAX = 3 // Max 3 registration attempts per hour per IP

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
          return NextResponse.json<RegisterResponse>(
            { 
              success: false, 
              message: 'Too many registration attempts. Please try again later.' 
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
    const body = await request.json() as RegisterRequest
    const { name, email, password, confirmPassword } = body

    // Initialize errors object
    const errors: RegisterResponse['errors'] = {}

    // Validate name
    if (!name || name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters long'
    } else if (name.trim().length > 50) {
      errors.name = 'Name must be less than 50 characters'
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email) {
      errors.email = 'Email is required'
    } else if (!emailRegex.test(email)) {
      errors.email = 'Invalid email format'
    }

    // Check if email already exists
    if (email && emailRegex.test(email)) {
      const existingUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase())
      if (existingUser) {
        errors.email = 'Email already registered'
      }
    }

    // Validate password
    if (!password) {
      errors.password = 'Password is required'
    } else if (password.length < 8) {
      errors.password = 'Password must be at least 8 characters long'
    } else if (!/[A-Z]/.test(password)) {
      errors.password = 'Password must contain at least one uppercase letter'
    } else if (!/[a-z]/.test(password)) {
      errors.password = 'Password must contain at least one lowercase letter'
    } else if (!/[0-9]/.test(password)) {
      errors.password = 'Password must contain at least one number'
    }

    // Validate confirm password
    if (!confirmPassword) {
      errors.confirmPassword = 'Please confirm your password'
    } else if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    // If there are validation errors, return them
    if (Object.keys(errors).length > 0) {
      // Increment rate limit on failed attempt
      const currentRateLimit = rateLimit.get(ip)
      if (currentRateLimit) {
        rateLimit.set(ip, { 
          ...currentRateLimit, 
          count: currentRateLimit.count + 1 
        })
      }

      return NextResponse.json<RegisterResponse>(
        { 
          success: false, 
          message: 'Validation failed',
          errors 
        },
        { status: 400 }
      )
    }

    // Create new user (in real app, hash password and save to database)
    const registeredUser = {
      id: String(mockUsers.length + 1),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: password, // In real app, this should be hashed with bcrypt
      role: 'user' as const,
      avatar: null,
      createdAt: new Date().toISOString()
    }

    // Add to mock database
    mockUsers.push()

    // Generate JWT token (in real app, use a proper JWT library)
    const token = Buffer.from(
      JSON.stringify({
        userId: registeredUser.id,
        email: registeredUser.email,
        role: registeredUser.role,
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
    const { password: _, ...userWithoutPassword } = registeredUser

    // Return success response
    return NextResponse.json<RegisterResponse>(
      {
        success: true,
        message: 'Registration successful',
        user: userWithoutPassword,
        token
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Registration error:', error)
    
    return NextResponse.json<RegisterResponse>(
      { 
        success: false, 
        message: 'An error occurred during registration. Please try again.' 
      },
      { status: 500 }
    )
  }
}

// GET endpoint to check if registration is enabled (optional)
export async function GET() {
  try {
    // You can add logic here to check if registration is enabled
    // For example, check if site is in maintenance mode, etc.
    
    return NextResponse.json(
      { 
        enabled: true,
        message: 'Registration is currently open'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Registration status check error:', error)
    return NextResponse.json(
      { enabled: false, message: 'Error checking registration status' },
      { status: 500 }
    )
  }
}