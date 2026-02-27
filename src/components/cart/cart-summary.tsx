'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface CartSummaryProps {
  subtotal?: number
  tax?: number
  shipping?: number
  discount?: number
  total?: number
  itemCount?: number
  showBreakdown?: boolean
  showCheckoutButton?: boolean
  checkoutUrl?: string
  className?: string
  onCheckout?: () => void
  currency?: string
  loading?: boolean
  freeShippingThreshold?: number
  estimatedDelivery?: string
}

export default function CartSummary({
  subtotal: externalSubtotal,
  tax: externalTax,
  shipping: externalShipping,
  discount: externalDiscount,
  total: externalTotal,
  itemCount: externalItemCount,
  showBreakdown = true,
  showCheckoutButton = true,
  checkoutUrl = '/checkout',
  className = '',
  onCheckout,
  currency = 'USD',
  loading: externalLoading = false,
  freeShippingThreshold = 100,
  estimatedDelivery
}: CartSummaryProps) {
  const router = useRouter()
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(externalLoading)
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [promoLoading, setPromoLoading] = useState(false)

  // Load cart from localStorage if no external props provided
  useEffect(() => {
    if (
      externalSubtotal === undefined ||
      externalTax === undefined ||
      externalShipping === undefined ||
      externalTotal === undefined
    ) {
      loadCartFromStorage()
    }

    // Listen for cart updates
    const handleCartUpdate = () => {
      loadCartFromStorage()
    }

    window.addEventListener('cartUpdated', handleCartUpdate)
    return () => window.removeEventListener('cartUpdated', handleCartUpdate)
  }, [externalSubtotal, externalTax, externalShipping, externalTotal])

  const loadCartFromStorage = () => {
    try {
      const storedCart = localStorage.getItem('cart')
      if (storedCart) {
        const cartItems = JSON.parse(storedCart)
        setItems(cartItems)
      } else {
        setItems([])
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error)
    }
  }

  // Calculate totals from cart items
  const calculateSubtotal = (): number => {
    if (externalSubtotal !== undefined) return externalSubtotal
    return items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const calculateItemCount = (): number => {
    if (externalItemCount !== undefined) return externalItemCount
    return items.reduce((count, item) => count + item.quantity, 0)
  }

  const calculateTax = (subtotal: number): number => {
    if (externalTax !== undefined) return externalTax
    return subtotal * 0.1 // 10% tax - configurable in real app
  }

  const calculateShipping = (subtotal: number): number => {
    if (externalShipping !== undefined) return externalShipping
    if (subtotal >= freeShippingThreshold) return 0
    return 10 // Default shipping cost
  }

  const calculateDiscount = (): number => {
    if (externalDiscount !== undefined) return externalDiscount
    return promoApplied ? calculateSubtotal() * 0.1 : 0 // 10% discount if promo applied
  }

  const calculateTotal = (): number => {
    if (externalTotal !== undefined) return externalTotal
    const subtotal = calculateSubtotal()
    const tax = calculateTax(subtotal)
    const shipping = calculateShipping(subtotal)
    const discount = calculateDiscount()
    return subtotal + tax + shipping - discount
  }

  const subtotal = calculateSubtotal()
  const itemCount = calculateItemCount()
  const tax = calculateTax(subtotal)
  const shipping = calculateShipping(subtotal)
  const discount = calculateDiscount()
  const total = calculateTotal()

  const shippingProgress = Math.min((subtotal / freeShippingThreshold) * 100, 100)
  const remainingForFreeShipping = Math.max(freeShippingThreshold - subtotal, 0)

  const handlePromoSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!promoCode.trim()) {
      setPromoError('Please enter a promo code')
      return
    }

    setPromoLoading(true)
    setPromoError('')

    try {
      // Simulate API call to validate promo code
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock validation - in real app, this would call your API
      if (promoCode.toUpperCase() === 'SAVE10') {
        setPromoApplied(true)
        setPromoError('')
      } else {
        setPromoError('Invalid promo code')
        setPromoApplied(false)
      }
    } catch (error) {
      setPromoError('Error applying promo code')
    } finally {
      setPromoLoading(false)
    }
  }

  const handleRemovePromo = () => {
    setPromoApplied(false)
    setPromoCode('')
    setPromoError('')
  }

  const handleCheckout = () => {
    if (onCheckout) {
      onCheckout()
    } else {
      router.push(checkoutUrl)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount)
  }

  if (loading || externalLoading) {
    return (
      <div className={`bg-white rounded-lg border p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3 mb-4">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
          <div className="h-10 bg-gray-200 rounded mt-6"></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg border p-6 ${className}`}>
      <h2 className="text-lg font-bold mb-4">Order Summary</h2>
      
      {/* Item Count */}
      <div className="mb-4 pb-4 border-b">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Items</span>
          <span className="font-medium">{itemCount}</span>
        </div>
      </div>

      {/* Price Breakdown */}
      {showBreakdown && (
        <div className="space-y-3 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-600 flex items-center">
              Shipping
              {shipping === 0 && (
                <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                  Free
                </span>
              )}
            </span>
            <span className="font-medium">
              {shipping === 0 ? (
                <span className="text-green-600">Free</span>
              ) : (
                formatCurrency(shipping)
              )}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax (10%)</span>
            <span className="font-medium">{formatCurrency(tax)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span className="flex items-center">
                Discount
                <button
                  onClick={handleRemovePromo}
                  className="ml-2 text-gray-400 hover:text-red-500"
                  aria-label="Remove discount"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
              <span>-{formatCurrency(discount)}</span>
            </div>
          )}
        </div>
      )}

      {/* Free Shipping Progress */}
      {subtotal < freeShippingThreshold && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex justify-between text-sm text-blue-700 mb-2">
            <span>Free shipping</span>
            <span className="font-medium">
              {formatCurrency(remainingForFreeShipping)} more
            </span>
          </div>
          <div className="w-full h-2 bg-blue-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
          <p className="text-xs text-blue-600 mt-2">
            Add {formatCurrency(remainingForFreeShipping)} more to get free shipping!
          </p>
        </div>
      )}

      {/* Promo Code */}
      <div className="mb-4">
        <form onSubmit={handlePromoSubmit} className="flex gap-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
            placeholder="Promo code"
            className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={promoApplied || promoLoading}
          />
          <button
            type="submit"
            disabled={promoApplied || promoLoading}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium disabled:opacity-50"
          >
            {promoLoading ? (
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : promoApplied ? (
              'Applied'
            ) : (
              'Apply'
            )}
          </button>
        </form>
        {promoError && (
          <p className="text-xs text-red-500 mt-1">{promoError}</p>
        )}
        {promoApplied && (
          <p className="text-xs text-green-500 mt-1">Promo code applied successfully!</p>
        )}
      </div>

      {/* Total */}
      <div className="border-t pt-4 mb-4">
        <div className="flex justify-between items-center">
          <span className="font-bold">Total</span>
          <div className="text-right">
            <span className="text-2xl font-bold text-blue-600">
              {formatCurrency(total)}
            </span>
            <p className="text-xs text-gray-500">
              Including taxes & shipping
            </p>
          </div>
        </div>
      </div>

      {/* Estimated Delivery */}
      {estimatedDelivery && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg text-sm">
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Estimated delivery: <span className="font-medium">{estimatedDelivery}</span></span>
          </div>
        </div>
      )}

      {/* Checkout Button */}
      {showCheckoutButton && (
        <button
          onClick={handleCheckout}
          disabled={itemCount === 0}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Proceed to Checkout
        </button>
      )}

      {/* Payment Methods */}
      <div className="mt-4">
        <p className="text-xs text-gray-500 text-center mb-2">We accept:</p>
        <div className="flex justify-center space-x-2">
          <div className="w-10 h-6 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-600">Visa</div>
          <div className="w-10 h-6 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-600">MC</div>
          <div className="w-10 h-6 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-600">Amex</div>
          <div className="w-10 h-6 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-600">PP</div>
          <div className="w-10 h-6 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-600">G Pay</div>
        </div>
      </div>

      {/* Security Seal */}
      <div className="mt-4 text-center">
        <div className="inline-flex items-center text-xs text-gray-500">
          <svg className="w-4 h-4 mr-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Secure Checkout
        </div>
      </div>
    </div>
  )
}