'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

interface OrderItem {
  id: number
  productName: string
  quantity: number
  price: number
  total: number
}

interface Order {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  orderDate: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'paid' | 'unpaid' | 'refunded'
  paymentMethod: string
  subtotal: number
  tax: number
  shipping: number
  total: number
  items: OrderItem[]
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
}

export default function OrderDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const orderId = params.orderId as string
  
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    // Simulate API call to fetch order details
    const fetchOrder = async () => {
      setLoading(true)
      try {
        // Mock data - in real app, this would be an API call
        setTimeout(() => {
          const mockOrder: Order = {
            id: orderId,
            customerName: 'John Doe',
            customerEmail: 'john@example.com',
            customerPhone: '+1 234-567-8901',
            orderDate: '2024-01-15T10:30:00Z',
            status: 'processing',
            paymentStatus: 'paid',
            paymentMethod: 'Credit Card',
            subtotal: 299.99,
            tax: 24.00,
            shipping: 10.00,
            total: 333.99,
            items: [
              {
                id: 1,
                productName: 'Product 1',
                quantity: 2,
                price: 49.99,
                total: 99.98
              },
              {
                id: 2,
                productName: 'Product 2',
                quantity: 1,
                price: 199.99,
                total: 199.99
              }
            ],
            shippingAddress: {
              street: '123 Main St',
              city: 'New York',
              state: 'NY',
              zipCode: '10001',
              country: 'USA'
            }
          }
          setOrder(mockOrder)
          setLoading(false)
        }, 1000)
      } catch (error) {
        console.error('Error fetching order:', error)
        setLoading(false)
      }
    }

    fetchOrder()
  }, [orderId])

  const handleStatusChange = async (newStatus: Order['status']) => {
    if (!order) return
    
    setUpdating(true)
    try {
      // Simulate API call to update order status
      await new Promise(resolve => setTimeout(resolve, 1000))
      setOrder({ ...order, status: newStatus })
      alert(`Order status updated to ${newStatus}`)
    } catch (error) {
      console.error('Error updating order:', error)
      alert('Failed to update order status')
    } finally {
      setUpdating(false)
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
          <p className="mt-2 text-gray-600">Loading order details...</p>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Not Found</h2>
          <p className="text-gray-600 mb-6">The order you're looking for doesn't exist or has been removed.</p>
          <Link
            href="/dashboard/orders"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <Link
            href="/dashboard/orders"
            className="text-blue-500 hover:text-blue-700 mb-2 inline-block"
          >
            ← Back to Orders
          </Link>
          <h1 className="text-2xl font-bold">Order #{order.id}</h1>
          <p className="text-gray-600">Placed on {formatDate(order.orderDate)}</p>
        </div>
        <div className="space-x-2">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 border rounded hover:bg-gray-50 transition-colors"
          >
            Print Invoice
          </button>
          <Link
            href={`/dashboard/orders/${order.id}/edit`}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Edit Order
          </Link>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Order Status</h3>
          <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(e.target.value as Order['status'])}
              disabled={updating}
              className="border rounded p-1 text-sm"
            >
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            {updating && <span className="text-sm text-gray-500">Updating...</span>}
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Payment Status</h3>
          <span className={`px-3 py-1 rounded-full text-sm ${getPaymentStatusColor(order.paymentStatus)}`}>
            {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
          </span>
          <p className="text-sm text-gray-600 mt-1">Method: {order.paymentMethod}</p>
        </div>

        <div className="border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Customer</h3>
          <p className="font-medium">{order.customerName}</p>
          <p className="text-sm text-gray-600">{order.customerEmail}</p>
          <p className="text-sm text-gray-600">{order.customerPhone}</p>
        </div>
      </div>

      {/* Order Items and Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Items */}
        <div className="lg:col-span-2 border rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-6 py-3 border-b">
            <h2 className="font-semibold">Order Items</h2>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Product</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Quantity</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td className="px-6 py-4">{item.productName}</td>
                  <td className="px-6 py-4">{item.quantity}</td>
                  <td className="px-6 py-4">{formatCurrency(item.price)}</td>
                  <td className="px-6 py-4">{formatCurrency(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Order Summary and Shipping */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="border rounded-lg p-6">
            <h2 className="font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax:</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping:</span>
                <span>{formatCurrency(order.shipping)}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="border rounded-lg p-6">
            <h2 className="font-semibold mb-4">Shipping Address</h2>
            <address className="not-italic text-gray-600">
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
              </p>
              <p>{order.shippingAddress.country}</p>
            </address>
          </div>

          {/* Actions */}
          <div className="border rounded-lg p-6">
            <h2 className="font-semibold mb-4">Actions</h2>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 text-left text-blue-500 hover:bg-blue-50 rounded">
                Send Order Confirmation
              </button>
              <button className="w-full px-4 py-2 text-left text-blue-500 hover:bg-blue-50 rounded">
                Update Tracking Information
              </button>
              <button className="w-full px-4 py-2 text-left text-red-500 hover:bg-red-50 rounded">
                Cancel Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}