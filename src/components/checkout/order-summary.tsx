'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
  variant?: {
    name: string
    attributes?: Record<string, string>
  }
}

interface OrderSummaryProps {
  items?: OrderItem[]
  subtotal?: number
  tax?: number
  shipping?: number
  discount?: number
  total?: number
  className?: string
  showItems?: boolean
  compact?: boolean
  currency?: string
  loading?: boolean
}

export default function OrderSummary({
  items: externalItems,
  subtotal: externalSubtotal,
  tax: externalTax,
  shipping: externalShipping,
  discount: externalDiscount,
  total: externalTotal,
  className = '',
  showItems = true,
  compact = false,
  currency = 'USD',
  loading = false
}: OrderSummaryProps) {
  const [items, setItems] = useState<OrderItem[]>([])
  const [calculatedTotals, setCalculatedTotals] = useState({
    subtotal: 0,
    tax: 0,
    shipping: 5.99,
    discount: 0,
    total: 0
  })

  // Load cart from localStorage if no external items provided
  useEffect(() => {
    if (!externalItems) {
      loadCartFromStorage()
    }

    // Listen for cart updates
    const handleCartUpdate = () => {
      loadCartFromStorage()
    }

    window.addEventListener('cartUpdated', handleCartUpdate)
    return () => window.removeEventListener('cartUpdated', handleCartUpdate)
  }, [externalItems])

  // Calculate totals when items change
  useEffect(() => {
    if (externalItems) {
      setItems(externalItems)
    }
  }, [externalItems])

  useEffect(() => {
    calculateTotals()
  }, [items, externalSubtotal, externalTax, externalShipping, externalDiscount])

  const loadCartFromStorage = () => {
    try {
      const storedCart = localStorage.getItem('cart')
      if (storedCart) {
        setItems(JSON.parse(storedCart))
      }
    } catch (error) {
      console.error('Error loading cart:', error)
    }
  }

  const calculateTotals = () => {
    // Use external values if provided
    if (
      externalSubtotal !== undefined &&
      externalTax !== undefined &&
      externalShipping !== undefined &&
      externalTotal !== undefined
    ) {
      setCalculatedTotals({
        subtotal: externalSubtotal,
        tax: externalTax,
        shipping: externalShipping,
        discount: externalDiscount || 0,
        total: externalTotal
      })
      return
    }

    // Calculate from items
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const tax = subtotal * 0.1 // 10% tax
    const shipping = subtotal > 100 ? 0 : 5.99 // Free shipping over $100
    const discount = externalDiscount || 0
    const total = subtotal + tax + shipping - discount

    setCalculatedTotals({
      subtotal,
      tax,
      shipping,
      discount,
      total
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount)
  }

  const getItemCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0)
  }

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-8 bg-gray-200 rounded mt-4"></div>
          </div>
        </div>
      </div>
    )
  }

  if (compact) {
    // Compact version (for sidebar or mobile)
    return (
      <div className={`bg-white rounded-lg border p-4 ${className}`}>
        <h3 className="font-semibold mb-3">Order Summary</h3>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal ({getItemCount()} items)</span>
            <span>{formatCurrency(calculatedTotals.subtotal)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping</span>
            <span>
              {calculatedTotals.shipping === 0 ? (
                <span className="text-green-600">Free</span>
              ) : (
                formatCurrency(calculatedTotals.shipping)
              )}
            </span>
          </div>
          
          {calculatedTotals.discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-{formatCurrency(calculatedTotals.discount)}</span>
            </div>
          )}
          
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="text-lg text-blue-600">{formatCurrency(calculatedTotals.total)}</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Full version
  return (
    <div className={`bg-white rounded-lg border ${className}`}>
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold">Order Summary</h2>
      </div>

      {/* Items List */}
      {showItems && items.length > 0 && (
        <div className="p-6 border-b">
          <h3 className="font-medium mb-4">Items ({getItemCount()})</h3>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex space-x-4">
                {/* Item Image */}
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <span className="text-xs text-gray-400">No image</span>
                    </div>
                  )}
                </div>

                {/* Item Details */}
                <div className="flex-1">
                  <Link 
                    href={`/products/${item.id}`}
                    className="font-medium hover:text-blue-600 transition-colors"
                  >
                    {item.name}
                  </Link>
                  
                  {item.variant && (
                    <p className="text-sm text-gray-500">
                      {item.variant.name}
                      {item.variant.attributes && (
                        <span>
                          {' '}
                          ({Object.entries(item.variant.attributes)
                            .map(([key, value]) => `${key}: ${value}`)
                            .join(', ')})
                        </span>
                      )}
                    </p>
                  )}
                  
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                    <span className="font-medium">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Price Breakdown */}
      <div className="p-6">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span>{formatCurrency(calculatedTotals.subtotal)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax (10%)</span>
            <span>{formatCurrency(calculatedTotals.tax)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-600 flex items-center">
              Shipping
              {calculatedTotals.shipping === 0 && (
                <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                  Free
                </span>
              )}
            </span>
            <span>
              {calculatedTotals.shipping === 0 ? (
                <span className="text-green-600">Free</span>
              ) : (
                formatCurrency(calculatedTotals.shipping)
              )}
            </span>
          </div>

          {calculatedTotals.discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Discount</span>
              <span>-{formatCurrency(calculatedTotals.discount)}</span>
            </div>
          )}

          {/* Free Shipping Progress */}
          {calculatedTotals.subtotal < 100 && calculatedTotals.subtotal > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-700">
                Add {formatCurrency(100 - calculatedTotals.subtotal)} more to get free shipping!
              </p>
              <div className="w-full h-1.5 bg-blue-200 rounded-full mt-2 overflow-hidden">
                <div 
                  className="h-full bg-blue-600 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((calculatedTotals.subtotal / 100) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Promo Code Input */}
          <div className="mt-4 pt-4 border-t">
            <label htmlFor="promo" className="block text-sm font-medium mb-2">
              Promo Code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="promo"
                placeholder="Enter code"
                className="flex-1 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
              >
                Apply
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Try "SAVE10" for 10% off
            </p>
          </div>

          {/* Total */}
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between items-center">
              <span className="font-bold">Total</span>
              <div className="text-right">
                <span className="text-2xl font-bold text-blue-600">
                  {formatCurrency(calculatedTotals.total)}
                </span>
                <p className="text-xs text-gray-500">
                  Including taxes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}