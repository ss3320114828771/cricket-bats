'use client'

import { useState, useEffect } from 'react'

interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
  variant?: {
    name: string
    value: string
  }
  maxQuantity?: number
}

interface CartSummary {
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  itemCount: number
}

interface UseCartReturn {
  items: CartItem[]
  summary: CartSummary
  loading: boolean
  addItem: (item: Omit<CartItem, 'id'>) => void
  updateQuantity: (itemId: string, quantity: number) => void
  removeItem: (itemId: string) => void
  clearCart: () => void
  isInCart: (productId: string, variant?: string) => boolean
  getItemCount: (productId: string) => number
}

export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)

  // Load cart from localStorage on mount
  useEffect(() => {
    loadCart()
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!loading) {
      saveCart()
    }
  }, [items])

  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem('cart')
      if (savedCart) {
        setItems(JSON.parse(savedCart))
      }
    } catch (error) {
      console.error('Failed to load cart:', error)
    } finally {
      setLoading(false)
    }
  }

  const saveCart = () => {
    try {
      localStorage.setItem('cart', JSON.stringify(items))
      // Dispatch event for other components to listen
      window.dispatchEvent(new Event('cartUpdated'))
    } catch (error) {
      console.error('Failed to save cart:', error)
    }
  }

  const calculateSummary = (cartItems: CartItem[]): CartSummary => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0)
    const tax = subtotal * 0.1 // 10% tax
    const shipping = subtotal > 100 ? 0 : 10 // Free shipping over $100
    const discount = 0 // Can be implemented later
    const total = subtotal + tax + shipping - discount

    return {
      subtotal,
      tax,
      shipping,
      discount,
      total,
      itemCount
    }
  }

  const addItem = (newItem: Omit<CartItem, 'id'>) => {
    setItems(prev => {
      // Check if item already exists (same product and variant)
      const existingIndex = prev.findIndex(item => 
        item.productId === newItem.productId && 
        JSON.stringify(item.variant) === JSON.stringify(newItem.variant)
      )

      if (existingIndex > -1) {
        // Update existing item quantity
        const updated = [...prev]
        const currentQuantity = updated[existingIndex].quantity
        const maxQuantity = newItem.maxQuantity || Infinity
        
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(currentQuantity + newItem.quantity, maxQuantity)
        }
        return updated
      }

      // Add new item
      return [...prev, {
        ...newItem,
        id: `${newItem.productId}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
      }]
    })
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(itemId)
      return
    }

    setItems(prev =>
      prev.map(item =>
        item.id === itemId
          ? { ...item, quantity: Math.min(quantity, item.maxQuantity || Infinity) }
          : item
      )
    )
  }

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId))
  }

  const clearCart = () => {
    setItems([])
  }

  const isInCart = (productId: string, variant?: string): boolean => {
    return items.some(item => 
      item.productId === productId && 
      JSON.stringify(item.variant) === JSON.stringify(variant ? { value: variant } : undefined)
    )
  }

  const getItemCount = (productId: string): number => {
    return items
      .filter(item => item.productId === productId)
      .reduce((total, item) => total + item.quantity, 0)
  }

  const summary = calculateSummary(items)

  return {
    items,
    summary,
    loading,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    isInCart,
    getItemCount
  }
}

// Simplified hook for cart count (useful for header)
export function useCartCount() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const updateCount = () => {
      try {
        const cart = localStorage.getItem('cart')
        if (cart) {
          const items = JSON.parse(cart)
          const total = items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0)
          setCount(total)
        } else {
          setCount(0)
        }
      } catch (error) {
        console.error('Failed to get cart count:', error)
      }
    }

    updateCount()
    window.addEventListener('cartUpdated', updateCount)
    return () => window.removeEventListener('cartUpdated', updateCount)
  }, [])

  return count
}

// Hook for cart total
export function useCartTotal() {
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const updateTotal = () => {
      try {
        const cart = localStorage.getItem('cart')
        if (cart) {
          const items = JSON.parse(cart)
          const subtotal = items.reduce((sum: number, item: CartItem) => sum + (item.price * item.quantity), 0)
          setTotal(subtotal)
        } else {
          setTotal(0)
        }
      } catch (error) {
        console.error('Failed to get cart total:', error)
      }
    }

    updateTotal()
    window.addEventListener('cartUpdated', updateTotal)
    return () => window.removeEventListener('cartUpdated', updateTotal)
  }, [])

  return total
}

// Hook for cart actions (without state, just functions)
export function useCartActions() {
  const addToCart = (product: { id: string; name: string; price: number; image?: string }) => {
    try {
      const cart = localStorage.getItem('cart')
      const items: CartItem[] = cart ? JSON.parse(cart) : []
      
      const existingItem = items.find(item => item.productId === product.id)
      
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        items.push({
          id: `${product.id}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image
        })
      }
      
      localStorage.setItem('cart', JSON.stringify(items))
      window.dispatchEvent(new Event('cartUpdated'))
    } catch (error) {
      console.error('Failed to add to cart:', error)
    }
  }

  const removeFromCart = (itemId: string) => {
    try {
      const cart = localStorage.getItem('cart')
      if (cart) {
        const items: CartItem[] = JSON.parse(cart)
        const filtered = items.filter(item => item.id !== itemId)
        localStorage.setItem('cart', JSON.stringify(filtered))
        window.dispatchEvent(new Event('cartUpdated'))
      }
    } catch (error) {
      console.error('Failed to remove from cart:', error)
    }
  }

  const updateCartQuantity = (itemId: string, quantity: number) => {
    try {
      const cart = localStorage.getItem('cart')
      if (cart) {
        const items: CartItem[] = JSON.parse(cart)
        const updated = items.map(item =>
          item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item
        )
        localStorage.setItem('cart', JSON.stringify(updated))
        window.dispatchEvent(new Event('cartUpdated'))
      }
    } catch (error) {
      console.error('Failed to update cart:', error)
    }
  }

  const clearCart = () => {
    try {
      localStorage.removeItem('cart')
      window.dispatchEvent(new Event('cartUpdated'))
    } catch (error) {
      console.error('Failed to clear cart:', error)
    }
  }

  return {
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
  }
}