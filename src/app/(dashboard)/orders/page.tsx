'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Order {
  id: string
  customerName: string
  customerEmail: string
  orderDate: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'paid' | 'unpaid' | 'refunded'
  total: number
  itemsCount: number
}

export default function OrdersPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [paymentFilter, setPaymentFilter] = useState<string>('all')
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month' | 'all'>('all')
  
  // Mock data - in real app, this would come from an API
  const [orders] = useState<Order[]>([
    {
      id: 'ORD-001',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      orderDate: '2024-01-15T10:30:00Z',
      status: 'delivered',
      paymentStatus: 'paid',
      total: 299.99,
      itemsCount: 3
    },
    {
      id: 'ORD-002',
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      orderDate: '2024-01-16T14:20:00Z',
      status: 'processing',
      paymentStatus: 'paid',
      total: 149.50,
      itemsCount: 2
    },
    {
      id: 'ORD-003',
      customerName: 'Bob Johnson',
      customerEmail: 'bob@example.com',
      orderDate: '2024-01-16T09:15:00Z',
      status: 'pending',
      paymentStatus: 'unpaid',
      total: 89.99,
      itemsCount: 1
    },
    {
      id: 'ORD-004',
      customerName: 'Alice Brown',
      customerEmail: 'alice@example.com',
      orderDate: '2024-01-15T16:45:00Z',
      status: 'shipped',
      paymentStatus: 'paid',
      total: 567.25,
      itemsCount: 4
    },
    {
      id: 'ORD-005',
      customerName: 'Charlie Wilson',
      customerEmail: 'charlie@example.com',
      orderDate: '2024-01-14T11:30:00Z',
      status: 'cancelled',
      paymentStatus: 'refunded',
      total: 234.99,
      itemsCount: 2
    },
    {
      id: 'ORD-006',
      customerName: 'Diana Miller',
      customerEmail: 'diana@example.com',
      orderDate: '2024-01-13T13:20:00Z',
      status: 'delivered',
      paymentStatus: 'paid',
      total: 789.99,
      itemsCount: 5
    }
  ])

  // Filter orders based on search and filters
  const filteredOrders = orders.filter(order => {
    // Search filter
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
    
    // Status filter
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    
    // Payment filter
    const matchesPayment = paymentFilter === 'all' || order.paymentStatus === paymentFilter
    
    // Date filter
    let matchesDate = true
    const orderDate = new Date(order.orderDate)
    const today = new Date()
    
    if (dateRange === 'today') {
      matchesDate = orderDate.toDateString() === today.toDateString()
    } else if (dateRange === 'week') {
      const weekAgo = new Date(today.setDate(today.getDate() - 7))
      matchesDate = orderDate >= weekAgo
    } else if (dateRange === 'month') {
      const monthAgo = new Date(today.setMonth(today.getMonth() - 1))
      matchesDate = orderDate >= monthAgo
    }
    
    return matchesSearch && matchesStatus && matchesPayment && matchesDate
  })

  // Calculate statistics
  const totalOrders = orders.length
  const pendingOrders = orders.filter(o => o.status === 'pending').length
  const processingOrders = orders.filter(o => o.status === 'processing').length
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length
  const totalRevenue = orders
    .filter(o => o.paymentStatus === 'paid')
    .reduce((sum, order) => sum + order.total, 0)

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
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

  const handleRowClick = (orderId: string) => {
    router.push(`/dashboard/orders/${orderId}`)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setStatusFilter('all')
    setPaymentFilter('all')
    setDateRange('all')
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Orders</h1>
        <Link
          href="/dashboard/orders/create"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Create New Order
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="border rounded-lg p-4 bg-white">
          <p className="text-sm text-gray-600">Total Orders</p>
          <p className="text-2xl font-bold">{totalOrders}</p>
        </div>
        <div className="border rounded-lg p-4 bg-yellow-50">
          <p className="text-sm text-yellow-600">Pending</p>
          <p className="text-2xl font-bold text-yellow-700">{pendingOrders}</p>
        </div>
        <div className="border rounded-lg p-4 bg-blue-50">
          <p className="text-sm text-blue-600">Processing</p>
          <p className="text-2xl font-bold text-blue-700">{processingOrders}</p>
        </div>
        <div className="border rounded-lg p-4 bg-green-50">
          <p className="text-sm text-green-600">Delivered</p>
          <p className="text-2xl font-bold text-green-700">{deliveredOrders}</p>
        </div>
        <div className="border rounded-lg p-4 bg-purple-50">
          <p className="text-sm text-purple-600">Revenue</p>
          <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalRevenue)}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border rounded-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input
              type="text"
              placeholder="Search by ID, customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border p-2 rounded"
            />
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Payment Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Status</label>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="all">All Payments</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value as any)}
              className="w-full border p-2 rounded"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
            </select>
          </div>
        </div>

        {/* Active Filters and Clear Button */}
        {(searchTerm || statusFilter !== 'all' || paymentFilter !== 'all' || dateRange !== 'all') && (
          <div className="flex justify-between items-center mt-4 pt-4 border-t">
            <div className="flex gap-2">
              {searchTerm && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Search: {searchTerm}
                </span>
              )}
              {statusFilter !== 'all' && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Status: {statusFilter}
                </span>
              )}
              {paymentFilter !== 'all' && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Payment: {paymentFilter}
                </span>
              )}
              {dateRange !== 'all' && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  Date: {dateRange}
                </span>
              )}
            </div>
            <button
              onClick={clearFilters}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Orders Table */}
      <div className="border rounded-lg overflow-hidden bg-white">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Order ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Customer</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Items</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Total</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Payment</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredOrders.map((order) => (
              <tr 
                key={order.id} 
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => handleRowClick(order.id)}
              >
                <td className="px-6 py-4 font-medium text-blue-600">{order.id}</td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-sm text-gray-600">{order.customerEmail}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{formatDate(order.orderDate)}</td>
                <td className="px-6 py-4 text-center">{order.itemsCount}</td>
                <td className="px-6 py-4 font-medium">{formatCurrency(order.total)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${getPaymentStatusColor(order.paymentStatus)}`}>
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
                    <Link
                      href={`/dashboard/orders/${order.id}`}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      View
                    </Link>
                    <Link
                      href={`/dashboard/orders/${order.id}/edit`}
                      className="text-green-500 hover:text-green-700"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this order?')) {
                          console.log('Delete order:', order.id)
                        }
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No orders found</p>
            <button
              onClick={clearFilters}
              className="text-blue-500 hover:text-blue-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Showing {filteredOrders.length} of {orders.length} orders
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