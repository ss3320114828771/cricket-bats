import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

interface Review {
  id: string
  productId: string
  userId: string | null
  userName: string
  userAvatar?: string | null
  rating: number
  title: string
  content: string
  images?: string[]
  verified: boolean
  helpful: number
  notHelpful: number
  reported: boolean
  status: 'approved' | 'pending' | 'rejected'
  createdAt: string
  updatedAt: string
  response?: {
    content: string
    createdAt: string
  }
}

interface CreateReviewRequest {
  rating: number
  title: string
  content: string
  images?: string[]
}

interface ReviewResponse {
  success: boolean
  message?: string
  review?: Review
  reviews?: Review[]
  stats?: {
    average: number
    total: number
    distribution: {
      1: number
      2: number
      3: number
      4: number
      5: number
    }
    verifiedCount: number
    withImages: number
  }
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

// Mock reviews database (in real app, this would be a database)
let reviews: Map<string, Review[]> = new Map()

// Initialize with some mock reviews
const initializeMockReviews = () => {
  const now = new Date().toISOString()
  
  const mockReviews: Record<string, Review[]> = {
    'prod_1': [
      {
        id: 'review_1',
        productId: 'prod_1',
        userId: 'user_1',
        userName: 'John Doe',
        userAvatar: null,
        rating: 5,
        title: 'Excellent headphones!',
        content: 'The sound quality is amazing. Noise cancellation works perfectly. Battery life is great too. Highly recommended!',
        images: ['https://via.placeholder.com/200x200?text=Review+Image+1'],
        verified: true,
        helpful: 24,
        notHelpful: 2,
        reported: false,
        status: 'approved',
        createdAt: '2024-01-10T14:30:00Z',
        updatedAt: '2024-01-10T14:30:00Z',
        response: {
          content: 'Thank you for your review! We\'re glad you\'re enjoying the headphones.',
          createdAt: '2024-01-11T09:15:00Z'
        }
      },
      {
        id: 'review_2',
        productId: 'prod_1',
        userId: 'user_2',
        userName: 'Jane Smith',
        userAvatar: null,
        rating: 4,
        title: 'Great but a bit heavy',
        content: 'Sound quality is excellent but they feel a bit heavy after long use. Otherwise great product.',
        images: [],
        verified: true,
        helpful: 12,
        notHelpful: 1,
        reported: false,
        status: 'approved',
        createdAt: '2024-01-08T10:15:00Z',
        updatedAt: '2024-01-08T10:15:00Z'
      },
      {
        id: 'review_3',
        productId: 'prod_1',
        userId: 'user_3',
        userName: 'Bob Johnson',
        userAvatar: null,
        rating: 3,
        title: 'Decent but overpriced',
        content: 'Good sound but not worth the premium price. There are better options at this price point.',
        images: [],
        verified: false,
        helpful: 8,
        notHelpful: 5,
        reported: false,
        status: 'approved',
        createdAt: '2024-01-05T16:45:00Z',
        updatedAt: '2024-01-05T16:45:00Z'
      }
    ],
    'prod_2': [
      {
        id: 'review_4',
        productId: 'prod_2',
        userId: 'user_4',
        userName: 'Alice Brown',
        userAvatar: null,
        rating: 5,
        title: 'Perfect smart watch',
        content: 'Does everything I need. Great fitness tracking, notifications work well, battery lasts 5 days.',
        images: ['https://via.placeholder.com/200x200?text=Watch+Review'],
        verified: true,
        helpful: 18,
        notHelpful: 0,
        reported: false,
        status: 'approved',
        createdAt: '2024-01-12T11:20:00Z',
        updatedAt: '2024-01-12T11:20:00Z'
      }
    ]
  }

  // Populate the map
  Object.entries(mockReviews).forEach(([productId, productReviews]) => {
    reviews.set(productId, productReviews)
  })
}

// Initialize mock reviews
initializeMockReviews()

// Helper function to generate unique ID
const generateId = (prefix: string = ''): string => {
  return `${prefix}${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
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

// Helper function to get user info from token
const getUserInfoFromToken = async (): Promise<{ id: string; name: string } | null> => {
  const cookieStore = await cookies()
  const authToken = cookieStore.get('auth_token')?.value

  if (!authToken) {
    return null
  }

  try {
    const userData = JSON.parse(Buffer.from(authToken, 'base64').toString())
    // In real app, you would fetch user name from database
    return {
      id: userData.userId,
      name: userData.email?.split('@')[0] || 'User'
    }
  } catch {
    return null
  }
}

// Helper function to calculate review statistics
const calculateReviewStats = (productReviews: Review[]): ReviewResponse['stats'] => {
  const total = productReviews.filter(r => r.status === 'approved').length
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  let sum = 0
  let verifiedCount = 0
  let withImages = 0

  productReviews.forEach(review => {
    if (review.status === 'approved') {
      distribution[review.rating as keyof typeof distribution]++
      sum += review.rating
      if (review.verified) verifiedCount++
      if (review.images && review.images.length > 0) withImages++
    }
  })

  const average = total > 0 ? Number((sum / total).toFixed(1)) : 0

  return {
    average,
    total,
    distribution,
    verifiedCount,
    withImages
  }
}

// GET /api/products/[productId]/reviews - Get reviews for a product
export async function GET(
  request: NextRequest,
  { params }: { params: { productId: string } }
) {
  try {
    const productId = params.productId
    const searchParams = request.nextUrl.searchParams
    
    // Get query parameters
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'
    const rating = searchParams.get('rating')
    const hasImages = searchParams.get('hasImages') === 'true'
    const verified = searchParams.get('verified') === 'true'
    const includeStats = searchParams.get('includeStats') === 'true'

    // Get reviews for product
    const productReviews = reviews.get(productId) || []

    // Filter approved reviews (unless admin)
    let filteredReviews = productReviews.filter(r => r.status === 'approved')

    // Apply additional filters
    if (rating) {
      const ratingNum = parseInt(rating)
      filteredReviews = filteredReviews.filter(r => r.rating === ratingNum)
    }

    if (hasImages) {
      filteredReviews = filteredReviews.filter(r => r.images && r.images.length > 0)
    }

    if (verified) {
      filteredReviews = filteredReviews.filter(r => r.verified)
    }

    // Apply sorting
    filteredReviews.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Review]
      let bValue: any = b[sortBy as keyof Review]

      if (sortBy === 'helpful') {
        aValue = a.helpful - a.notHelpful
        bValue = b.helpful - b.notHelpful
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    // Apply pagination
    const total = filteredReviews.length
    const totalPages = Math.ceil(total / limit)
    const start = (page - 1) * limit
    const end = start + limit
    const paginatedReviews = filteredReviews.slice(start, end)

    // Calculate stats if requested
    const stats = includeStats ? calculateReviewStats(productReviews) : undefined

    return NextResponse.json<ReviewResponse>(
      {
        success: true,
        reviews: paginatedReviews,
        stats,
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
    console.error('Error fetching reviews:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to fetch reviews' },
      { status: 500 }
    )
  }
}

// POST /api/products/[productId]/reviews - Create a new review
export async function POST(
  request: NextRequest,
  { params }: { params: { productId: string } }
) {
  try {
    const productId = params.productId
    const user = await getUserInfoFromToken()
    
    // Check if user is authenticated
    if (!user) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Authentication required to post a review' },
        { status: 401 }
      )
    }

    // Parse request body
    const body = await request.json() as CreateReviewRequest
    const { rating, title, content, images } = body

    // Validate input
    const errors: Record<string, string> = {}

    if (!rating) {
      errors.rating = 'Rating is required'
    } else if (rating < 1 || rating > 5) {
      errors.rating = 'Rating must be between 1 and 5'
    }

    if (!title || title.trim().length < 3) {
      errors.title = 'Title must be at least 3 characters long'
    } else if (title.length > 100) {
      errors.title = 'Title must be less than 100 characters'
    }

    if (!content || content.trim().length < 10) {
      errors.content = 'Review content must be at least 10 characters long'
    } else if (content.length > 2000) {
      errors.content = 'Review content must be less than 2000 characters'
    }

    if (images && images.length > 5) {
      errors.images = 'Maximum 5 images allowed per review'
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

    // Check if user already reviewed this product
    const productReviews = reviews.get(productId) || []
    const existingReview = productReviews.find(r => r.userId === user.id)

    if (existingReview) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'You have already reviewed this product' },
        { status: 400 }
      )
    }

    // Create new review
    const now = new Date().toISOString()
    const newReview: Review = {
      id: generateId('review_'),
      productId,
      userId: user.id,
      userName: user.name,
      rating,
      title: title.trim(),
      content: content.trim(),
      images: images || [],
      verified: true, // In real app, check if user actually purchased
      helpful: 0,
      notHelpful: 0,
      reported: false,
      status: 'pending', // Requires admin approval
      createdAt: now,
      updatedAt: now
    }

    // Save review
    const updatedReviews = [...productReviews, newReview]
    reviews.set(productId, updatedReviews)

    return NextResponse.json<ReviewResponse>(
      {
        success: true,
        message: 'Review submitted successfully and pending approval',
        review: newReview
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error creating review:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to create review' },
      { status: 500 }
    )
  }
}

// PATCH /api/products/[productId]/reviews - Admin bulk operations
export async function PATCH(
  request: NextRequest,
  { params }: { params: { productId: string } }
) {
  try {
    const productId = params.productId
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
        { success: false, message: 'Only administrators can perform bulk operations' },
        { status: 403 }
      )
    }

    // Parse request body
    const body = await request.json()
    const { reviewIds, action, status } = body

    if (!reviewIds || !Array.isArray(reviewIds) || reviewIds.length === 0) {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Review IDs are required' },
        { status: 400 }
      )
    }

    // Get product reviews
    const productReviews = reviews.get(productId) || []
    let updatedCount = 0

    // Perform action on each review
    if (action === 'updateStatus' && status) {
      const validStatuses = ['approved', 'pending', 'rejected']
      if (!validStatuses.includes(status)) {
        return NextResponse.json<ErrorResponse>(
          { success: false, message: 'Invalid status value' },
          { status: 400 }
        )
      }

      const updatedReviews = productReviews.map(review => {
        if (reviewIds.includes(review.id)) {
          updatedCount++
          return { ...review, status, updatedAt: new Date().toISOString() }
        }
        return review
      })

      reviews.set(productId, updatedReviews)
    } else if (action === 'delete') {
      const updatedReviews = productReviews.filter(review => !reviewIds.includes(review.id))
      updatedCount = productReviews.length - updatedReviews.length
      reviews.set(productId, updatedReviews)
    } else {
      return NextResponse.json<ErrorResponse>(
        { success: false, message: 'Invalid action' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: `Successfully updated ${updatedCount} reviews`,
        updatedCount
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error performing bulk operations:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to perform bulk operations' },
      { status: 500 }
    )
  }
}

// DELETE /api/products/[productId]/reviews - Clear all reviews (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { productId: string } }
) {
  try {
    const productId = params.productId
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
        { success: false, message: 'Only administrators can delete all reviews' },
        { status: 403 }
      )
    }

    // Delete all reviews for this product
    reviews.delete(productId)

    return NextResponse.json(
      {
        success: true,
        message: 'All reviews deleted successfully'
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error deleting all reviews:', error)
    return NextResponse.json<ErrorResponse>(
      { success: false, message: 'Failed to delete all reviews' },
      { status: 500 }
    )
  }
}

// OPTIONS /api/products/[productId]/reviews - Return allowed HTTP methods
export async function OPTIONS() {
  return NextResponse.json(
    {
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS']
    },
    {
      status: 200,
      headers: {
        'Allow': 'GET, POST, PATCH, DELETE, OPTIONS',
        'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    }
  )
}