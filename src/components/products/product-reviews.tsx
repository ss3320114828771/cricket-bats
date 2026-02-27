'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  content: string
  date: string
  verified: boolean
  helpful: number
  notHelpful: number
  images?: string[]
  response?: {
    content: string
    date: string
    userName: string
  }
}

interface ProductReviewsProps {
  productId: string
  reviews?: Review[]
  rating?: number
  reviewCount?: number
  onWriteReview?: () => void
  onHelpful?: (reviewId: string) => void
  onNotHelpful?: (reviewId: string) => void
  onReport?: (reviewId: string) => void
  className?: string
  loading?: boolean
  showWriteReview?: boolean
  averageRating?: number
  totalReviews?: number
}

export default function ProductReviews({
  productId,
  reviews: externalReviews,
  rating: externalRating,
  reviewCount: externalReviewCount,
  onWriteReview,
  onHelpful,
  onNotHelpful,
  onReport,
  className = '',
  loading = false,
  showWriteReview = true,
  averageRating: externalAverageRating,
  totalReviews: externalTotalReviews
}: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(externalReviews || [])
  const [sortBy, setSortBy] = useState<'recent' | 'rating' | 'helpful'>('recent')
  const [filterRating, setFilterRating] = useState<number | null>(null)
  const [showWriteForm, setShowWriteForm] = useState(false)
  const [writeFormData, setWriteFormData] = useState({
    rating: 5,
    title: '',
    content: '',
    name: ''
  })
  const [writeFormErrors, setWriteFormErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  // Mock reviews if none provided
  const mockReviews: Review[] = [
    {
      id: '1',
      userId: 'user1',
      userName: 'John Doe',
      userAvatar: 'https://via.placeholder.com/40x40',
      rating: 5,
      title: 'Excellent product!',
      content: 'This product exceeded my expectations. The quality is amazing and it works perfectly. Highly recommended!',
      date: '2024-01-15T10:30:00Z',
      verified: true,
      helpful: 24,
      notHelpful: 2,
      images: ['https://via.placeholder.com/100x100']
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Jane Smith',
      rating: 4,
      title: 'Great value for money',
      content: 'Really good product for the price. The only minor issue is that it took a bit longer to arrive than expected.',
      date: '2024-01-10T14:20:00Z',
      verified: true,
      helpful: 15,
      notHelpful: 1
    },
    {
      id: '3',
      userId: 'user3',
      userName: 'Mike Johnson',
      rating: 5,
      title: 'Best purchase this year',
      content: 'I\'ve been using this for a month now and I\'m still impressed. The customer service is also excellent.',
      date: '2024-01-05T09:15:00Z',
      verified: true,
      helpful: 32,
      notHelpful: 0,
      response: {
        content: 'Thank you for your kind words! We\'re glad you\'re enjoying the product.',
        date: '2024-01-06T11:30:00Z',
        userName: 'Store Manager'
      }
    },
    {
      id: '4',
      userId: 'user4',
      userName: 'Sarah Williams',
      rating: 3,
      title: 'Decent but has issues',
      content: 'The product is okay but has some flaws. The build quality could be better. Customer service was helpful though.',
      date: '2023-12-28T16:45:00Z',
      verified: true,
      helpful: 8,
      notHelpful: 3
    },
    {
      id: '5',
      userId: 'user5',
      userName: 'David Brown',
      rating: 5,
      title: 'Absolutely love it!',
      content: 'This is exactly what I was looking for. The features are great and it\'s very easy to use.',
      date: '2023-12-20T13:10:00Z',
      verified: false,
      helpful: 19,
      notHelpful: 4
    }
  ]

  // Use mock reviews if none provided
  const displayReviews = reviews.length > 0 ? reviews : mockReviews
  const totalReviews = externalTotalReviews || displayReviews.length
  
  // Calculate average rating
  const calculateAverageRating = () => {
    if (externalAverageRating) return externalAverageRating
    if (externalRating) return externalRating
    
    const sum = displayReviews.reduce((acc, review) => acc + review.rating, 0)
    return Number((sum / displayReviews.length).toFixed(1))
  }

  const averageRating = calculateAverageRating()

  // Calculate rating distribution
  const ratingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
    displayReviews.forEach(review => {
      distribution[review.rating as keyof typeof distribution]++
    })
    return distribution
  }

  const distribution = ratingDistribution()

  // Filter and sort reviews
  const getFilteredAndSortedReviews = () => {
    let filtered = [...displayReviews]
    
    if (filterRating) {
      filtered = filtered.filter(review => review.rating === filterRating)
    }
    
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'helpful':
        filtered.sort((a, b) => (b.helpful - b.notHelpful) - (a.helpful - a.notHelpful))
        break
    }
    
    return filtered
  }

  const filteredReviews = getFilteredAndSortedReviews()

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) {
      return 'Today'
    } else if (diffDays === 1) {
      return 'Yesterday'
    } else if (diffDays < 7) {
      return `${diffDays} days ago`
    } else if (diffDays < 30) {
      return `${Math.floor(diffDays / 7)} weeks ago`
    } else {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    }
  }

  const handleHelpful = (reviewId: string) => {
    if (onHelpful) {
      onHelpful(reviewId)
    } else {
      // Local state update
      setReviews(prev =>
        prev.map(review =>
          review.id === reviewId
            ? { ...review, helpful: review.helpful + 1 }
            : review
        )
      )
    }
  }

  const handleNotHelpful = (reviewId: string) => {
    if (onNotHelpful) {
      onNotHelpful(reviewId)
    } else {
      // Local state update
      setReviews(prev =>
        prev.map(review =>
          review.id === reviewId
            ? { ...review, notHelpful: review.notHelpful + 1 }
            : review
        )
      )
    }
  }

  const handleReport = (reviewId: string) => {
    if (onReport) {
      onReport(reviewId)
    } else {
      alert('Thank you for reporting. Our team will review this review.')
    }
  }

  const validateWriteForm = () => {
    const errors: Record<string, string> = {}
    
    if (!writeFormData.rating) {
      errors.rating = 'Please select a rating'
    }
    
    if (!writeFormData.title.trim()) {
      errors.title = 'Title is required'
    } else if (writeFormData.title.length < 3) {
      errors.title = 'Title must be at least 3 characters'
    }
    
    if (!writeFormData.content.trim()) {
      errors.content = 'Review content is required'
    } else if (writeFormData.content.length < 10) {
      errors.content = 'Review must be at least 10 characters'
    }
    
    if (!writeFormData.name.trim()) {
      errors.name = 'Name is required'
    }
    
    setWriteFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleWriteSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateWriteForm()) {
      return
    }
    
    setSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const newReview: Review = {
        id: Date.now().toString(),
        userId: 'temp',
        userName: writeFormData.name,
        rating: writeFormData.rating,
        title: writeFormData.title,
        content: writeFormData.content,
        date: new Date().toISOString(),
        verified: false,
        helpful: 0,
        notHelpful: 0
      }
      
      setReviews(prev => [newReview, ...prev])
      setShowWriteForm(false)
      setWriteFormData({ rating: 5, title: '', content: '', name: '' })
      setWriteFormErrors({})
    } catch (error) {
      console.error('Error submitting review:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const renderStars = (rating: number, interactive = false) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? 'button' : undefined}
            onClick={interactive ? () => setWriteFormData(prev => ({ ...prev, rating: star })) : undefined}
            className={interactive ? 'cursor-pointer' : 'cursor-default'}
          >
            <svg
              className={`w-4 h-4 ${
                star <= rating ? 'text-yellow-400' : 'text-gray-300'
              } ${interactive ? 'hover:text-yellow-300 transition-colors' : ''}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </button>
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="flex items-center justify-between mb-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-10 bg-gray-200 rounded w-32"></div>
          </div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="border-b pb-4 last:border-0">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  </div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg border ${className}`}>
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">Customer Reviews</h2>
            <div className="flex items-center mt-2">
              {renderStars(averageRating)}
              <span className="ml-2 text-sm text-gray-600">
                {averageRating} out of 5 ({totalReviews} reviews)
              </span>
            </div>
          </div>
          
          {showWriteReview && (
            <button
              onClick={() => setShowWriteForm(!showWriteForm)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Write a Review
            </button>
          )}
        </div>
      </div>

      {/* Write Review Form */}
      {showWriteForm && (
        <div className="p-6 border-b bg-gray-50">
          <h3 className="font-semibold mb-4">Write a Review</h3>
          <form onSubmit={handleWriteSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Rating *</label>
              {renderStars(writeFormData.rating, true)}
              {writeFormErrors.rating && (
                <p className="text-red-500 text-xs mt-1">{writeFormErrors.rating}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="reviewTitle">
                Review Title *
              </label>
              <input
                type="text"
                id="reviewTitle"
                value={writeFormData.title}
                onChange={(e) => setWriteFormData(prev => ({ ...prev, title: e.target.value }))}
                className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
                  writeFormErrors.title ? 'border-red-500' : ''
                }`}
                placeholder="Summarize your experience"
              />
              {writeFormErrors.title && (
                <p className="text-red-500 text-xs mt-1">{writeFormErrors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="reviewContent">
                Review *
              </label>
              <textarea
                id="reviewContent"
                value={writeFormData.content}
                onChange={(e) => setWriteFormData(prev => ({ ...prev, content: e.target.value }))}
                rows={4}
                className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
                  writeFormErrors.content ? 'border-red-500' : ''
                }`}
                placeholder="Share your experience with this product"
              />
              {writeFormErrors.content && (
                <p className="text-red-500 text-xs mt-1">{writeFormErrors.content}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="reviewName">
                Your Name *
              </label>
              <input
                type="text"
                id="reviewName"
                value={writeFormData.name}
                onChange={(e) => setWriteFormData(prev => ({ ...prev, name: e.target.value }))}
                className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
                  writeFormErrors.name ? 'border-red-500' : ''
                }`}
                placeholder="Enter your name"
              />
              {writeFormErrors.name && (
                <p className="text-red-500 text-xs mt-1">{writeFormErrors.name}</p>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
              <button
                type="button"
                onClick={() => setShowWriteForm(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Rating Distribution */}
      <div className="p-6 border-b">
        <h3 className="font-semibold mb-4">Rating Breakdown</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = distribution[rating as keyof typeof distribution]
            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0
            
            return (
              <button
                key={rating}
                onClick={() => setFilterRating(filterRating === rating ? null : rating)}
                className={`flex items-center w-full hover:bg-gray-50 p-1 rounded transition-colors ${
                  filterRating === rating ? 'bg-blue-50' : ''
                }`}
              >
                <span className="text-sm w-12">{rating} stars</span>
                <div className="flex-1 mx-3">
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
              </button>
            )
          })}
        </div>
        {filterRating && (
          <button
            onClick={() => setFilterRating(null)}
            className="mt-3 text-sm text-blue-600 hover:text-blue-800"
          >
            Clear filter
          </button>
        )}
      </div>

      {/* Sort Options */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {filteredReviews.length} reviews
          </p>
          <div className="flex items-center space-x-2">
            <label htmlFor="sort" className="text-sm text-gray-600">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="border rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="recent">Most Recent</option>
              <option value="rating">Highest Rating</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="divide-y">
        {filteredReviews.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No reviews match your filter.</p>
          </div>
        ) : (
          filteredReviews.map((review) => (
            <div key={review.id} className="p-6">
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                    {review.userAvatar ? (
                      <img
                        src={review.userAvatar}
                        alt={review.userName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 font-semibold">
                        {review.userName.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{review.userName}</span>
                      {review.verified && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      {renderStars(review.rating)}
                      <span>{formatDate(review.date)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <div className="ml-13">
                <h4 className="font-semibold mb-2">{review.title}</h4>
                <p className="text-gray-700 mb-3">{review.content}</p>

                {/* Review Images */}
                {review.images && review.images.length > 0 && (
                  <div className="flex space-x-2 mb-3">
                    {review.images.map((image, index) => (
                      <div
                        key={index}
                        className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                      >
                        <img
                          src={image}
                          alt={`Review image ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Store Response */}
                {review.response && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-sm">{review.response.userName}</span>
                      <span className="text-xs text-gray-500">{formatDate(review.response.date)}</span>
                    </div>
                    <p className="text-sm text-gray-700">{review.response.content}</p>
                  </div>
                )}

                {/* Helpful Buttons */}
                <div className="flex items-center space-x-4 mt-3">
                  <button
                    onClick={() => handleHelpful(review.id)}
                    className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span>Helpful ({review.helpful})</span>
                  </button>
                  
                  <button
                    onClick={() => handleNotHelpful(review.id)}
                    className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    <svg className="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span>Not Helpful ({review.notHelpful})</span>
                  </button>
                  
                  <button
                    onClick={() => handleReport(review.id)}
                    className="text-sm text-gray-400 hover:text-red-500 transition-colors"
                  >
                    Report
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}