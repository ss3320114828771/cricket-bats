'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Product {
  id: string
  name: string
  sku: string
  price: number
  compareAtPrice: number | null
  quantity: number
  category: string
  brand: string
  status: 'active' | 'draft' | 'archived'
  image: string
  createdAt: string
}

export default function ProductsPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [stockFilter, setStockFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('newest')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  
  // Mock data - in real app, this would come from an API
  const [products] = useState<Product[]>([
    {
      id: '1',
      name: 'Wireless Headphones',
      sku: 'WH-001-BLK',
      price: 199.99,
      compareAtPrice: 249.99,
      quantity: 50,
      category: 'Electronics',
      brand: 'AudioTech',
      status: 'active',
      image: 'https://via.placeholder.com/300x300?text=Headphones',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      name: 'Smart Watch Series 5',
      sku: 'SW-005-SLV',
      price: 299.99,
      compareAtPrice: 349.99,
      quantity: 30,
      category: 'Electronics',
      brand: 'TechWear',
      status: 'active',
      image: 'https://via.placeholder.com/300x300?text=Smart+Watch',
      createdAt: '2024-01-14T09:15:00Z'
    },
    {
      id: '3',
      name: 'Cotton T-Shirt',
      sku: 'TS-100-BLU',
      price: 24.99,
      compareAtPrice: null,
      quantity: 5,
      category: 'Clothing',
      brand: 'FashionCo',
      status: 'active',
      image: 'https://via.placeholder.com/300x300?text=T-Shirt',
      createdAt: '2024-01-13T14:20:00Z'
    },
    {
      id: '4',
      name: 'Leather Wallet',
      sku: 'LW-200-BRN',
      price: 49.99,
      compareAtPrice: 69.99,
      quantity: 0,
      category: 'Accessories',
      brand: 'LeatherGoods',
      status: 'archived',
      image: 'https://via.placeholder.com/300x300?text=Wallet',
      createdAt: '2024-01-12T11:45:00Z'
    },
    {
      id: '5',
      name: 'Yoga Mat',
      sku: 'YM-001-PRP',
      price: 29.99,
      compareAtPrice: 39.99,
      quantity: 15,
      category: 'Sports',
      brand: 'FitLife',
      status: 'draft',
      image: 'https://via.placeholder.com/300x300?text=Yoga+Mat',
      createdAt: '2024-01-11T16:30:00Z'
    },
    {
      id: '6',
      name: 'Coffee Maker',
      sku: 'CM-300-BLK',
      price: 89.99,
      compareAtPrice: 119.99,
      quantity: 8,
      category: 'Home',
      brand: 'HomeAppliance',
      status: 'active',
      image: 'https://via.placeholder.com/300x300?text=Coffee+Maker',
      createdAt: '2024-01-10T13:10:00Z'
    },
    {
      id: '7',
      name: 'Running Shoes',
      sku: 'RS-400-BLU',
      price: 79.99,
      compareAtPrice: 99.99,
      quantity: 2,
      category: 'Sports',
      brand: 'Sporty',
      status: 'active',
      image: 'https://via.placeholder.com/300x300?text=Shoes',
      createdAt: '2024-01-09T10:00:00Z'
    },
    {
      id: '8',
      name: 'Desk Lamp',
      sku: 'DL-100-WHT',
      price: 34.99,
      compareAtPrice: null,
      quantity: 12,
      category: 'Home',
      brand: 'LightCo',
      status: 'active',
      image: 'https://via.placeholder.com/300x300?text=Lamp',
      createdAt: '2024-01-08T15:45:00Z'
    }
  ])

  // Get unique categories for filter
  const categories = ['all', ...new Set(products.map(p => p.category))]

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      // Search filter
      const matchesSearch = 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      
      // Category filter
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter
      
      // Status filter
      const matchesStatus = statusFilter === 'all' || product.status === statusFilter
      
      // Stock filter
      let matchesStock = true
      if (stockFilter === 'inStock') {
        matchesStock = product.quantity > 0
      } else if (stockFilter === 'lowStock') {
        matchesStock = product.quantity > 0 && product.quantity <= 5
      } else if (stockFilter === 'outOfStock') {
        matchesStock = product.quantity === 0
      }
      
      return matchesSearch && matchesCategory && matchesStatus && matchesStock
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case 'priceHigh':
          return b.price - a.price
        case 'priceLow':
          return a.price - b.price
        case 'nameAsc':
          return a.name.localeCompare(b.name)
        case 'nameDesc':
          return b.name.localeCompare(a.name)
        default:
          return 0
      }
    })

  // Calculate statistics
  const totalProducts = products.length
  const activeProducts = products.filter(p => p.status === 'active').length
  const draftProducts = products.filter(p => p.status === 'draft').length
  const archivedProducts = products.filter(p => p.status === 'archived').length
  const lowStockProducts = products.filter(p => p.quantity > 0 && p.quantity <= 5).length
  const outOfStockProducts = products.filter(p => p.quantity === 0).length

  const getStatusColor = (status: Product['status']) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      archived: 'bg-gray-100 text-gray-800'
    }
    return colors[status]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const clearFilters = () => {
    setSearchTerm('')
    setCategoryFilter('all')
    setStatusFilter('all')
    setStockFilter('all')
    setSortBy('newest')
  }

  const handleProductClick = (productId: string) => {
    router.push(`/dashboard/products/${productId}`)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link
          href="/dashboard/products/create"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          + Add New Product
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <div className="border rounded-lg p-4 bg-white">
          <p className="text-sm text-gray-600">Total</p>
          <p className="text-2xl font-bold">{totalProducts}</p>
        </div>
        <div className="border rounded-lg p-4 bg-green-50">
          <p className="text-sm text-green-600">Active</p>
          <p className="text-2xl font-bold text-green-700">{activeProducts}</p>
        </div>
        <div className="border rounded-lg p-4 bg-yellow-50">
          <p className="text-sm text-yellow-600">Draft</p>
          <p className="text-2xl font-bold text-yellow-700">{draftProducts}</p>
        </div>
        <div className="border rounded-lg p-4 bg-gray-50">
          <p className="text-sm text-gray-600">Archived</p>
          <p className="text-2xl font-bold text-gray-700">{archivedProducts}</p>
        </div>
        <div className="border rounded-lg p-4 bg-orange-50">
          <p className="text-sm text-orange-600">Low Stock</p>
          <p className="text-2xl font-bold text-orange-700">{lowStockProducts}</p>
        </div>
        <div className="border rounded-lg p-4 bg-red-50">
          <p className="text-sm text-red-600">Out of Stock</p>
          <p className="text-2xl font-bold text-red-700">{outOfStockProducts}</p>
        </div>
      </div>

      {/* Filters and View Toggle */}
      <div className="bg-white border rounded-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input
              type="text"
              placeholder="Search by name, SKU, brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border p-2 rounded"
            />
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full border p-2 rounded"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          {/* Stock Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="all">All Stock</option>
              <option value="inStock">In Stock</option>
              <option value="lowStock">Low Stock (≤5)</option>
              <option value="outOfStock">Out of Stock</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="nameAsc">Name: A to Z</option>
              <option value="nameDesc">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* Active Filters and Clear Button */}
        {(searchTerm || categoryFilter !== 'all' || statusFilter !== 'all' || stockFilter !== 'all') && (
          <div className="flex justify-between items-center mt-4 pt-4 border-t">
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Search: {searchTerm}
                </span>
              )}
              {categoryFilter !== 'all' && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Category: {categoryFilter}
                </span>
              )}
              {statusFilter !== 'all' && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Status: {statusFilter}
                </span>
              )}
              {stockFilter !== 'all' && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Stock: {stockFilter === 'inStock' ? 'In Stock' : stockFilter === 'lowStock' ? 'Low Stock' : 'Out of Stock'}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearFilters}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Clear Filters
              </button>
              <div className="border-l pl-2 flex gap-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
                  title="Grid view"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-2 rounded ${viewMode === 'table' ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
                  title="Table view"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M3 18h18M3 6h18" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Products Display */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-white border rounded-lg">
          <p className="text-gray-500 mb-4">No products found</p>
          <button
            onClick={clearFilters}
            className="text-blue-500 hover:text-blue-700"
          >
            Clear all filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => handleProductClick(product.id)}
              className="border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="aspect-square bg-gray-100 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.quantity === 0 && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    Out of Stock
                  </div>
                )}
                {product.quantity > 0 && product.quantity <= 5 && (
                  <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                    Low Stock
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold truncate">{product.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(product.status)}`}>
                    {product.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">SKU: {product.sku}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
                    {product.compareAtPrice && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {formatCurrency(product.compareAtPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">Qty: {product.quantity}</span>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {product.brand} • {product.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="border rounded-lg overflow-hidden bg-white">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Product</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">SKU</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Stock</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Created</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleProductClick(product.id)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded object-cover mr-3"
                      />
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{product.sku}</td>
                  <td className="px-6 py-4 text-sm">{product.category}</td>
                  <td className="px-6 py-4">
                    <div>
                      <span className="font-medium">{formatCurrency(product.price)}</span>
                      {product.compareAtPrice && (
                        <span className="text-xs text-gray-500 line-through block">
                          {formatCurrency(product.compareAtPrice)}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-medium ${
                      product.quantity === 0 ? 'text-red-600' :
                      product.quantity <= 5 ? 'text-orange-600' :
                      'text-green-600'
                    }`}>
                      {product.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(product.status)}`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{formatDate(product.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
                      <Link
                        href={`/dashboard/products/${product.id}/edit`}
                        className="text-blue-500 hover:text-blue-700 text-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this product?')) {
                            console.log('Delete product:', product.id)
                          }
                        }}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="mt-6 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Showing {filteredProducts.length} of {products.length} products
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
            Previous
          </button>
          <button className="px-3 py-1 border rounded bg-blue-500 text-white">1</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-50">2</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-50">3</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-50">Next</button>
        </div>
      </div>
    </div>
  )
}