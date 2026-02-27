import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

interface OrderItem {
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

interface CreateOrderRequest {
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  billingAddress?: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  items: {
    productId: string
    quantity: number
    variant?: {
      size?: string
      color?: string
    }
  }[]
  paymentMethod: string
  shippingMethod: string
  notes?: string
}

interface Order {
  id: string
  orderNumber: string
  userId: string | null
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  billingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  paymentMethod: string
  shippingMethod: string
  trackingNumber?: string
  notes?: string
  createdAt: string
  updatedAt: string
}

interface OrdersResponse {
  success: boolean
  message?: string
  orders?: Order[]
  order?: Order
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

interface ErrorResponse {
  success: boolean
  message: string
  errors?: Record<string, string>
}

// Mock products database for validation
const mockProducts = new Map([
  ['prod_1', {
    id: 'prod_1',
    name: 'Wireless Headphones',
    price: 199.99,
    image: 'https://via.placeholder.com/100x100?text=Headphones',
    stock: 50
  }],
  ['prod_2', {
    id: 'prod_2',
    name: 'Smart Watch',
    price: 299.99,
    image: 'https://via.placeholder.com/100x100?text=Watch',
    stock: 30
  }],
  ['prod_3', {
    id: 'prod_3',
    name: 'Cotton T-Shirt',
    price: 24.99,
    image: 'https://via.placeholder.com/100x100?text=T-Shirt',
    stock: 100
  }],
  ['prod_4', {
    id: 'prod_4',
    name: 'Running Shoes',
    price: 79.99,
    image: 'https://via.placeholder.com/100x100?text=Shoes',
    stock: 25
  }]
])

// Mock orders database (in real app, this would be a database)
let orders: Map<string, Order> = new Map()

// Initialize with some mock orders
const initializeMockOrders = () => {
  const now = new Date().toISOString()
  
  const mockOrders: Order[] = [
    {
      id: 'order_1',
      orderNumber: 'ORD-2024-001',
      userId: '1',
      customerInfo: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1 234-567-8901'
      },
      shippingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      billingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      items: [
        {
          id: 'item_1',
          productId: 'prod_1',
          name: 'Wireless Headphones',
          price: 199.99,
          quantity: 2,
          image: 'https://via.placeholder.com/100x100?text=Headphones'
        }
      ],
      subtotal: 399.98,
      tax: 39.99,
      shipping: 0,
      discount: 0,
      total: 439.97,
      status: 'delivered',
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card',
      shippingMethod: 'Standard Shipping',
      trackingNumber: 'TRK123456789',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-18T14:20:00Z'
    },
    {
      id: 'order_2',
      orderNumber: 'ORD-2024-002',
      userId: '2',
      customerInfo: {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+1 234-567-8902'
      },
      shippingAddress: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA'
      },
      billingAddress: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA'
      },
      items: [
        {
          id: 'item_2',
          productId: 'prod_2',
          name: 'Smart Watch',
          price: 299.99,
          quantity: 1,
          image: 'https://via.placeholder.com/100x100?text=Watch'
        }
      ],
      subtotal: 299.99,
      tax: 29.99,
      shipping: 10,
      discount: 0,
      total: 339.98,
      status: 'processing',
      paymentStatus: 'paid',
      paymentMethod: 'PayPal',
      shippingMethod: 'Express Shipping',
      createdAt: '2024-01-16T14:20:00Z',
      updatedAt: '2024-01-16T14:20:00Z'
    }
  ]

  mockOrders.forEach(order => {
    orders.set(order.id, order)
  })
}

// Initialize mock orders
initializeMockOrders()

