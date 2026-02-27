'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  customerAvatar?: string
  amount: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'paid' | 'unpaid' | 'refunded'
  items: number
  date: string
}

interface RecentOrdersProps {
  title?: string
  limit?: number
  showViewAll?: boolean
  viewAllLink?: string
  className?: string
  onOrderClick?: (orderId: string) => void
}

export default function RecentOrders({
  title = 'Recent Orders',
  limit = 5,
  showViewAll = true,
  viewAllLink = '/dashboard/orders',
  className = '',
  onOrderClick
}: RecentOrdersProps) {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'processing' | 'delivered'>('all')

  useEffect(() => {
    fetchOrders()
  }, [filter])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      const mockOrders: Order[] = [
        {
          id: '1',
          orderNumber: 'ORD-2024-001',
          customerName: 'John Doe',
          customerEmail: 'john@example.com',
          amount: 299.99,
          status: 'delivered',
          paymentStatus: 'paid',
          items: 3,
          date: '2024-01-15T10:30:00Z'
        },
        {
          id: '2',
          orderNumber: 'ORD-2024-002',
          customerName: 'Jane Smith',
          customerEmail: 'jane@example.com',
          amount: 149.50,
          status: 'processing',
          paymentStatus: 'paid',
          items: 2,
          date: '2024-01-15T09:15:00Z'
        },
        {
          id: '3',
          orderNumber: 'ORD-2024-003',
          customerName: 'Bob Johnson',
          customerEmail: 'bob@example.com',
          amount: 89.99,
          status: 'pending',
          paymentStatus: 'unpaid',
          items: 1,
          date: '2024-01-14T16:45:00Z'
        },
        {
          id: '4',
          orderNumber: 'ORD-2024-004',
          customerName: 'Alice Brown',
          customerEmail: 'alice@example.com',
          amount: 567.25,
          status: 'shipped',
          paymentStatus: 'paid',
          items: 4,
          date: '2024-01-14T14:20:00Z'
        },
        {
          id: '5',
          orderNumber: 'ORD-2024-005',
          customerName: 'Charlie Wilson',
          customerEmail: 'charlie@example.com',
          amount: 234.99,
          status: 'delivered',
          paymentStatus: 'paid',
          items: 2,
          date: '2024-01-13T11:30:00Z'
        },
        {
          id: '6',
          orderNumber: 'ORD-2024-006',
          customerName: 'Diana Miller',
          customerEmail: 'diana@example.com',
          amount: 789.99,
          status: 'cancelled',
          paymentStatus: 'refunded',
          items: 5,
          date: '2024-01-13T09:20:00Z'
        }
      ]

      // Apply filter
      let filtered = mockOrders
      if (filter !== 'all') {
        filtered = mockOrders.filter(order => order.status === filter)
      }

      // Sort by date (newest first) and limit
      const sorted = [...filtered]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, limit)
      
      setOrders(sorted)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: Order['status']) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    return colors[status]
  }

  const getPaymentStatusColor = (status: Order['paymentStatus']) => {
    const colors = {
      paid: 'bg-green-100 text-green-800',
      unpaid: 'bg-red-100 text-red-800',
      refunded: 'bg-gray-100 text-gray-800'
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
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) {
      return 'Today'
    } else if (diffDays === 1) {
      return 'Yesterday'
    } else if (diffDays < 7) {
      return `${diffDays} days ago`
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const handleOrderClick = (orderId: string) => {
    if (onOrderClick) {
      onOrderClick(orderId)
    } else {
      router.push(`/dashboard/orders/${orderId}`)
    }
  }

  const getStatusCounts = () => {
    // In a real app, this would come from the API
    return {
      all: 24,
      pending: 3,
      processing: 5,
      delivered: 12
    }
  }

  const statusCounts = getStatusCounts()

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border ${className}`}>
        <div className="p-6 border-b">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
        </div>
        <div className="divide-y">
          {[...Array(limit)].map((_, i) => (
            <div key={i} className="p-4 animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                </div>
                <div className="w-20 h-6 bg-gray-200 rounded"></div>
              </div>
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
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          
          {/* Status Filter */}
          <div className="flex space-x-2">
            {(['all', 'pending', 'processing', 'delivered'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 text-sm rounded-full transition-colors relative ${
                  filter === status
                    ? 'bg-blue-100 text-blue-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                {statusCounts[status] > 0 && (
                  <span className={`ml-1 text-xs ${
                    filter === status ? 'text-blue-600' : 'text-gray-400'
                  }`}>
                    ({statusCounts[status]})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="divide-y">
        {orders.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <p>No orders found</p>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              onClick={() => handleOrderClick(order.id)}
              className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                {/* Customer Avatar */}
                <div className="flex-shrink-0">
                  {order.customerAvatar ? (
                    <img
                      src={order.customerAvatar}
                      alt={order.customerName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">
                      {getInitials(order.customerName)}
                    </div>
                  )}
                </div>

                {/* Order Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/dashboard/orders/${order.id}`}
                      className="text-sm font-medium hover:text-blue-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {order.orderNumber}
                    </Link>
                    <span className="text-sm font-semibold text-gray-900">
                      {formatCurrency(order.amount)}
                    </span>
                  </div>
                  
                  <div className="flex items-center mt-1">
                    <p className="text-sm text-gray-600 truncate">
                      {order.customerName}
                    </p>
                    <span className="mx-2 text-gray-300">•</span>
                    <p className="text-xs text-gray-500">
                      {order.items} {order.items === 1 ? 'item' : 'items'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                      {/* Order Status */}
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                      
                      {/* Payment Status */}
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                        {order.paymentStatus}
                      </span>
                    </div>

                    {/* Date */}
                    <span className="text-xs text-gray-400">
                      {formatDate(order.date)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View All Link */}
      {showViewAll && orders.length > 0 && (
        <div className="p-4 border-t">
          <Link
            href={viewAllLink}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center justify-center"
          >
            View All Orders
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  )
}