'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface AddToCartProps {
  productId: string
  productName: string
  price: number
  image?: string
  variant?: {
    id: string
    name: string
    attributes?: Record<string, string>
  }
  maxQuantity?: number
  className?: string
  buttonText?: string
  showQuantity?: boolean
  onSuccess?: () => void
  onError?: (error: string) => void
  redirectToCart?: boolean
}

interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
  variant?: {
    id: string
    name: string
    attributes?: Record<string, string>
  }
}

export default function AddToCart({
  productId,
  productName,
  price,
  image,
  variant,
  maxQuantity = 999,
  className = '',
  buttonText = 'Add to Cart',
  showQuantity = true,
  onSuccess,
  onError,
  redirectToCart = false
}: AddToCartProps) {
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    if (!isNaN(value) && value >= 1 && value <= maxQuantity) {
      setQuantity(value)
      setError(null)
    }
  }

  const incrementQuantity = () => {
    if (quantity < maxQuantity) {
      setQuantity(prev => prev + 1)
      setError(null)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1)
      setError(null)
    }
  }

  const handleAddToCart = async () => {
    setLoading(true)
    setError(null)

    try {
      // Create cart item
      const cartItem: CartItem = {
        id: `${productId}-${variant?.id || 'default'}-${Date.now()}`,
        productId,
        name: productName,
        price,
        quantity,
        image,
        variant: variant ? {
          id: variant.id,
          name: variant.name,
          attributes: variant.attributes
        } : undefined
      }

      // Get existing cart from localStorage or API
      const existingCart = JSON.parse(localStorage.getItem('cart') || '[]') as CartItem[]
      
      // Check if item already exists in cart (with same variant)
      const existingItemIndex = existingCart.findIndex(item => 
        item.productId === productId && 
        JSON.stringify(item.variant) === JSON.stringify(cartItem.variant)
      )

      if (existingItemIndex > -1) {
        // Update existing item quantity
        existingCart[existingItemIndex].quantity += quantity
      } else {
        // Add new item
        existingCart.push(cartItem)
      }

      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(existingCart))

      // Show success message
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)

      // Call onSuccess callback
      if (onSuccess) {
        onSuccess()
      }

      // Trigger cart update event for other components
      window.dispatchEvent(new Event('cartUpdated'))

      // Redirect to cart if needed
      if (redirectToCart) {
        router.push('/cart')
      }

    } catch (err) {
      const errorMessage = 'Failed to add item to cart'
      setError(errorMessage)
      if (onError) {
        onError(errorMessage)
      }
    } finally {
      setLoading(false)
    }
  }

  // Simple variant (no quantity selector)
  if (!showQuantity) {
    return (
      <div className={className}>
        <button
          onClick={handleAddToCart}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Adding...
            </>
          ) : (
            buttonText
          )}
        </button>

        {/* Success Message */}
        {showSuccess && (
          <div className="mt-2 text-sm text-green-600 animate-fadeIn">
            ✓ Added to cart successfully!
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-2 text-sm text-red-600">
            {error}
          </div>
        )}
      </div>
    )
  }

  // Full version with quantity selector
  return (
    <div className={className}>
      <div className="flex items-center space-x-4">
        {/* Quantity Selector */}
        <div className="flex items-center border rounded-lg">
          <button
            type="button"
            onClick={decrementQuantity}
            disabled={loading || quantity <= 1}
            className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-l-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Decrease quantity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          
          <input
            type="number"
            min="1"
            max={maxQuantity}
            value={quantity}
            onChange={handleQuantityChange}
            disabled={loading}
            className="w-16 text-center border-x py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Quantity"
          />
          
          <button
            type="button"
            onClick={incrementQuantity}
            disabled={loading || quantity >= maxQuantity}
            className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-r-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Increase quantity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Adding...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {buttonText}
            </>
          )}
        </button>
      </div>

      {/* Stock Warning */}
      {maxQuantity <= 5 && (
        <p className="mt-2 text-sm text-orange-600">
          Only {maxQuantity} left in stock
        </p>
      )}

      {/* Success Message */}
      {showSuccess && (
        <div className="mt-2 text-sm text-green-600 animate-fadeIn flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          ✓ Added to cart successfully!
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-2 text-sm text-red-600 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}
    </div>
  )
}