import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

interface Product {
  id: string
  name: string
  description: string
  price: number
  compareAtPrice: number | null
  sku: string
  quantity: number
  category: string
  brand: string
  images: string[]
  status: 'active' | 'draft' | 'archived'
  createdAt: string
  updatedAt: string
}

// Mock products database
let products: Map<string, Product> = new Map()

// Initialize mock products
const initializeMockProducts = () => {
  const mockProducts: Product[] = [
    {
      id: 'prod_1',
      name: 'Wireless Headphones',
      description: 'High-quality wireless headphones with noise cancellation.',
      price: 199.99,
      compareAtPrice: 249.99,
      sku: 'WH-001-BLK',
      quantity: 50,
      category: 'Electronics',
      brand: 'AudioTech',
      images: ['https://via.placeholder.com/300'],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_2',
      name: 'Smart Watch',
      description: 'Advanced smart watch with fitness tracking.',
      price: 299.99,
      compareAtPrice: 349.99,
      sku: 'SW-005-SLV',
      quantity: 30,
      category: 'Electronics',
      brand: 'TechWear',
      images: ['https://via.placeholder.com/300'],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]

  mockProducts.forEach(product => products.set(product.id, product))
}

initializeMockProducts()

// Helper functions
const getUserId = async (): Promise<string | null> => {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth_token')?.value
  if (!token) return null
  try {
    return JSON.parse(Buffer.from(token, 'base64').toString()).userId
  } catch {
    return null
  }
}

const isAdmin = (userId: string | null): boolean => userId === '1'

// GET /api/products/[productId]
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params
    const product = products.get(productId)
    
    if (!product) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 })
    }

    const userId = await getUserId()
    if (product.status !== 'active' && !isAdmin(userId)) {
      return NextResponse.json({ success: false, message: 'Product not available' }, { status: 404 })
    }

    return NextResponse.json({ success: true, product })
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to fetch product' }, { status: 500 })
  }
}

// PATCH /api/products/[productId] - Partial update
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params
    const userId = await getUserId()
    if (!userId) return NextResponse.json({ success: false, message: 'Authentication required' }, { status: 401 })
    if (!isAdmin(userId)) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 })

    const existing = products.get(productId)
    if (!existing) return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 })

    const updates = await request.json()
    const updated = { 
      ...existing, 
      ...updates, 
      updatedAt: new Date().toISOString() 
    }
    
    products.set(productId, updated)
    return NextResponse.json({ success: true, message: 'Product updated', product: updated })
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Update failed' }, { status: 500 })
  }
}

// PUT /api/products/[productId] - Full update
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params
    const userId = await getUserId()
    if (!userId) return NextResponse.json({ success: false, message: 'Authentication required' }, { status: 401 })
    if (!isAdmin(userId)) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 })

    const existing = products.get(productId)
    if (!existing) return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 })

    const data = await request.json()
    
    // Validate required fields
    if (!data.name || !data.price || !data.sku) {
      return NextResponse.json({ 
        success: false, 
        message: 'Name, price and SKU are required' 
      }, { status: 400 })
    }

    const updated = {
      ...existing,
      ...data,
      id: productId,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString()
    }
    
    products.set(productId, updated)
    return NextResponse.json({ success: true, message: 'Product updated', product: updated })
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Update failed' }, { status: 500 })
  }
}

// DELETE /api/products/[productId]
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    const { productId } = await params
    const userId = await getUserId()
    if (!userId) return NextResponse.json({ success: false, message: 'Authentication required' }, { status: 401 })
    if (!isAdmin(userId)) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 })

    if (!products.has(productId)) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 })
    }

    products.delete(productId)
    return NextResponse.json({ success: true, message: 'Product deleted' })
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Delete failed' }, { status: 500 })
  }
}

// OPTIONS
export async function OPTIONS() {
  return NextResponse.json(
    { methods: ['GET', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'] },
    { 
      status: 200,
      headers: {
        'Allow': 'GET, PATCH, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Methods': 'GET, PATCH, PUT, DELETE, OPTIONS'
      }
    }
  )
}