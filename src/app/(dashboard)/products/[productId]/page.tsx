'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

interface Product {
  id: string
  name: string
  description: string
  price: number
  compareAtPrice: number | null
  cost: number
  sku: string
  barcode: string
  quantity: number
  lowStockThreshold: number
  category: string
  brand: string
  tags: string[]
  images: string[]
  status: 'active' | 'draft' | 'archived'
  weight: number
  dimensions: {
    length: number
    width: number
    height: number
  }
  isPhysical: boolean
  isTaxable: boolean
  seo: {
    title: string
    description: string
    slug: string
  }
  createdAt: string
  updatedAt: string
}

export default function ProductDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params.productId as string
  
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    // Simulate API call to fetch product details
    const fetchProduct = async () => {
      setLoading(true)
      try {
        // Mock data - in real app, this would be an API call
        setTimeout(() => {
          const mockProduct: Product = {
            id: productId,
            name: 'Wireless Headphones',
            description: 'High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality. Features include Bluetooth 5.0, built-in microphone for calls, and comfortable over-ear design.',
            price: 199.99,
            compareAtPrice: 249.99,
            cost: 120.00,
            sku: 'WH-001-BLK',
            barcode: '123456789012',
            quantity: 50,
            lowStockThreshold: 10,
            category: 'Electronics',
            brand: 'AudioTech',
            tags: ['wireless', 'headphones', 'audio', 'bluetooth', 'noise-cancelling'],
            images: [
              'https://via.placeholder.com/600x600?text=Product+Image+1',
              'https://via.placeholder.com/600x600?text=Product+Image+2',
              'https://via.placeholder.com/600x600?text=Product+Image+3',
              'https://via.placeholder.com/600x600?text=Product+Image+4'
            ],
            status: 'active',
            weight: 0.5,
            dimensions: {
              length: 7.5,
              width: 6.0,
              height: 3.0
            },
            isPhysical: true,
            isTaxable: true,
            seo: {
              title: 'Wireless Headphones | AudioTech',
              description: 'Shop the best wireless headphones with noise cancellation',
              slug: 'wireless-headphones'
            },
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-20T14:20:00Z'
          }
          setProduct(mockProduct)
          setLoading(false)
        }, 1000)
      } catch (error) {
        console.error('Error fetching product:', error)
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  const handleDelete = async () => {
    setDeleting(true)
    try {
      // Simulate API call to delete product
      await new Promise(resolve => setTimeout(resolve, 1500))
      console.log('Product deleted:', productId)
      router.push('/dashboard/products')
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Failed to delete product')
    } finally {
      setDeleting(false)
      setShowDeleteModal(false)
    }
  }

  const handleStatusChange = async () => {
    if (!product) return
    
    const newStatus = product.status === 'active' ? 'draft' : 'active'
    try {
      // Simulate API call to update status
      await new Promise(resolve => setTimeout(resolve, 500))
      setProduct({ ...product, status: newStatus })
      alert(`Product status updated to ${newStatus}`)
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update product status')
    }
  }

  const getStatusColor = (status: Product['status']) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      archived: 'bg-gray-100 text-gray-800'
    }
    return colors[status]
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link
            href="/dashboard/products"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const isLowStock = product.quantity <= product.lowStockThreshold

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <Link
            href="/dashboard/products"
            className="text-blue-500 hover:text-blue-700 mb-2 inline-block"
          >
            ← Back to Products
          </Link>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-gray-600">SKU: {product.sku}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handleStatusChange}
            className={`px-4 py-2 rounded transition-colors ${
              product.status === 'active'
                ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            {product.status === 'active' ? 'Set as Draft' : 'Publish Product'}
          </button>
          <Link
            href={`/dashboard/products/${product.id}/edit`}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Edit Product
          </Link>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="border rounded-lg p-4 bg-white">
          <p className="text-sm text-gray-600">Status</p>
          <span className={`inline-block px-2 py-1 rounded-full text-sm mt-1 ${getStatusColor(product.status)}`}>
            {product.status.charAt(0).toUpperCase() + product.status.slice(1)}
          </span>
        </div>
        <div className="border rounded-lg p-4 bg-white">
          <p className="text-sm text-gray-600">Stock Quantity</p>
          <p className={`text-xl font-bold ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
            {product.quantity} units
          </p>
          {isLowStock && (
            <p className="text-xs text-red-600 mt-1">Low stock threshold: {product.lowStockThreshold}</p>
          )}
        </div>
        <div className="border rounded-lg p-4 bg-white">
          <p className="text-sm text-gray-600">Price</p>
          <p className="text-xl font-bold">{formatCurrency(product.price)}</p>
          {product.compareAtPrice && (
            <p className="text-xs text-gray-500 line-through">{formatCurrency(product.compareAtPrice)}</p>
          )}
        </div>
        <div className="border rounded-lg p-4 bg-white">
          <p className="text-sm text-gray-600">Profit Margin</p>
          <p className="text-xl font-bold text-green-600">
            {formatCurrency(product.price - product.cost)}
          </p>
          <p className="text-xs text-gray-500">
            Margin: {(((product.price - product.cost) / product.price) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Images */}
        <div className="lg:col-span-1">
          <div className="border rounded-lg p-4 bg-white">
            {/* Main Image */}
            <div className="mb-4">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-auto rounded-lg"
              />
            </div>
            
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    activeImage === index ? 'border-blue-500' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="border rounded-lg p-6 bg-white">
            <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Category</p>
                <p className="font-medium">{product.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Brand</p>
                <p className="font-medium">{product.brand || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Barcode</p>
                <p className="font-medium">{product.barcode || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Product Type</p>
                <p className="font-medium">{product.isPhysical ? 'Physical' : 'Digital'}</p>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Description</p>
              <p className="text-gray-800">{product.description}</p>
            </div>

            {product.tags.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Shipping Information */}
          {product.isPhysical && (
            <div className="border rounded-lg p-6 bg-white">
              <h2 className="text-lg font-semibold mb-4">Shipping Information</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Weight</p>
                  <p className="font-medium">{product.weight} kg</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Length</p>
                  <p className="font-medium">{product.dimensions.length} cm</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Width</p>
                  <p className="font-medium">{product.dimensions.width} cm</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Height</p>
                  <p className="font-medium">{product.dimensions.height} cm</p>
                </div>
              </div>
            </div>
          )}

          {/* Tax Information */}
          <div className="border rounded-lg p-6 bg-white">
            <h2 className="text-lg font-semibold mb-4">Tax Information</h2>
            <p className="font-medium">
              {product.isTaxable ? 'This product is taxable' : 'This product is not taxable'}
            </p>
          </div>

          {/* SEO Information */}
          <div className="border rounded-lg p-6 bg-white">
            <h2 className="text-lg font-semibold mb-4">SEO Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Meta Title</p>
                <p className="font-medium">{product.seo.title || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Meta Description</p>
                <p className="font-medium">{product.seo.description || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">URL Slug</p>
                <p className="font-medium text-blue-600">/{product.seo.slug}</p>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="border rounded-lg p-6 bg-white">
            <h2 className="text-lg font-semibold mb-4">Timeline</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="font-medium">{formatDate(product.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="font-medium">{formatDate(product.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Delete Product</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{product.name}"? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border rounded hover:bg-gray-50 transition-colors"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Delete Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}