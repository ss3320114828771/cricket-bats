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

interface OrderResponse {
  success: boolean
  message?: string
  order?: Order
}

interface ErrorResponse {
  success: boolean
  message: string
  errors?: Record<string, string>
}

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

// Helper function to generate order number
const generateOrderNumber = (): string => {
  const date = new Date()
  const year = date.getFullYear()
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `ORD-${year}-${random}`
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

// Helper function to check if user has permission to access order
const hasOrderPermission = (order: Order, userId: string | null, isAdmin: boolean = false): boolean => {
  if (isAdmin) return true
  if (!userId) return false
  return order.userId === userId
}

// GET /api/orders/[orderId] - Get specific order
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }  // ✅ Fixed: params is a Promise
) {
  try {
    const { orderId } = await params  // ✅ Fixed: await params
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Find order
    const order = orders.get(orderId)

    if (!order) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Order not found' },
        { status: 404 }
      )
    }

    // Check permission (simplified - in real app, check if user is admin or order belongs to user)
    const isAdmin = userId === '1' // Mock admin check
    if (!hasOrderPermission(order, userId, isAdmin)) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'You do not have permission to view this order' },
        { status: 403 }
      )
    }

    return NextResponse.json<OrderResponse>(
      {
        success: true,
        order
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error fetching order:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to fetch order' },
      { status: 500 }
    )
  }
}

// PATCH /api/orders/[orderId] - Update order status or details
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }  // ✅ Fixed: params is a Promise
) {
  try {
    const { orderId } = await params  // ✅ Fixed: await params
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Find order
    const order = orders.get(orderId)

    if (!order) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Order not found' },
        { status: 404 }
      )
    }

    // Check permission (only admins can update orders in this example)
    const isAdmin = userId === '1' // Mock admin check
    if (!isAdmin) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Only administrators can update orders' },
        { status: 403 }
      )
    }

    // Parse request body
    const body = await request.json()
    const { status, paymentStatus, trackingNumber, notes } = body

    // Validate status if provided
    const validStatuses: Order['status'][] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json<ErrorResponse>(
        { 
          success: false, 
          message: 'Invalid status value',
          errors: { status: `Status must be one of: ${validStatuses.join(', ')}` }
        },
        { status: 400 }
      )
    }

    // Validate payment status if provided
    const validPaymentStatuses: Order['paymentStatus'][] = ['pending', 'paid', 'failed', 'refunded']
    if (paymentStatus && !validPaymentStatuses.includes(paymentStatus)) {
      return NextResponse.json<ErrorResponse>(
        { 
          success: false, 
          message: 'Invalid payment status value',
          errors: { paymentStatus: `Payment status must be one of: ${validPaymentStatuses.join(', ')}` }
        },
        { status: 400 }
      )
    }

    // Update order fields
    const updatedOrder: Order = {
      ...order,
      status: status || order.status,
      paymentStatus: paymentStatus || order.paymentStatus,
      trackingNumber: trackingNumber !== undefined ? trackingNumber : order.trackingNumber,
      notes: notes !== undefined ? notes : order.notes,
      updatedAt: new Date().toISOString()
    }

    // Save updated order
    orders.set(orderId, updatedOrder)

    return NextResponse.json<OrderResponse>(
      {
        success: true,
        message: 'Order updated successfully',
        order: updatedOrder
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error updating order:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to update order' },
      { status: 500 }
    )
  }
}

// PUT /api/orders/[orderId] - Replace entire order (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }  // ✅ Fixed: params is a Promise
) {
  try {
    const { orderId } = await params  // ✅ Fixed: await params
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Check if order exists
    const existingOrder = orders.get(orderId)
    if (!existingOrder) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Order not found' },
        { status: 404 }
      )
    }

    // Check permission (only admins can fully update orders)
    const isAdmin = userId === '1' // Mock admin check
    if (!isAdmin) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Only administrators can fully update orders' },
        { status: 403 }
      )
    }

    // Parse request body
    const body = await request.json() as Partial<Order>

    // Validate required fields
    const errors: Record<string, string> = {}

    if (!body.customerInfo?.name) errors.customerName = 'Customer name is required'
    if (!body.customerInfo?.email) errors.customerEmail = 'Customer email is required'
    if (!body.shippingAddress?.street) errors.shippingStreet = 'Shipping street is required'
    if (!body.shippingAddress?.city) errors.shippingCity = 'Shipping city is required'
    if (!body.shippingAddress?.state) errors.shippingState = 'Shipping state is required'
    if (!body.shippingAddress?.zipCode) errors.shippingZipCode = 'Shipping zip code is required'
    if (!body.items || body.items.length === 0) errors.items = 'At least one item is required'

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

    // Create updated order
    const updatedOrder: Order = {
      ...existingOrder,
      ...body,
      id: orderId,
      orderNumber: existingOrder.orderNumber,
      updatedAt: new Date().toISOString()
    }

    // Recalculate totals if items changed
    if (body.items) {
      const subtotal = body.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const tax = subtotal * 0.1 // 10% tax
      const shipping = body.shipping !== undefined ? body.shipping : existingOrder.shipping
      const discount = body.discount !== undefined ? body.discount : existingOrder.discount
      const total = subtotal + tax + shipping - discount

      updatedOrder.subtotal = subtotal
      updatedOrder.tax = tax
      updatedOrder.total = total
    }

    // Save updated order
    orders.set(orderId, updatedOrder)

    return NextResponse.json<OrderResponse>(
      {
        success: true,
        message: 'Order updated successfully',
        order: updatedOrder
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error updating order:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to update order' },
      { status: 500 }
    )
  }
}

// DELETE /api/orders/[orderId] - Cancel/delete order
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> }  // ✅ Fixed: params is a Promise
) {
  try {
    const { orderId } = await params  // ✅ Fixed: await params
    const userId = await getUserIdFromToken()
    
    // Check if user is authenticated
    if (!userId) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      )
    }

    // Find order
    const order = orders.get(orderId)

    if (!order) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Order not found' },
        { status: 404 }
      )
    }

    // Check permission (only admins can delete orders)
    const isAdmin = userId === '1' // Mock admin check
    if (!isAdmin) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Only administrators can delete orders' },
        { status: 403 }
      )
    }

    // Instead of actually deleting, we can mark as cancelled
    // For this example, we'll remove from the map
    orders.delete(orderId)

    return NextResponse.json<OrderResponse>(
      {
        success: true,
        message: 'Order deleted successfully'
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error deleting order:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to delete order' },
      { status: 500 }
    )
  }
}

// OPTIONS /api/orders/[orderId] - Return allowed HTTP methods
export async function OPTIONS() {
  return NextResponse.json(
    {
      methods: ['GET', 'PATCH', 'PUT', 'DELETE', 'OPTIONS']
    },
    {
      status: 200,
      headers: {
        'Allow': 'GET, PATCH, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Methods': 'GET, PATCH, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    }
  )
}