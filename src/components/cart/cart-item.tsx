'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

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
  maxQuantity?: number
}

interface CartItemsProps {
  items?: CartItem[]
  editable?: boolean
  showTotals?: boolean
  onUpdateQuantity?: (itemId: string, quantity: number) => void
  onRemoveItem?: (itemId: string) => void
  onClearCart?: () => void
  className?: string
}

export default function CartItems({
  items: initialItems,
  editable = true,
  showTotals = true,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  className = ''
}: CartItemsProps) {
  const router = useRouter()
  const [items, setItems] = useState<CartItem[]>(initialItems || [])
  const [loading, setLoading] = useState<Record<string, boolean>>({})
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  // Load cart from localStorage if no items provided
  useEffect(() => {
    if (!initialItems) {
      loadCartFromStorage()
    }

    // Listen for cart updates
    const handleCartUpdate = () => {
      loadCartFromStorage()
    }

    window.addEventListener('cartUpdated', handleCartUpdate)
    return () => window.removeEventListener('cartUpdated', handleCartUpdate)
  }, [initialItems])

  const loadCartFromStorage = () => {
    try {
      const storedCart = localStorage.getItem('cart')
      if (storedCart) {
        setItems(JSON.parse(storedCart))
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error)
    }
  }

  const saveCartToStorage = (updatedItems: CartItem[]) => {
    try {
      localStorage.setItem('cart', JSON.stringify(updatedItems))
      window.dispatchEvent(new Event('cartUpdated'))
    } catch (error) {
      console.error('Error saving cart to localStorage:', error)
    }
  }

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return

    setUpdatingId(itemId)
    setLoading(prev => ({ ...prev, [itemId]: true }))

    try {
      // Update local state
      const updatedItems = items.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
      setItems(updatedItems)

      // Save to localStorage if no external handler
      if (!onUpdateQuantity) {
        saveCartToStorage(updatedItems)
      }

      // Call external handler if provided
      if (onUpdateQuantity) {
        await onUpdateQuantity(itemId, newQuantity)
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300))
    } catch (error) {
      console.error('Error updating quantity:', error)
      // Revert on error
      loadCartFromStorage()
    } finally {
      setUpdatingId(null)
      setLoading(prev => ({ ...prev, [itemId]: false }))
    }
  }

  const handleRemoveItem = async (itemId: string) => {
    setUpdatingId(itemId)
    setLoading(prev => ({ ...prev, [itemId]: true }))

    try {
      // Update local state
      const updatedItems = items.filter(item => item.id !== itemId)
      setItems(updatedItems)

      // Save to localStorage if no external handler
      if (!onRemoveItem) {
        saveCartToStorage(updatedItems)
      }

      // Call external handler if provided
      if (onRemoveItem) {
        await onRemoveItem(itemId)
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300))
    } catch (error) {
      console.error('Error removing item:', error)
      // Revert on error
      loadCartFromStorage()
    } finally {
      setUpdatingId(null)
      setLoading(prev => ({ ...prev, [itemId]: false }))
    }
  }

  const handleClearCart = async () => {
    setShowClearConfirm(false)
    setUpdatingId('clear')

    try {
      // Update local state
      setItems([])

      // Save to localStorage if no external handler
      if (!onClearCart) {
        saveCartToStorage([])
      }

      // Call external handler if provided
      if (onClearCart) {
        await onClearCart()
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
    } catch (error) {
      console.error('Error clearing cart:', error)
      // Revert on error
      loadCartFromStorage()
    } finally {
      setUpdatingId(null)
    }
  }

  const calculateSubtotal = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const calculateTax = (subtotal: number) => {
    return subtotal * 0.1 // 10% tax - configurable in real app
  }

  const calculateShipping = (subtotal: number) => {
    return subtotal > 100 ? 0 : 10 // Free shipping over $100
  }

  const calculateTotal = () => {
    const subtotal = calculateSubtotal()
    const tax = calculateTax(subtotal)
    const shipping = calculateShipping(subtotal)
    return subtotal + tax + shipping
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (items.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="mb-4">
          <svg className="w-24 h-24 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
        <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
        <Link
          href="/products"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className={className}>
      {/* Cart Items List */}
      <div className="bg-white rounded-lg border overflow-hidden">
        {/* Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b text-sm font-medium text-gray-600">
          <div className="col-span-6">Product</div>
          <div className="col-span-2 text-center">Price</div>
          <div className="col-span-2 text-center">Quantity</div>
          <div className="col-span-2 text-right">Total</div>
        </div>

        {/* Items */}
        {items.map((item) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 md:grid-cols-12 gap-4 p-4 border-b last:border-0 items-center hover:bg-gray-50 transition-colors ${
              updatingId === item.id ? 'opacity-50' : ''
            }`}
          >
            {/* Product Info */}
            <div className="md:col-span-6 flex items-center space-x-4">
              {/* Product Image */}
              <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div>
                <Link
                  href={`/products/${item.productId}`}
                  className="font-medium text-gray-900 hover:text-blue-600 transition-colors"
                >
                  {item.name}
                </Link>
                {item.variant && (
                  <div className="mt-1">
                    <p className="text-sm text-gray-500">{item.variant.name}</p>
                    {item.variant.attributes && (
                      <div className="flex flex-wrap gap-2 mt-1">
                        {Object.entries(item.variant.attributes).map(([key, value]) => (
                          <span key={key} className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {key}: {value}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="md:col-span-2 text-center">
              <span className="md:hidden text-sm text-gray-500 mr-2">Price:</span>
              <span className="font-medium">{formatCurrency(item.price)}</span>
            </div>

            {/* Quantity */}
            <div className="md:col-span-2">
              <div className="flex items-center justify-center">
                <span className="md:hidden text-sm text-gray-500 mr-2">Qty:</span>
                {editable ? (
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={loading[item.id] || item.quantity <= 1}
                      className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg disabled:opacity-50"
                      aria-label="Decrease quantity"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    
                    <span className="w-10 text-center py-1">
                      {loading[item.id] ? (
                        <svg className="animate-spin h-4 w-4 mx-auto" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      ) : (
                        item.quantity
                      )}
                    </span>
                    
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      disabled={loading[item.id] || (item.maxQuantity ? item.quantity >= item.maxQuantity : false)}
                      className="px-2 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg disabled:opacity-50"
                      aria-label="Increase quantity"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <span>{item.quantity}</span>
                )}
              </div>
            </div>

            {/* Total & Actions */}
            <div className="md:col-span-2 flex items-center justify-between md:justify-end">
              <div>
                <span className="md:hidden text-sm text-gray-500 mr-2">Total:</span>
                <span className="font-bold text-blue-600">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
              
              {editable && (
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  disabled={loading[item.id]}
                  className="ml-4 text-red-500 hover:text-red-700 disabled:opacity-50"
                  aria-label="Remove item"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Cart Actions */}
        {editable && items.length > 0 && (
          <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
            <button
              onClick={() => setShowClearConfirm(true)}
              disabled={updatingId === 'clear'}
              className="text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50 flex items-center"
            >
              {updatingId === 'clear' ? (
                <>
                  <svg className="animate-spin h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Clearing...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Clear Cart
                </>
              )}
            </button>

            <Link
              href="/products"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Continue Shopping
            </Link>
          </div>
        )}
      </div>

      {/* Clear Cart Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Clear Cart</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to remove all items from your cart? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClearCart}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Summary */}
      {showTotals && items.length > 0 && (
        <div className="mt-6 bg-white rounded-lg border p-6">
          <h3 className="text-lg font-bold mb-4">Order Summary</h3>
          
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal ({items.length} items)</span>
              <span className="font-medium">{formatCurrency(calculateSubtotal())}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="font-medium">
                {calculateShipping(calculateSubtotal()) === 0 ? (
                  <span className="text-green-600">Free</span>
                ) : (
                  formatCurrency(calculateShipping(calculateSubtotal()))
                )}
              </span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (10%)</span>
              <span className="font-medium">{formatCurrency(calculateTax(calculateSubtotal()))}</span>
            </div>
            
            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-xl text-blue-600">{formatCurrency(calculateTotal())}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Including all taxes and shipping
              </p>
            </div>
          </div>

          {editable && (
            <Link
              href="/checkout"
              className="block w-full text-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Proceed to Checkout
            </Link>
          )}
        </div>
      )}
    </div>
  )
}