'use client'

import { useState, useEffect } from 'react'
import ProductCard from './product-card'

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

interface ProductGridProps {
  products?: Product[]
  loading?: boolean
  columns?: 2 | 3 | 4 | 5 | 6
  gap?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'compact' | 'horizontal'
  showRating?: boolean
  showCategory?: boolean
  showBrand?: boolean
  showActions?: boolean
  onAddToCart?: (product: Product) => void
  onQuickView?: (product: Product) => void
  onWishlist?: (product: Product) => void
  className?: string
  emptyMessage?: string
  pagination?: boolean
  currentPage?: number
  totalPages?: number
  onPageChange?: (page: number) => void
  sortOptions?: boolean
  onSortChange?: (sort: string) => void
  currentSort?: string
}

export default function ProductGrid({
  products: externalProducts,
  loading = false,
  columns = 4,
  gap = 'md',
  variant = 'default',
  showRating = true,
  showCategory = false,
  showBrand = false,
  showActions = true,
  onAddToCart,
  onQuickView,
  onWishlist,
  className = '',
  emptyMessage = 'No products found',
  pagination = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  sortOptions = false,
  onSortChange,
  currentSort = 'newest'
}: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [gridLoading, setGridLoading] = useState(loading)

  useEffect(() => {
    if (externalProducts) {
      setProducts(externalProducts)
      setGridLoading(false)
    } else {
      fetchProducts()
    }
  }, [externalProducts])

  const fetchProducts = async () => {
    setGridLoading(true)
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
          compareAtPrice: 249.99,
          image: 'https://via.placeholder.com/300x300?text=Headphones',
          images: [
            'https://via.placeholder.com/300x300?text=Headphones+1',
            'https://via.placeholder.com/300x300?text=Headphones+2',
            'https://via.placeholder.com/300x300?text=Headphones+3'
          ],
          rating: 4.5,
          reviewCount: 128,
          isNew: true,
          stock: 50,
          category: 'Electronics',
          brand: 'AudioTech'
        },
        {
          id: '2',
          name: 'Smart Watch Series 5',
          slug: 'smart-watch',
          price: 299.99,
          compareAtPrice: 349.99,
          image: 'https://via.placeholder.com/300x300?text=Watch',
          rating: 4.3,
          reviewCount: 89,
          isFeatured: true,
          stock: 30,
          category: 'Electronics',
          brand: 'TechWear'
        },
        {
          id: '3',
          name: 'Cotton T-Shirt',
          slug: 'cotton-t-shirt',
          price: 24.99,
          image: 'https://via.placeholder.com/300x300?text=T-Shirt',
          rating: 4.7,
          reviewCount: 156,
          stock: 100,
          category: 'Clothing',
          brand: 'FashionCo'
        },
        {
          id: '4',
          name: 'Running Shoes',
          slug: 'running-shoes',
          price: 79.99,
          compareAtPrice: 99.99,
          image: 'https://via.placeholder.com/300x300?text=Shoes',
          rating: 4.2,
          reviewCount: 67,
          discount: 20,
          stock: 25,
          category: 'Sports',
          brand: 'Sporty'
        },
        {
          id: '5',
          name: 'Coffee Maker',
          slug: 'coffee-maker',
          price: 89.99,
          compareAtPrice: 119.99,
          image: 'https://via.placeholder.com/300x300?text=Coffee+Maker',
          rating: 4.4,
          reviewCount: 92,
          stock: 15,
          category: 'Home',
          brand: 'HomeAppliance'
        },
        {
          id: '6',
          name: 'Yoga Mat',
          slug: 'yoga-mat',
          price: 29.99,
          compareAtPrice: 39.99,
          image: 'https://via.placeholder.com/300x300?text=Yoga+Mat',
          rating: 4.6,
          reviewCount: 203,
          stock: 45,
          category: 'Sports',
          brand: 'FitLife'
        },
        {
          id: '7',
          name: 'Desk Lamp',
          slug: 'desk-lamp',
          price: 34.99,
          image: 'https://via.placeholder.com/300x300?text=Lamp',
          rating: 4.1,
          reviewCount: 34,
          stock: 60,
          category: 'Home',
          brand: 'LightCo'
        },
        {
          id: '8',
          name: 'Backpack',
          slug: 'backpack',
          price: 49.99,
          compareAtPrice: 69.99,
          image: 'https://via.placeholder.com/300x300?text=Backpack',
          rating: 4.5,
          reviewCount: 78,
          stock: 40,
          category: 'Accessories',
          brand: 'TravelGear'
        }
      ]

      setProducts(mockProducts)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setGridLoading(false)
    }
  }

  const getGridCols = () => {
    switch (columns) {
      case 2: return 'grid-cols-1 sm:grid-cols-2'
      case 3: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      case 4: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      case 5: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
      case 6: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6'
      default: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
    }
  }

  const getGap = () => {
    switch (gap) {
      case 'sm': return 'gap-2 sm:gap-3'
      case 'md': return 'gap-4 sm:gap-5'
      case 'lg': return 'gap-6 sm:gap-8'
      default: return 'gap-4 sm:gap-5'
    }
  }

  const sortOptionsList = [
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'popular', label: 'Most Popular' }
  ]

  if (gridLoading) {
    return (
      <div className={className}>
        {/* Sort Options Skeleton */}
        {sortOptions && (
          <div className="flex justify-between items-center mb-6">
            <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
            <div className="h-8 bg-gray-200 rounded w-32 animate-pulse"></div>
          </div>
        )}
        
        {/* Grid Skeleton */}
        <div className={`grid ${getGridCols()} ${getGap()}`}>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg border p-4 animate-pulse">
              <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <svg
          className="w-16 h-16 mx-auto text-gray-300 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className={className}>
      {/* Toolbar */}
      {(sortOptions || products.length > 0) && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium">{products.length}</span> products
          </p>
          
          {sortOptions && onSortChange && (
            <div className="flex items-center space-x-2">
              <label htmlFor="sort" className="text-sm text-gray-600 whitespace-nowrap">
                Sort by:
              </label>
              <select
                id="sort"
                value={currentSort}
                onChange={(e) => onSortChange(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              >
                {sortOptionsList.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {/* Product Grid */}
      <div className={`grid ${getGridCols()} ${getGap()}`}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            variant={variant}
            showRating={showRating}
            showCategory={showCategory}
            showBrand={showBrand}
            showActions={showActions}
            onAddToCart={onAddToCart}
            onQuickView={onQuickView}
            onWishlist={onWishlist}
          />
        ))}
      </div>

      {/* Pagination */}
      {pagination && totalPages > 1 && onPageChange && (
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Page Numbers */}
            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1
              const isCurrentPage = page === currentPage
              
              // Show first page, last page, and pages around current
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              ) {
                return (
                  <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`min-w-[40px] h-10 px-2 rounded-lg transition-colors ${
                      isCurrentPage
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                )
              }
              
              // Show ellipsis
              if (page === currentPage - 2 || page === currentPage + 2) {
                return (
                  <span key={page} className="px-2 text-gray-400">
                    ...
                  </span>
                )
              }
              
              return null
            })}

            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </nav>
        </div>
      )}

      {/* Load More Button (alternative to pagination) */}
      {!pagination && products.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={() => fetchProducts()}
            className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            Load More Products
          </button>
        </div>
      )}
    </div>
  )
}