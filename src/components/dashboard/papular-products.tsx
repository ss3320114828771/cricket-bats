'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  slug: string
  price: number
  image: string
  sales: number
  revenue: number
  stock: number
  category: string
  trend: 'up' | 'down' | 'stable'
  trendPercentage?: number
}

interface PopularProductsProps {
  title?: string
  limit?: number
  showViewAll?: boolean
  viewAllLink?: string
  className?: string
  onProductClick?: (productId: string) => void
}

export default function PopularProducts({
  title = 'Popular Products',
  limit = 5,
  showViewAll = true,
  viewAllLink = '/dashboard/products',
  className = '',
  onProductClick
}: PopularProductsProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month'>('week')

  useEffect(() => {
    fetchProducts()
  }, [timeRange])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'Wireless Headphones',
          slug: 'wireless-headphones',
          price: 199.99,
          image: 'https://via.placeholder.com/60x60?text=Headphones',
          sales: 245,
          revenue: 48999.55,
          stock: 50,
          category: 'Electronics',
          trend: 'up',
          trendPercentage: 23
        },
        {
          id: '2',
          name: 'Smart Watch Series 5',
          slug: 'smart-watch',
          price: 299.99,
          image: 'https://via.placeholder.com/60x60?text=Watch',
          sales: 178,
          revenue: 53299.22,
          stock: 30,
          category: 'Electronics',
          trend: 'up',
          trendPercentage: 15
        },
        {
          id: '3',
          name: 'Cotton T-Shirt',
          slug: 'cotton-t-shirt',
          price: 24.99,
          image: 'https://via.placeholder.com/60x60?text=T-Shirt',
          sales: 156,
          revenue: 3899.44,
          stock: 100,
          category: 'Clothing',
          trend: 'down',
          trendPercentage: 8
        },
        {
          id: '4',
          name: 'Running Shoes',
          slug: 'running-shoes',
          price: 79.99,
          image: 'https://via.placeholder.com/60x60?text=Shoes',
          sales: 98,
          revenue: 7839.02,
          stock: 25,
          category: 'Sports',
          trend: 'up',
          trendPercentage: 42
        },
        {
          id: '5',
          name: 'Coffee Maker',
          slug: 'coffee-maker',
          price: 89.99,
          image: 'https://via.placeholder.com/60x60?text=Coffee+Maker',
          sales: 67,
          revenue: 6029.33,
          stock: 15,
          category: 'Home',
          trend: 'stable',
          trendPercentage: 2
        },
        {
          id: '6',
          name: 'Yoga Mat',
          slug: 'yoga-mat',
          price: 29.99,
          image: 'https://via.placeholder.com/60x60?text=Yoga+Mat',
          sales: 134,
          revenue: 4018.66,
          stock: 45,
          category: 'Sports',
          trend: 'up',
          trendPercentage: 67
        }
      ]

      // Sort by sales and limit
      const sorted = [...mockProducts].sort((a, b) => b.sales - a.sales).slice(0, limit)
      setProducts(sorted)
    } catch (error) {
      console.error('Error fetching popular products:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k'
    }
    return num.toString()
  }

  const getTrendIcon = (trend: Product['trend']) => {
    switch (trend) {
      case 'up':
        return (
          <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        )
      case 'down':
        return (
          <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        )
      default:
        return (
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
          </svg>
        )
    }
  }

  const handleProductClick = (productId: string) => {
    if (onProductClick) {
      onProductClick(productId)
    }
  }

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border p-6 ${className}`}>
        <div className="flex justify-between items-center mb-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="h-8 bg-gray-200 rounded w-24"></div>
        </div>
        <div className="space-y-4">
          {[...Array(limit)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4 animate-pulse">
              <div className="w-12 h-12 bg-gray-200 rounded"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div className="w-20 h-8 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg border ${className}`}>
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">{title}</h2>
          
          {/* Time Range Filter */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setTimeRange('today')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                timeRange === 'today' ? 'bg-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setTimeRange('week')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                timeRange === 'week' ? 'bg-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setTimeRange('month')}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                timeRange === 'month' ? 'bg-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Month
            </button>
          </div>
        </div>
      </div>

      {/* Products List */}
      <div className="divide-y">
        {products.map((product, index) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product.id)}
            className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              {/* Rank */}
              <div className="flex-shrink-0 w-6 text-center">
                <span className={`text-sm font-bold ${
                  index === 0 ? 'text-yellow-500' :
                  index === 1 ? 'text-gray-400' :
                  index === 2 ? 'text-amber-600' :
                  'text-gray-300'
                }`}>
                  #{index + 1}
                </span>
              </div>

              {/* Product Image */}
              <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <Link 
                  href={`/dashboard/products/${product.id}`}
                  className="text-sm font-medium hover:text-blue-600 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  {product.name}
                </Link>
                <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                  <span>{product.category}</span>
                  <span>•</span>
                  <span>Stock: {product.stock}</span>
                </div>
              </div>

              {/* Sales Data */}
              <div className="text-right">
                <div className="font-semibold text-sm">
                  {formatNumber(product.sales)} sold
                </div>
                <div className="text-xs text-gray-500">
                  {formatCurrency(product.revenue)}
                </div>
              </div>

              {/* Trend */}
              <div className="flex items-center space-x-1 min-w-[60px]">
                {getTrendIcon(product.trend)}
                {product.trendPercentage && (
                  <span className={`text-xs font-medium ${
                    product.trend === 'up' ? 'text-green-600' :
                    product.trend === 'down' ? 'text-red-600' :
                    'text-gray-500'
                  }`}>
                    {product.trend === 'up' ? '+' : ''}{product.trendPercentage}%
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Link */}
      {showViewAll && (
        <div className="p-4 border-t">
          <Link
            href={viewAllLink}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center"
          >
            View All Products
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  )
}