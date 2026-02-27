'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  slug: string
  price: number
  compareAtPrice?: number | null
  image: string
  images?: string[]
  rating?: number
  reviewCount?: number
  isNew?: boolean
  isFeatured?: boolean
  discount?: number
  stock?: number
  category?: string
  brand?: string
}

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact' | 'horizontal'
  showRating?: boolean
  showCategory?: boolean
  showBrand?: boolean
  showActions?: boolean
  onAddToCart?: (product: Product) => void
  onQuickView?: (product: Product) => void
  onWishlist?: (product: Product) => void
  className?: string
  priority?: boolean
}

export default function ProductCard({
  product,
  variant = 'default',
  showRating = true,
  showCategory = false,
  showBrand = false,
  showActions = true,
  onAddToCart,
  onQuickView,
  onWishlist,
  className = '',
  priority = false
}: ProductCardProps) {
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const {
    id,
    name,
    slug,
    price,
    compareAtPrice,
    image,
    images,
    rating = 0,
    reviewCount = 0,
    isNew,
    isFeatured,
    discount,
    stock = 10,
    category,
    brand
  } = product

  const calculatedDiscount = discount || (compareAtPrice ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0)
  const isInStock = stock > 0
  const isLowStock = stock > 0 && stock <= 5
  const hasDiscount = calculatedDiscount > 0

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onAddToCart) {
      onAddToCart(product)
    }
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onQuickView) {
      onQuickView(product)
    }
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)
    if (onWishlist) {
      onWishlist(product)
    }
  }

  const renderStars = () => {
    if (!showRating) return null

    return (
      <div className="flex items-center">
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-4 h-4 ${
                star <= rating ? 'text-yellow-400' : 'text-gray-300'
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        {reviewCount > 0 && (
          <span className="text-xs text-gray-500 ml-1">({reviewCount})</span>
        )}
      </div>
    )
  }

  // Compact variant
  if (variant === 'compact') {
    return (
      <Link
        href={`/products/${slug}`}
        className={`block bg-white rounded-lg border hover:shadow-md transition-shadow ${className}`}
      >
        <div className="flex items-center p-3 space-x-3">
          <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium truncate">{name}</h3>
            {showCategory && category && (
              <p className="text-xs text-gray-500 mt-0.5">{category}</p>
            )}
            <div className="flex items-center justify-between mt-1">
              <span className="font-bold text-blue-600">
                {formatCurrency(price)}
              </span>
              {renderStars()}
            </div>
          </div>
        </div>
      </Link>
    )
  }

  // Horizontal variant
  if (variant === 'horizontal') {
    return (
      <div
        className={`bg-white rounded-lg border hover:shadow-md transition-shadow ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex">
          <Link
            href={`/products/${slug}`}
            className="block w-1/3 aspect-square bg-gray-100 rounded-l-lg overflow-hidden"
          >
            <img
              src={isHovered && images?.[1] ? images[1] : image}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              loading="lazy"
            />
          </Link>
          
          <div className="flex-1 p-4">
            <Link href={`/products/${slug}`} className="hover:text-blue-600 transition-colors">
              <h3 className="font-semibold text-lg mb-1">{name}</h3>
            </Link>
            
            {showBrand && brand && (
              <p className="text-sm text-gray-600 mb-2">{brand}</p>
            )}
            
            {renderStars()}
            
            <div className="flex items-center space-x-2 mt-2">
              <span className="text-xl font-bold text-blue-600">
                {formatCurrency(price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-sm text-gray-400 line-through">
                    {formatCurrency(compareAtPrice || 0)}
                  </span>
                  <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">
                    -{calculatedDiscount}%
                  </span>
                </>
              )}
            </div>

            {showActions && (
              <div className="flex space-x-2 mt-3">
                <button
                  onClick={handleAddToCart}
                  disabled={!isInStock}
                  className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleWishlist}
                  className="p-2 border rounded hover:bg-gray-50 transition-colors"
                >
                  <svg
                    className={`w-5 h-5 ${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                    fill={isWishlisted ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Default variant
  return (
    <div
      className={`bg-white rounded-lg border hover:shadow-lg transition-all group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <Link href={`/products/${slug}`} className="block relative aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
        {/* Main Image */}
        <img
          src={isHovered && images?.[1] ? images[1] : image}
          alt={name}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
            isImageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsImageLoaded(true)}
          loading={priority ? 'eager' : 'lazy'}
        />

        {/* Loading Placeholder */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1">
          {isNew && (
            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
              New
            </span>
          )}
          {isFeatured && (
            <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded">
              Featured
            </span>
          )}
          {hasDiscount && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
              -{calculatedDiscount}%
            </span>
          )}
        </div>

        {/* Stock Status */}
        {!isInStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Out of Stock
            </span>
          </div>
        )}

        {/* Quick View Button (on hover) */}
        {onQuickView && isInStock && (
          <button
            onClick={handleQuickView}
            className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white text-gray-900 px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium hover:bg-gray-100"
          >
            Quick View
          </button>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4">
        <Link href={`/products/${slug}`} className="hover:text-blue-600 transition-colors">
          <h3 className="font-semibold text-lg mb-1 line-clamp-2">{name}</h3>
        </Link>

        {/* Category/Brand */}
        {(showCategory || showBrand) && (
          <div className="text-sm text-gray-600 mb-2">
            {showBrand && brand && <span>{brand}</span>}
            {showBrand && showCategory && brand && category && <span> • </span>}
            {showCategory && category && <span>{category}</span>}
          </div>
        )}

        {/* Rating */}
        {renderStars()}

        {/* Price */}
        <div className="flex items-center space-x-2 mt-2">
          <span className="text-xl font-bold text-blue-600">
            {formatCurrency(price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-400 line-through">
              {formatCurrency(compareAtPrice || 0)}
            </span>
          )}
        </div>

        {/* Stock Warning */}
        {isLowStock && isInStock && (
          <p className="text-xs text-orange-600 mt-1">
            Only {stock} left in stock
          </p>
        )}

        {/* Actions */}
        {showActions && (
          <div className="flex space-x-2 mt-4">
            <button
              onClick={handleAddToCart}
              disabled={!isInStock}
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
            >
              Add to Cart
            </button>
            <button
              onClick={handleWishlist}
              className="p-2 border rounded hover:bg-gray-50 transition-colors"
              aria-label="Add to wishlist"
            >
              <svg
                className={`w-5 h-5 ${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                fill={isWishlisted ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}