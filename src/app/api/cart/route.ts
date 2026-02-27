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

interface AddToCartRequest {
  productId: string
  quantity: number
  variant?: {
    size?: string
    color?: string
  }
}

interface UpdateCartRequest {
  items: {
    id: string
    quantity: number
  }[]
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
  itemCount: number
  updatedAt: string
  createdAt: string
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

// Mock product database (in real app, this would be a database)
const mockProducts = new Map([
  ['prod_1', {
    id: 'prod_1',
    name: 'Wireless Headphones',
    price: 199.99,
    image: 'https://via.placeholder.com/300x300?text=Headphones',
    stock: 50
  }],
  ['prod_2', {
    id: 'prod_2',
    name: 'Smart Watch',
    price: 299.99,
    image: 'https://via.placeholder.com/300x300?text=Watch',
    stock: 30
  }],
  ['prod_3', {
    id: 'prod_3',
    name: 'Cotton T-Shirt',
    price: 24.99,
    image: 'https://via.placeholder.com/300x300?text=T-Shirt',
    stock: 100
  }],
  ['prod_4', {
    id: 'prod_4',
    name: 'Running Shoes',
    price: 79.99,
    image: 'https://via.placeholder.com/300x300?text=Shoes',
    stock: 25
  }]
])

// Mock cart storage (in real app, this would be a database)
let carts: Map<string, Cart> = new Map()

// Helper function to generate unique ID
const generateId = (prefix: string = ''): string => {
  return `${prefix}${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Helper function to get or create cart
const getOrCreateCart = async (sessionId: string, userId: string | null = null): Promise<Cart> => {
  if (carts.has(sessionId)) {
    return carts.get(sessionId)!
  }

  const now = new Date().toISOString()
  const newCart: Cart = {
    id: generateId('cart_'),
    userId,
    sessionId,
    items: [],
    subtotal: 0,
    tax: 0,
    shipping: 0,
    total: 0,
    itemCount: 0,
    updatedAt: now,
    createdAt: now
  }

  carts.set(sessionId, newCart)
  return newCart
}

// Helper function to calculate cart totals
const calculateCartTotals = (cart: Cart): Cart => {
  const subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const itemCount = cart.items.reduce((count, item) => count + item.quantity, 0)
  const tax = subtotal * 0.1 // 10% tax - in real app, this would be configurable
  const shipping = subtotal > 100 ? 0 : 10 // Free shipping over $100
  const total = subtotal + tax + shipping

  return {
    ...cart,
    subtotal,
    tax,
    shipping,
    total,
    itemCount,
    updatedAt: new Date().toISOString()
  }
}

// Helper function to get session ID from cookies or create new one
const getSessionId = async (): Promise<string> => {
  const cookieStore = await cookies()
  let sessionId = cookieStore.get('cart_session')?.value

  if (!sessionId) {
    sessionId = generateId('session_')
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

// Helper function to validate product and get details
const validateAndGetProduct = (productId: string): { valid: boolean; product?: any; error?: string } => {
  const product = mockProducts.get(productId)
  
  if (!product) {
    return { valid: false, error: 'Product not found' }
  }
  
  if (product.stock <= 0) {
    return { valid: false, error: 'Product is out of stock' }
  }
  
  return { valid: true, product }
}

// GET /api/cart - Get current cart
export async function GET() {
  try {
    const sessionId = await getSessionId()
    const userId = await getUserIdFromToken()
    const cart = await getOrCreateCart(sessionId, userId)

    // Update cart with latest product prices (in case prices changed)
    const updatedItems = cart.items.map(item => {
      const product = mockProducts.get(item.productId)
      if (product && product.price !== item.price) {
        return { ...item, price: product.price }
      }
      return item
    })

    if (JSON.stringify(cart.items) !== JSON.stringify(updatedItems)) {
      cart.items = updatedItems
      const updatedCart = calculateCartTotals(cart)
      carts.set(sessionId, updatedCart)
      return NextResponse.json<CartResponse>(
        { success: true, cart: updatedCart },
        { status: 200 }
      )
    }

    return NextResponse.json<CartResponse>(
      { success: true, cart },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error fetching cart:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to fetch cart' },
      { status: 500 }
    )
  }
}

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
  try {
    const sessionId = await getSessionId()
    const userId = await getUserIdFromToken()
    const cart = await getOrCreateCart(sessionId, userId)

    // Parse request body
    const body = await request.json() as AddToCartRequest
    const { productId, quantity, variant } = body

    // Validate input
    if (!productId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Product ID is required' },
        { status: 400 }
      )
    }

    if (!quantity || quantity < 1) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Quantity must be at least 1' },
        { status: 400 }
      )
    }

    // Validate product
    const productValidation = validateAndGetProduct(productId)
    if (!productValidation.valid) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: productValidation.error! },
        { status: 400 }
      )
    }

    const product = productValidation.product!

    // Check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId === productId && 
      JSON.stringify(item.variant) === JSON.stringify(variant)
    )

    if (existingItemIndex > -1) {
      // Update existing item quantity
      const newQuantity = cart.items[existingItemIndex].quantity + quantity
      
      // Check stock
      if (newQuantity > product.stock) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: `Only ${product.stock} items available in stock` },
          { status: 400 }
        )
      }

      cart.items[existingItemIndex].quantity = newQuantity
    } else {
      // Check stock for new item
      if (quantity > product.stock) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: `Only ${product.stock} items available in stock` },
          { status: 400 }
        )
      }

      // Add new item
      const newItem: CartItem = {
        id: generateId('item_'),
        productId,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
        variant
      }
      cart.items.push(newItem)
    }

    // Recalculate totals
    const updatedCart = calculateCartTotals(cart)
    carts.set(sessionId, updatedCart)

    return NextResponse.json<CartResponse>(
      {
        success: true,
        message: 'Item added to cart successfully',
        cart: updatedCart
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error adding item to cart:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to add item to cart' },
      { status: 500 }
    )
  }
}

// PUT /api/cart - Update multiple cart items (bulk update)
export async function PUT(request: NextRequest) {
  try {
    const sessionId = await getSessionId()
    const userId = await getUserIdFromToken()
    const cart = await getOrCreateCart(sessionId, userId)

    // Parse request body
    const body = await request.json() as UpdateCartRequest
    const { items } = body

    if (!items || !Array.isArray(items)) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Items array is required' },
        { status: 400 }
      )
    }

    // Update each item
    for (const update of items) {
      const itemIndex = cart.items.findIndex(item => item.id === update.id)
      
      if (itemIndex === -1) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: `Item ${update.id} not found in cart` },
          { status: 404 }
        )
      }

      if (update.quantity < 0) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: 'Quantity cannot be negative' },
          { status: 400 }
        )
      }

      if (update.quantity === 0) {
        // Remove item
        cart.items.splice(itemIndex, 1)
      } else {
        // Check stock
        const product = mockProducts.get(cart.items[itemIndex].productId)
        if (product && update.quantity > product.stock) {
          return NextResponse.json<ErrorResponse>(
            { success: false, message: `Only ${product.stock} items available for ${cart.items[itemIndex].name}` },
            { status: 400 }
          )
        }
        cart.items[itemIndex].quantity = update.quantity
      }
    }

    // Recalculate totals
    const updatedCart = calculateCartTotals(cart)
    carts.set(sessionId, updatedCart)

    return NextResponse.json<CartResponse>(
      {
        success: true,
        message: 'Cart updated successfully',
        cart: updatedCart
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error updating cart:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to update cart' },
      { status: 500 }
    )
  }
}

// DELETE /api/cart - Clear entire cart
export async function DELETE() {
  try {
    const sessionId = await getSessionId()
    const userId = await getUserIdFromToken()
    const cart = await getOrCreateCart(sessionId, userId)

    // Clear all items
    cart.items = []
    
    // Recalculate totals
    const updatedCart = calculateCartTotals(cart)
    carts.set(sessionId, updatedCart)

    return NextResponse.json<CartResponse>(
      {
        success: true,
        message: 'Cart cleared successfully',
        cart: updatedCart
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error clearing cart:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to clear cart' },
      { status: 500 }
    )
  }
}

// OPTIONS /api/cart - Return allowed HTTP methods
export async function OPTIONS() {
  return NextResponse.json(
    {
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
    },
    {
      status: 200,
      headers: {
        'Allow': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    }
  )
}