// Helper function to generate unique ID
const generateId = (prefix: string = ''): string => {
  return `${prefix}${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Helper function to generate order number
const generateOrderNumber = (): string => {
  const date = new Date()
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `ORD-${year}-${month}-${random}`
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

// GET /api/orders - Get all orders (with filtering and pagination)
export async function GET(request: NextRequest) {
  try {
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Get query parameters
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')
    const paymentStatus = searchParams.get('paymentStatus')
    const search = searchParams.get('search')?.toLowerCase()
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    // Get all orders
    let ordersList = Array.from(orders.values())

    // Filter by user (regular users see only their orders, admins see all)
    const isAdmin = userId === '1' // Mock admin check
    if (!isAdmin) {
      ordersList = ordersList.filter(order => order.userId === userId)
    }

    // Apply filters
    if (status) {
      ordersList = ordersList.filter(order => order.status === status)
    }

    if (paymentStatus) {
      ordersList = ordersList.filter(order => order.paymentStatus === paymentStatus)
    }

    if (search) {
      ordersList = ordersList.filter(order => 
        order.orderNumber.toLowerCase().includes(search) ||
        order.customerInfo.name.toLowerCase().includes(search) ||
        order.customerInfo.email.toLowerCase().includes(search)
      )
    }

    if (startDate) {
      const start = new Date(startDate).getTime()
      ordersList = ordersList.filter(order => new Date(order.createdAt).getTime() >= start)
    }

    if (endDate) {
      const end = new Date(endDate).getTime()
      ordersList = ordersList.filter(order => new Date(order.createdAt).getTime() <= end)
    }

    // Apply sorting
    ordersList.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Order]
      let bValue: any = b[sortBy as keyof Order]

      if (sortBy === 'total' || sortBy === 'subtotal') {
        aValue = aValue || 0
        bValue = bValue || 0
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    // Apply pagination
    const total = ordersList.length
    const totalPages = Math.ceil(total / limit)
    const start = (page - 1) * limit
    const end = start + limit
    const paginatedOrders = ordersList.slice(start, end)

    return NextResponse.json<OrdersResponse>(
      {
        success: true,
        orders: paginatedOrders,
        pagination: {
          page,
          limit,
          total,
          totalPages
        }
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

// POST /api/orders - Create a new order
export async function POST(request: NextRequest) {
  try {
    const userId = await getUserIdFromToken()
    
    // Parse request body
    const body = await request.json() as CreateOrderRequest
    const { customerInfo, shippingAddress, billingAddress, items, paymentMethod, shippingMethod, notes } = body

    // Validate required fields
    const errors: Record<string, string> = {}

    if (!customerInfo?.name) errors.customerName = 'Customer name is required'
    if (!customerInfo?.email) errors.customerEmail = 'Customer email is required'
    if (!customerInfo?.phone) errors.customerPhone = 'Customer phone is required'
    
    if (!shippingAddress?.street) errors.shippingStreet = 'Shipping street is required'
    if (!shippingAddress?.city) errors.shippingCity = 'Shipping city is required'
    if (!shippingAddress?.state) errors.shippingState = 'Shipping state is required'
    if (!shippingAddress?.zipCode) errors.shippingZipCode = 'Shipping zip code is required'
    if (!shippingAddress?.country) errors.shippingCountry = 'Shipping country is required'
    
    if (!items || items.length === 0) errors.items = 'At least one item is required'
    if (!paymentMethod) errors.paymentMethod = 'Payment method is required'
    if (!shippingMethod) errors.shippingMethod = 'Shipping method is required'

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (customerInfo?.email && !emailRegex.test(customerInfo.email)) {
      errors.customerEmail = 'Invalid email format'
    }

    // Validate phone format (simple validation)
    const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/
    if (customerInfo?.phone && !phoneRegex.test(customerInfo.phone.replace(/\s/g, ''))) {
      errors.customerPhone = 'Invalid phone number format'
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json<ErrorResponse>(
        { 
          success: false, 
          message: 'Validation failed',
          errors
        },
        { status: 400 }
      )
    }

    // Validate items and calculate totals
    let subtotal = 0
    const orderItems: OrderItem[] = []

    for (const item of items) {
      const product = mockProducts.get(item.productId)
      
      if (!product) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: `Product ${item.productId} not found` },
          { status: 400 }
        )
      }

      if (item.quantity < 1) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: `Invalid quantity for product ${product.name}` },
          { status: 400 }
        )
      }

      if (item.quantity > product.stock) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: `Only ${product.stock} units of ${product.name} available` },
          { status: 400 }
        )
      }

      const orderItem: OrderItem = {
        id: generateId('item_'),
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        image: product.image,
        variant: item.variant
      }

      orderItems.push(orderItem)
      subtotal += product.price * item.quantity
    }

    // Calculate totals
    const tax = subtotal * 0.1 // 10% tax
    const shipping = subtotal > 100 ? 0 : 10 // Free shipping over $100
    const discount = 0 // No discount by default
    const total = subtotal + tax + shipping - discount

    // Create new order
    const now = new Date().toISOString()
    const newOrder: Order = {
      id: generateId('order_'),
      orderNumber: generateOrderNumber(),
      userId: userId || null,
      customerInfo,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      items: orderItems,
      subtotal,
      tax,
      shipping,
      discount,
      total,
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod,
      shippingMethod,
      notes,
      createdAt: now,
      updatedAt: now
    }

    // Save order
    orders.set(newOrder.id, newOrder)

    // Here you would typically:
    // 1. Update product stock in database
    // 2. Process payment
    // 3. Send confirmation emails
    // 4. Create shipping label, etc.

    return NextResponse.json<OrdersResponse>(
      {
        success: true,
        message: 'Order created successfully',
        order: newOrder
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to create order' },
      { status: 500 }
    )
  }
}

// DELETE /api/orders - Bulk delete orders (admin only)
export async function DELETE(request: NextRequest) {
  try {
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Check if user is admin
    const isAdmin = userId === '1' // Mock admin check
    if (!isAdmin) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Only administrators can delete orders' },
        { status: 403 }
      )
    }

    // Get order IDs from query parameters
    const searchParams = request.nextUrl.searchParams
    const orderIds = searchParams.get('ids')?.split(',')

    if (!orderIds || orderIds.length === 0) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'No order IDs provided' },
        { status: 400 }
      )
    }

    // Delete orders
    let deletedCount = 0
    for (const orderId of orderIds) {
      if (orders.delete(orderId)) {
        deletedCount++
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: `Successfully deleted ${deletedCount} orders`,
        deletedCount
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error deleting orders:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to delete orders' },
      { status: 500 }
    )
  }
}

// OPTIONS /api/orders - Return allowed HTTP methods
export async function OPTIONS() {
  return NextResponse.json(
    {
      methods: ['GET', 'POST', 'DELETE', 'OPTIONS']
    },
    {
      status: 200,
      headers: {
        'Allow': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    }
  )
}