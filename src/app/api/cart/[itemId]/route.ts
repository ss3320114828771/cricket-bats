import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image: string
  variant?: {
    size?: string
    color?: string
  }
}

interface Cart {
  id: string
  userId: string | null
  sessionId: string
  items: CartItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  updatedAt: string
}

interface CartResponse {
  success: boolean
  message?: string
  cart?: Cart
  item?: CartItem
}

interface ErrorResponse {
  success: boolean
  message: string
}

// Mock cart storage (in real app, this would be a database)
let carts: Map<string, Cart> = new Map()

// Helper function to get or create cart
const getOrCreateCart = async (sessionId: string, userId: string | null = null): Promise<Cart> => {
  if (carts.has(sessionId)) {
    return carts.get(sessionId)!
  }

  const newCart: Cart = {
    id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId,
    sessionId,
    items: [],
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    updatedAt: new Date().toISOString()
  }

  carts.set(sessionId, newCart)
  return newCart
}

// Helper function to calculate cart totals
const calculateCartTotals = (cart: Cart): Cart => {
  const subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1 // 10% tax - in real app, this would be configurable
  const shipping = subtotal > 100 ? 0 : 10 // Free shipping over $100
  const total = subtotal + tax + shipping

  return {
    ...cart,
    subtotal,
    tax,
    shipping,
    total,
    updatedAt: new Date().toISOString()
  }
}

// Helper function to get session ID from cookies or create new one
const getSessionId = async (): Promise<string> => {
  const cookieStore = await cookies()
  let sessionId = cookieStore.get('cart_session')?.value

  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    cookieStore.set({
      name: 'cart_session',
      value: sessionId,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/'
    })
  }

  return sessionId
}

// Helper function to get user ID from auth token (if authenticated)
const getUserIdFromToken = async (): Promise<string | null> => {
  const cookieStore = await cookies()
  const authToken = cookieStore.get('auth_token')?.value

  if (!authToken) {
    return null
  }

  try {
    const userData = JSON.parse(Buffer.from(authToken, 'base64').toString())
    return userData.userId || null
  } catch {
    return null
  }
}

// GET /api/cart/[itemId] - Get specific cart item
export async function GET(
  request: NextRequest,
  { params }: { params: { itemId: string } }
) {
  try {
    const itemId = params.itemId
    const sessionId = await getSessionId()
    const cart = await getOrCreateCart(sessionId)

    const item = cart.items.find(item => item.id === itemId)

    if (!item) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Cart item not found' },
        { status: 404 }
      )
    }

    return NextResponse.json<CartResponse>(
      {
        success: true,
        item
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error fetching cart item:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to fetch cart item' },
      { status: 500 }
    )
  }
}

// PUT /api/cart/[itemId] - Update cart item quantity
export async function PUT(
  request: NextRequest,
  { params }: { params: { itemId: string } }
) {
  try {
    const itemId = params.itemId
    const sessionId = await getSessionId()
    const userId = await getUserIdFromToken()
    const cart = await getOrCreateCart(sessionId, userId)

    // Parse request body
    const body = await request.json()
    const { quantity } = body

    // Validate quantity
    if (quantity === undefined) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Quantity is required' },
        { status: 400 }
      )
    }

    if (typeof quantity !== 'number' || quantity < 0) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Quantity must be a positive number' },
        { status: 400 }
      )
    }

    // Find item in cart
    const itemIndex = cart.items.findIndex(item => item.id === itemId)

    if (itemIndex === -1) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Cart item not found' },
        { status: 404 }
      )
    }

    // Update quantity or remove if quantity is 0
    if (quantity === 0) {
      cart.items.splice(itemIndex, 1)
    } else {
      cart.items[itemIndex].quantity = quantity
    }

    // Recalculate totals
    const updatedCart = calculateCartTotals(cart)
    carts.set(sessionId, updatedCart)

    return NextResponse.json<CartResponse>(
      {
        success: true,
        message: quantity === 0 ? 'Item removed from cart' : 'Cart updated successfully',
        cart: updatedCart
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error updating cart item:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to update cart item' },
      { status: 500 }
    )
  }
}

// PATCH /api/cart/[itemId] - Partially update cart item (e.g., update variant)
export async function PATCH(
  request: NextRequest,
  { params }: { params: { itemId: string } }
) {
  try {
    const itemId = params.itemId
    const sessionId = await getSessionId()
    const userId = await getUserIdFromToken()
    const cart = await getOrCreateCart(sessionId, userId)

    // Parse request body
    const body = await request.json()
    const { variant } = body

    if (!variant) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Variant information is required' },
        { status: 400 }
      )
    }

    // Find item in cart
    const itemIndex = cart.items.findIndex(item => item.id === itemId)

    if (itemIndex === -1) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Cart item not found' },
        { status: 404 }
      )
    }

    // Update item variant
    cart.items[itemIndex].variant = {
      ...cart.items[itemIndex].variant,
      ...variant
    }

    // Recalculate totals
    const updatedCart = calculateCartTotals(cart)
    carts.set(sessionId, updatedCart)

    return NextResponse.json<CartResponse>(
      {
        success: true,
        message: 'Cart item updated successfully',
        cart: updatedCart,
        item: cart.items[itemIndex]
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error updating cart item variant:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to update cart item' },
      { status: 500 }
    )
  }
}

// DELETE /api/cart/[itemId] - Remove item from cart
export async function DELETE(
  request: NextRequest,
  { params }: { params: { itemId: string } }
) {
  try {
    const itemId = params.itemId
    const sessionId = await getSessionId()
    const userId = await getUserIdFromToken()
    const cart = await getOrCreateCart(sessionId, userId)

    // Find item in cart
    const itemIndex = cart.items.findIndex(item => item.id === itemId)

    if (itemIndex === -1) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Cart item not found' },
        { status: 404 }
      )
    }

    // Remove item from cart
    cart.items.splice(itemIndex, 1)

    // Recalculate totals
    const updatedCart = calculateCartTotals(cart)
    carts.set(sessionId, updatedCart)

    return NextResponse.json<CartResponse>(
      {
        success: true,
        message: 'Item removed from cart',
        cart: updatedCart
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error removing cart item:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to remove cart item' },
      { status: 500 }
    )
  }
}

// OPTIONS /api/cart/[itemId] - Return allowed HTTP methods
export async function OPTIONS() {
  return NextResponse.json(
    {
      methods: ['GET', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
    },
    {
      status: 200,
      headers: {
        'Allow': 'GET, PUT, PATCH, DELETE, OPTIONS'
      }
    }
  )
}