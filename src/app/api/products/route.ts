import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: {
        createdAt: 'desc' // optional: سب سے نئے پروڈکٹس پہلے
      }
    })
    
    return NextResponse.json(products, { status: 200 })
  } catch (error) {
    console.error('Database Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fetch products',
        message: error instanceof Error ? error.message : 'Unknown error occurred'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.name || !body.price) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Name and price are required' 
        },
        { status: 400 }
      )
    }

    const product = await db.product.create({
      data: {
        name: body.name,
        price: parseFloat(body.price), // price کو number میں تبدیل کریں
        description: body.description || '',
        // اپنی schema کے مطابق مزید فیلڈز شامل کریں
        // category: body.category,
        // stock: body.stock ? parseInt(body.stock) : 0,
      }
    })
    
    return NextResponse.json(
      { 
        success: true,
        data: product 
      }, 
      { status: 201 }
    )
  } catch (error) {
    console.error('Database Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to create product',
        message: error instanceof Error ? error.message : 'Unknown error occurred'
      },
      { status: 500 }
    )
  }
}

// Optional: DELETE method
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Product ID is required' 
        },
        { status: 400 }
      )
    }

    await db.product.delete({
      where: {
        id: id
      }
    })
    
    return NextResponse.json(
      { 
        success: true,
        message: 'Product deleted successfully' 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Database Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to delete product',
        message: error instanceof Error ? error.message : 'Unknown error occurred'
      },
      { status: 500 }
    )
  }
}

// Optional: PUT method (update)
export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const body = await request.json()
    
    if (!id) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Product ID is required' 
        },
        { status: 400 }
      )
    }

    const product = await db.product.update({
      where: {
        id: id
      },
      data: {
        name: body.name,
        price: body.price ? parseFloat(body.price) : undefined,
        description: body.description,
      }
    })
    
    return NextResponse.json(
      { 
        success: true,
        data: product 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Database Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to update product',
        message: error instanceof Error ? error.message : 'Unknown error occurred'
      },
      { status: 500 }
    )
  }
}