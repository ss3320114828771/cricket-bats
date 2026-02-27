'use client'

import { useState, useEffect } from 'react'

interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  compareAtPrice?: number | null
  sku: string
  quantity: number
  category: string
  brand: string
  images: string[]
  rating?: number
  reviewCount?: number
  inStock: boolean
}

interface UseProductOptions {
  id?: string
  slug?: string
  fetchOnMount?: boolean
}

interface UseProductReturn {
  product: Product | null
  products: Product[]
  loading: boolean
  error: string | null
  fetchProduct: (idOrSlug: string) => Promise<void>
  fetchProducts: (params?: Record<string, string>) => Promise<void>
  addProduct: (product: Omit<Product, 'id'>) => Promise<boolean>
  updateProduct: (id: string, product: Partial<Product>) => Promise<boolean>
  deleteProduct: (id: string) => Promise<boolean>
  searchProducts: (query: string) => Promise<void>
  filterProducts: (filters: Record<string, any>) => Promise<void>
}

export function useProduct(options: UseProductOptions = {}) {
  const [product, setProduct] = useState<Product | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Fetch product on mount if id or slug provided
  useEffect(() => {
    if (options.fetchOnMount !== false) {
      if (options.id) {
        fetchProduct(options.id)
      } else if (options.slug) {
        fetchProduct(options.slug)
      } else {
        fetchProducts()
      }
    }
  }, [options.id, options.slug])

  // Fetch single product by ID or slug
  const fetchProduct = async (idOrSlug: string) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Mock product data
      const mockProduct: Product = {
        id: idOrSlug,
        name: 'Wireless Headphones',
        slug: 'wireless-headphones',
        description: 'High-quality wireless headphones with noise cancellation.',
        price: 199.99,
        compareAtPrice: 249.99,
        sku: 'WH-001',
        quantity: 50,
        category: 'Electronics',
        brand: 'AudioTech',
        images: ['/images/product-1.jpg', '/images/product-2.jpg'],
        rating: 4.5,
        reviewCount: 128,
        inStock: true
      }
      
      setProduct(mockProduct)
    } catch (err) {
      setError('Failed to fetch product')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Fetch multiple products with optional params
  const fetchProducts = async (params?: Record<string, string>) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock products list
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'Wireless Headphones',
          slug: 'wireless-headphones',
          description: 'High-quality wireless headphones',
          price: 199.99,
          sku: 'WH-001',
          quantity: 50,
          category: 'Electronics',
          brand: 'AudioTech',
          images: ['/images/product-1.jpg'],
          rating: 4.5,
          reviewCount: 128,
          inStock: true
        },
        {
          id: '2',
          name: 'Smart Watch',
          slug: 'smart-watch',
          description: 'Advanced smart watch with fitness tracking',
          price: 299.99,
          compareAtPrice: 349.99,
          sku: 'SW-002',
          quantity: 30,
          category: 'Electronics',
          brand: 'TechWear',
          images: ['/images/product-2.jpg'],
          rating: 4.3,
          reviewCount: 89,
          inStock: true
        },
        {
          id: '3',
          name: 'Cotton T-Shirt',
          slug: 'cotton-t-shirt',
          description: 'Comfortable cotton t-shirt',
          price: 24.99,
          sku: 'TS-003',
          quantity: 100,
          category: 'Clothing',
          brand: 'FashionCo',
          images: ['/images/product-3.jpg'],
          rating: 4.7,
          reviewCount: 256,
          inStock: true
        }
      ]
      
      setProducts(mockProducts)
    } catch (err) {
      setError('Failed to fetch products')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Add new product
  const addProduct = async (newProduct: Omit<Product, 'id'>): Promise<boolean> => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock success
      console.log('Product added:', newProduct)
      return true
    } catch (err) {
      setError('Failed to add product')
      console.error(err)
      return false
    } finally {
      setLoading(false)
    }
  }

  // Update existing product
  const updateProduct = async (id: string, updatedFields: Partial<Product>): Promise<boolean> => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update local state if we have the product
      if (product && product.id === id) {
        setProduct({ ...product, ...updatedFields })
      }
      
      // Update products list
      setProducts(prev => 
        prev.map(p => p.id === id ? { ...p, ...updatedFields } : p)
      )
      
      return true
    } catch (err) {
      setError('Failed to update product')
      console.error(err)
      return false
    } finally {
      setLoading(false)
    }
  }

  // Delete product
  const deleteProduct = async (id: string): Promise<boolean> => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Update local state
      if (product && product.id === id) {
        setProduct(null)
      }
      
      setProducts(prev => prev.filter(p => p.id !== id))
      
      return true
    } catch (err) {
      setError('Failed to delete product')
      console.error(err)
      return false
    } finally {
      setLoading(false)
    }
  }

  // Search products
  const searchProducts = async (query: string) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call with search
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Filter mock products by search query
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase())
      )
      
      setProducts(filtered)
    } catch (err) {
      setError('Failed to search products')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Filter products
  const filterProducts = async (filters: Record<string, any>) => {
    setLoading(true)
    setError(null)
    
    try {
      // Simulate API call with filters
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // In a real app, you'd call your API with filters
      console.log('Applying filters:', filters)
      
      // For demo, just refetch products
      await fetchProducts()
    } catch (err) {
      setError('Failed to filter products')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return {
    product,
    products,
    loading,
    error,
    fetchProduct,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    filterProducts
  }
}

// Simplified hook for single product
export function useSingleProduct(id?: string) {
  const { product, loading, error, fetchProduct } = useProduct({ id, fetchOnMount: !!id })
  
  return {
    product,
    loading,
    error,
    refresh: () => id && fetchProduct(id)
  }
}

// Simplified hook for product list
export function useProductList(initialParams?: Record<string, string>) {
  const { products, loading, error, fetchProducts, searchProducts, filterProducts } = useProduct()
  
  useEffect(() => {
    fetchProducts(initialParams)
  }, [])
  
  return {
    products,
    loading,
    error,
    search: searchProducts,
    filter: filterProducts,
    refresh: () => fetchProducts(initialParams)
  }
}

// Hook for product cart operations
export function useProductCart() {
  const [cart, setCart] = useState<{ productId: string; quantity: number }[]>([])
  
  const addToCart = (productId: string, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId)
      if (existing) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { productId, quantity }]
    })
  }
  
  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId))
  }
  
  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(prev =>
        prev.map(item =>
          item.productId === productId ? { ...item, quantity } : item
        )
      )
    }
  }
  
  const clearCart = () => {
    setCart([])
  }
  
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  
  return {
    cart,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
}