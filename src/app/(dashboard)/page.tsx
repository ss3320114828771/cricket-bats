'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface DashboardStats {
  revenue: {
    today: number
    week: number
    month: number
    year: number
    comparison: {
      today: number
      week: number
      month: number
    }
  }
  orders: {
    total: number
    pending: number
    processing: number
    shipped: number
    delivered: number
    cancelled: number
  }
  customers: {
    total: number
    new: number
    active: number
  }
  products: {
    total: number
    lowStock: number
    outOfStock: number
  }
}

interface RecentOrder {
  id: string
  customer: string
  amount: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  date: string
}

interface TopProduct {
  id: string
  name: string
  sales: number
  revenue: number
  image: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([])
  const [topProducts, setTopProducts] = useState<TopProduct[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month')

  useEffect(() => {
    // Simulate API calls to fetch dashboard data
    const fetchDashboardData = async () => {
      setLoading(true)
      try {
        // Mock API calls
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock stats data
        setStats({
          revenue: {
            today: 12580.50,
            week: 85420.75,
            month: 345890.25,
            year: 2456780.50,
            comparison: {
              today: 12.5,
              week: 8.3,
              month: 15.2
            }
          },
          orders: {
            total: 1247,
            pending: 23,
            processing: 45,
            shipped: 78,
            delivered: 1089,
            cancelled: 12
          },
          customers: {
            total: 3456,
            new: 89,
            active: 2341
          },
          products: {
            total: 567,
            lowStock: 12,
            outOfStock: 5
          }
        })

        // Mock recent orders
        setRecentOrders([
          {
            id: 'ORD-001',
            customer: 'John Doe',
            amount: 299.99,
            status: 'delivered',
            date: '2024-01-15T10:30:00Z'
          },
          {
            id: 'ORD-002',
            customer: 'Jane Smith',
            amount: 149.50,
            status: 'processing',
            date: '2024-01-15T09:15:00Z'
          },
          {
            id: 'ORD-003',
            customer: 'Bob Johnson',
            amount: 89.99,
            status: 'pending',
            date: '2024-01-14T16:45:00Z'
          },
          {
            id: 'ORD-004',
            customer: 'Alice Brown',
            amount: 567.25,
            status: 'shipped',
            date: '2024-01-14T14:20:00Z'
          },
          {
            id: 'ORD-005',
            customer: 'Charlie Wilson',
            amount: 234.99,
            status: 'delivered',
            date: '2024-01-13T11:30:00Z'
          }
        ])

        // Mock top products
        setTopProducts([
          {
            id: '1',
            name: 'Wireless Headphones',
            sales: 245,
            revenue: 48999.55,
            image: 'https://via.placeholder.com/50x50?text=Headphones'
          },
          {
            id: '2',
            name: 'Smart Watch',
            sales: 178,
            revenue: 53299.22,
            image: 'https://via.placeholder.com/50x50?text=Watch'
          },
          {
            id: '3',
            name: 'Cotton T-Shirt',
            sales: 156,
            revenue: 3899.44,
            image: 'https://via.placeholder.com/50x50?text=T-Shirt'
          },
          {
            id: '4',
            name: 'Running Shoes',
            sales: 98,
            revenue: 7839.02,
            image: 'https://via.placeholder.com/50x50?text=Shoes'
          },
          {
            id: '5',
            name: 'Coffee Maker',
            sales: 67,
            revenue: 6029.33,
            image: 'https://via.placeholder.com/50x50?text=Coffee+Maker'
          }
        ])

        setLoading(false)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatCompactCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`
    }
    if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`
    }
    return formatCurrency(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status: RecentOrder['status']) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    return colors[status]
  }

  const getComparisonColor = (value: number) => {
    return value >= 0 ? 'text-green-600' : 'text-red-600'
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Overview</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your store today.</p>
        </div>
        <div className="flex space-x-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="week">Last 7 days</option>
            <option value="month">Last 30 days</option>
            <option value="year">Last 12 months</option>
          </select>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors">
            Download Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Revenue Card */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <h3 className="text-2xl font-bold mt-1">
                {formatCompactCurrency(stats?.revenue[selectedPeriod] || 0)}
              </h3>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className={`text-sm font-medium $`}>
              {  0 ? '+' : ''
              }%
            </span>
            <span className="text-sm text-gray-600 ml-2">vs last period</span>
          </div>
        </div>

        {/* Orders Card */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <h3 className="text-2xl font-bold mt-1">{stats?.orders.total}</h3>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div>
              <p className="text-xs text-gray-600">Pending</p>
              <p className="text-sm font-semibold text-yellow-600">{stats?.orders.pending}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Processing</p>
              <p className="text-sm font-semibold text-blue-600">{stats?.orders.processing}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Shipped</p>
              <p className="text-sm font-semibold text-purple-600">{stats?.orders.shipped}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Delivered</p>
              <p className="text-sm font-semibold text-green-600">{stats?.orders.delivered}</p>
            </div>
          </div>
        </div>

        {/* Customers Card */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Total Customers</p>
              <h3 className="text-2xl font-bold mt-1">{stats?.customers.total}</h3>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex justify-between">
            <div>
              <p className="text-xs text-gray-600">New this month</p>
              <p className="text-sm font-semibold">+{stats?.customers.new}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Active</p>
              <p className="text-sm font-semibold">{stats?.customers.active}</p>
            </div>
          </div>
        </div>

        {/* Products Card */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Total Products</p>
              <h3 className="text-2xl font-bold mt-1">{stats?.products.total}</h3>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex justify-between">
            <div>
              <p className="text-xs text-gray-600">Low Stock</p>
              <p className="text-sm font-semibold text-orange-600">{stats?.products.lowStock}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Out of Stock</p>
              <p className="text-sm font-semibold text-red-600">{stats?.products.outOfStock}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart Placeholder */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Revenue Overview</h2>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded">Daily</button>
              <button className="px-3 py-1 text-sm hover:bg-gray-50 rounded">Weekly</button>
              <button className="px-3 py-1 text-sm hover:bg-gray-50 rounded">Monthly</button>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Revenue chart will be displayed here</p>
          </div>
        </div>

        {/* Orders Chart Placeholder */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Orders Overview</h2>
            <select className="border rounded px-2 py-1 text-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Orders chart will be displayed here</p>
          </div>
        </div>
      </div>

      {/* Recent Orders and Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-lg border">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Recent Orders</h2>
              <Link href="/dashboard/orders" className="text-sm text-blue-600 hover:text-blue-800">
                View All →
              </Link>
            </div>
          </div>
          <div className="divide-y">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => router.push(`/dashboard/orders/${order.id}`)}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{order.customer}</p>
                    <p className="text-sm text-gray-600">{order.id}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-gray-600">{formatDate(order.date)}</span>
                  <span className="font-semibold">{formatCurrency(order.amount)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-lg border">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Top Products</h2>
              <Link href="/dashboard/products" className="text-sm text-blue-600 hover:text-blue-800">
                View All →
              </Link>
            </div>
          </div>
          <div className="divide-y">
            {topProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => router.push(`/dashboard/products/${product.id}`)}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{product.name}</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-gray-600">{product.sales} units sold</span>
                      <span className="text-sm font-semibold">{formatCompactCurrency(product.revenue)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            href="/dashboard/products/create"
            className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-3 bg-blue-100 rounded-full mb-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <span className="text-sm font-medium">Add Product</span>
          </Link>

          <Link
            href="/dashboard/orders/create"
            className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-3 bg-green-100 rounded-full mb-2">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <span className="text-sm font-medium">Create Order</span>
          </Link>

          <Link
            href="/dashboard/customers"
            className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-3 bg-purple-100 rounded-full mb-2">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <span className="text-sm font-medium">Add Customer</span>
          </Link>

          <Link
            href="/dashboard/settings"
            className="flex flex-col items-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="p-3 bg-gray-100 rounded-full mb-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-sm font-medium">Settings</span>
          </Link>
        </div>
      </div>
    </div>
  )
}