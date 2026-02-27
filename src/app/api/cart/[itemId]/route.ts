import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Type for params - IMPORTANT: Next.js 15 mein params Promise hai
type RouteParams = {
  params: Promise<{
    itemId: string;
  }>;
};

// GET /api/cart/[itemId] - Get specific cart item
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    // params ko await karo (Next.js 15 requirement)
    const { itemId } = await params;

    // Cookies se cart fetch karo
    const cookieStore = await cookies();
    const cartCookie = cookieStore.get('cart');
    
    let cart = cartCookie ? JSON.parse(cartCookie.value) : [];
    
    // Specific item find karo
    const item = cart.find((item: any) => item.id === itemId);
    
    if (!item) {
      return NextResponse.json(
        { error: 'Item not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ item });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch cart item' },
      { status: 500 }
    );
  }
}

// PUT /api/cart/[itemId] - Update cart item quantity
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    // params ko await karo
    const { itemId } = await params;
    
    // Request body se data lein
    const body = await request.json();
    const { quantity } = body;

    if (!quantity || quantity < 1) {
      return NextResponse.json(
        { error: 'Invalid quantity' },
        { status: 400 }
      );
    }

    // Cookies se cart fetch karo
    const cookieStore = await cookies();
    const cartCookie = cookieStore.get('cart');
    
    let cart = cartCookie ? JSON.parse(cartCookie.value) : [];
    
    // Item find karo aur update karo
    const itemIndex = cart.findIndex((item: any) => item.id === itemId);
    
    if (itemIndex === -1) {
      return NextResponse.json(
        { error: 'Item not found' },
        { status: 404 }
      );
    }

    // Quantity update karo
    cart[itemIndex].quantity = quantity;

    // Updated cart ko cookies mein save karo
    const response = NextResponse.json({ 
      success: true, 
      item: cart[itemIndex] 
    });
    
    response.cookies.set('cart', JSON.stringify(cart), {
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      httpOnly: true,
      sameSite: 'strict'
    });

    return response;

  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update cart item' },
      { status: 500 }
    );
  }
}

// DELETE /api/cart/[itemId] - Remove item from cart
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    // params ko await karo
    const { itemId } = await params;

    // Cookies se cart fetch karo
    const cookieStore = await cookies();
    const cartCookie = cookieStore.get('cart');
    
    let cart = cartCookie ? JSON.parse(cartCookie.value) : [];
    
    // Item ko filter out karo
    const newCart = cart.filter((item: any) => item.id !== itemId);
    
    // Check if item was actually removed
    if (newCart.length === cart.length) {
      return NextResponse.json(
        { error: 'Item not found' },
        { status: 404 }
      );
    }

    // Updated cart ko cookies mein save karo
    const response = NextResponse.json({ 
      success: true, 
      message: 'Item removed from cart' 
    });
    
    response.cookies.set('cart', JSON.stringify(newCart), {
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
      httpOnly: true,
      sameSite: 'strict'
    });

    return response;

  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to remove cart item' },
      { status: 500 }
    );
  }
}