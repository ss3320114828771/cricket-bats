'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface StoreSettings {
  store: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
    country: string
    currency: string
    timezone: string
    language: string
    logo: string | null
    favicon: string | null
  }
  notifications: {
    orderConfirmation: boolean
    orderShipped: boolean
    orderDelivered: boolean
    lowStockAlert: boolean
    newCustomer: boolean
    dailySummary: boolean
    weeklyReport: boolean
  }
  shipping: {
    freeShippingThreshold: number | null
    defaultShippingRate: number
    shippingZones: {
      name: string
      rate: number
    }[]
  }
  tax: {
    taxRate: number
    taxIncluded: boolean
    taxShipping: boolean
  }
  payments: {
    stripeEnabled: boolean
    paypalEnabled: boolean
    cashOnDelivery: boolean
    bankTransfer: boolean
  }
  seo: {
    metaTitle: string
    metaDescription: string
    googleAnalyticsId: string
    facebookPixelId: string
  }
  security: {
    twoFactorAuth: boolean
    sessionTimeout: number
    passwordExpiry: number
  }
}

export default function SettingsPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('store')
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  
  const [settings, setSettings] = useState<StoreSettings>({
    store: {
      name: 'My Store',
      email: 'admin@mystore.com',
      phone: '+1 234-567-8900',
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      currency: 'USD',
      timezone: 'America/New_York',
      language: 'en',
      logo: null,
      favicon: null
    },
    notifications: {
      orderConfirmation: true,
      orderShipped: true,
      orderDelivered: true,
      lowStockAlert: true,
      newCustomer: false,
      dailySummary: false,
      weeklyReport: true
    },
    shipping: {
      freeShippingThreshold: 100,
      defaultShippingRate: 5.99,
      shippingZones: [
        { name: 'Domestic', rate: 5.99 },
        { name: 'International', rate: 15.99 }
      ]
    },
    tax: {
      taxRate: 8.875,
      taxIncluded: false,
      taxShipping: true
    },
    payments: {
      stripeEnabled: true,
      paypalEnabled: true,
      cashOnDelivery: true,
      bankTransfer: false
    },
    seo: {
      metaTitle: 'My Store - Best Online Shopping',
      metaDescription: 'Shop the best products at amazing prices',
      googleAnalyticsId: 'UA-12345678-1',
      facebookPixelId: '123456789012345'
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: 30,
      passwordExpiry: 90
    }
  })

  const [newShippingZone, setNewShippingZone] = useState({ name: '', rate: 0 })

  useEffect(() => {
    // Simulate API call to fetch settings
    const fetchSettings = async () => {
      setLoading(true)
      try {
        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        setLoading(false)
      } catch (error) {
        console.error('Error fetching settings:', error)
        setLoading(false)
      }
    }

    fetchSettings()
  }, [])

  const handleStoreChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setSettings(prev => ({
      ...prev,
      store: {
        ...prev.store,
        [name]: value
      }
    }))
  }

  const handleNotificationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [name]: checked
      }
    }))
  }

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    setSettings(prev => ({
      ...prev,
      shipping: {
        ...prev.shipping,
        [name]: type === 'number' ? parseFloat(value) || 0 : value
      }
    }))
  }

  const handleTaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setSettings(prev => ({
      ...prev,
      tax: {
        ...prev.tax,
        [name]: type === 'checkbox' ? checked : parseFloat(value) || 0
      }
    }))
  }

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setSettings(prev => ({
      ...prev,
      payments: {
        ...prev.payments,
        [name]: checked
      }
    }))
  }

  const handleSeoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setSettings(prev => ({
      ...prev,
      seo: {
        ...prev.seo,
        [name]: value
      }
    }))
  }

  const handleSecurityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setSettings(prev => ({
      ...prev,
      security: {
        ...prev.security,
        [name]: type === 'checkbox' ? checked : parseInt(value) || 0
      }
    }))
  }

  const addShippingZone = () => {
    if (newShippingZone.name && newShippingZone.rate > 0) {
      setSettings(prev => ({
        ...prev,
        shipping: {
          ...prev.shipping,
          shippingZones: [...prev.shipping.shippingZones, newShippingZone]
        }
      }))
      setNewShippingZone({ name: '', rate: 0 })
    }
  }

  const removeShippingZone = (index: number) => {
    setSettings(prev => ({
      ...prev,
      shipping: {
        ...prev.shipping,
        shippingZones: prev.shipping.shippingZones.filter((_, i) => i !== index)
      }
    }))
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // In real app, upload to server and get URL
      const reader = new FileReader()
      reader.onloadend = () => {
        setSettings(prev => ({
          ...prev,
          store: {
            ...prev.store,
            logo: reader.result as string
          }
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    setSuccessMessage('')
    setErrorMessage('')
    
    try {
      // Simulate API call to save settings
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccessMessage('Settings saved successfully!')
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (error) {
      setErrorMessage('Failed to save settings. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      // Reload the page or reset to defaults
      window.location.reload()
    }
  }

  const tabs = [
    { id: 'store', name: 'Store', icon: '🏪' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
    { id: 'shipping', name: 'Shipping', icon: '🚚' },
    { id: 'tax', name: 'Tax', icon: '💰' },
    { id: 'payments', name: 'Payments', icon: '💳' },
    { id: 'seo', name: 'SEO', icon: '🔍' },
    { id: 'security', name: 'Security', icon: '🔒' }
  ]

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-[400px]">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading settings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <div className="space-x-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 border rounded hover:bg-gray-50 transition-colors"
          >
            Reset to Default
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Success/Error Messages */}
      {successMessage && (
        <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg">
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
          {errorMessage}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-white border rounded-lg p-6">
        {/* Store Settings */}
        {activeTab === 'store' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Store Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Store Name</label>
                <input
                  type="text"
                  name="name"
                  value={settings.store.name}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                />
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Store Email</label>
                <input
                  type="email"
                  name="email"
                  value={settings.store.email}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                />
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={settings.store.phone}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                />
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Currency</label>
                <select
                  name="currency"
                  value={settings.store.currency}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Timezone</label>
                <select
                  name="timezone"
                  value={settings.store.timezone}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                >
                  <option value="America/New_York">Eastern Time</option>
                  <option value="America/Chicago">Central Time</option>
                  <option value="America/Denver">Mountain Time</option>
                  <option value="America/Los_Angeles">Pacific Time</option>
                </select>
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Language</label>
                <select
                  name="language"
                  value={settings.store.language}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block mb-1 font-medium">Address</label>
              <textarea
                name="address"
                value={settings.store.address}
                onChange={handleStoreChange}
                rows={2}
                className="w-full border p-2 rounded"
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block mb-1 font-medium">City</label>
                <input
                  type="text"
                  name="city"
                  value={settings.store.city}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                />
              </div>
              
              <div>
                <label className="block mb-1 font-medium">State</label>
                <input
                  type="text"
                  name="state"
                  value={settings.store.state}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                />
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Zip Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={settings.store.zipCode}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                />
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Country</label>
                <input
                  type="text"
                  name="country"
                  value={settings.store.country}
                  onChange={handleStoreChange}
                  className="w-full border p-2 rounded"
                />
              </div>
            </div>
            
            <div>
              <label className="block mb-1 font-medium">Store Logo</label>
              <div className="flex items-center space-x-4">
                {settings.store.logo && (
                  <img
                    src={settings.store.logo}
                    alt="Store Logo"
                    className="w-20 h-20 object-contain border rounded"
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="border p-2 rounded"
                />
              </div>
            </div>
          </div>
        )}

        {/* Notifications Settings */}
        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold mb-4">Email Notifications</h2>
            
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="orderConfirmation"
                  checked={settings.notifications.orderConfirmation}
                  onChange={handleNotificationChange}
                  className="mr-3"
                />
                <span className="font-medium">Order Confirmation</span>
                <span className="ml-2 text-sm text-gray-500">Send email when order is placed</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="orderShipped"
                  checked={settings.notifications.orderShipped}
                  onChange={handleNotificationChange}
                  className="mr-3"
                />
                <span className="font-medium">Order Shipped</span>
                <span className="ml-2 text-sm text-gray-500">Send email when order is shipped</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="orderDelivered"
                  checked={settings.notifications.orderDelivered}
                  onChange={handleNotificationChange}
                  className="mr-3"
                />
                <span className="font-medium">Order Delivered</span>
                <span className="ml-2 text-sm text-gray-500">Send email when order is delivered</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="lowStockAlert"
                  checked={settings.notifications.lowStockAlert}
                  onChange={handleNotificationChange}
                  className="mr-3"
                />
                <span className="font-medium">Low Stock Alert</span>
                <span className="ml-2 text-sm text-gray-500">Notify when products are low in stock</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="newCustomer"
                  checked={settings.notifications.newCustomer}
                  onChange={handleNotificationChange}
                  className="mr-3"
                />
                <span className="font-medium">New Customer</span>
                <span className="ml-2 text-sm text-gray-500">Notify when new customer registers</span>
              </label>
            </div>
            
            <div className="pt-4 border-t">
              <h3 className="font-medium mb-3">Reports</h3>
              
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="dailySummary"
                    checked={settings.notifications.dailySummary}
                    onChange={handleNotificationChange}
                    className="mr-3"
                  />
                  <span className="font-medium">Daily Summary</span>
                  <span className="ml-2 text-sm text-gray-500">Receive daily sales summary</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="weeklyReport"
                    checked={settings.notifications.weeklyReport}
                    onChange={handleNotificationChange}
                    className="mr-3"
                  />
                  <span className="font-medium">Weekly Report</span>
                  <span className="ml-2 text-sm text-gray-500">Receive detailed weekly report</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Shipping Settings */}
        {activeTab === 'shipping' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Shipping Configuration</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Free Shipping Threshold ($)</label>
                <input
                  type="number"
                  name="freeShippingThreshold"
                  value={settings.shipping.freeShippingThreshold || ''}
                  onChange={handleShippingChange}
                  min="0"
                  step="0.01"
                  className="w-full border p-2 rounded"
                  placeholder="Leave empty to disable"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Orders above this amount get free shipping
                </p>
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Default Shipping Rate ($)</label>
                <input
                  type="number"
                  name="defaultShippingRate"
                  value={settings.shipping.defaultShippingRate}
                  onChange={handleShippingChange}
                  min="0"
                  step="0.01"
                  className="w-full border p-2 rounded"
                />
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-3">Shipping Zones</h3>
              
              <div className="space-y-3 mb-4">
                {settings.shipping.shippingZones.map((zone, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={zone.name}
                      readOnly
                      className="flex-1 border p-2 rounded bg-gray-50"
                    />
                    <input
                      type="number"
                      value={zone.rate}
                      readOnly
                      className="w-24 border p-2 rounded bg-gray-50"
                    />
                    <button
                      onClick={() => removeShippingZone(index)}
                      className="px-3 py-2 text-red-500 hover:bg-red-50 rounded"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Zone name"
                  value={newShippingZone.name}
                  onChange={(e) => setNewShippingZone({ ...newShippingZone, name: e.target.value })}
                  className="flex-1 border p-2 rounded"
                />
                <input
                  type="number"
                  placeholder="Rate"
                  value={newShippingZone.rate || ''}
                  onChange={(e) => setNewShippingZone({ ...newShippingZone, rate: parseFloat(e.target.value) || 0 })}
                  className="w-24 border p-2 rounded"
                />
                <button
                  onClick={addShippingZone}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tax Settings */}
        {activeTab === 'tax' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Tax Configuration</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Tax Rate (%)</label>
                <input
                  type="number"
                  name="taxRate"
                  value={settings.tax.taxRate}
                  onChange={handleTaxChange}
                  min="0"
                  max="100"
                  step="0.001"
                  className="w-full border p-2 rounded"
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="taxIncluded"
                  checked={settings.tax.taxIncluded}
                  onChange={handleTaxChange}
                  className="mr-3"
                />
                <span className="font-medium">Tax included in prices</span>
                <span className="ml-2 text-sm text-gray-500">
                  Prices displayed include tax
                </span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="taxShipping"
                  checked={settings.tax.taxShipping}
                  onChange={handleTaxChange}
                  className="mr-3"
                />
                <span className="font-medium">Apply tax to shipping</span>
                <span className="ml-2 text-sm text-gray-500">
                  Charge tax on shipping costs
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Payment Settings */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Payment Methods</h2>
            
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="stripeEnabled"
                    checked={settings.payments.stripeEnabled}
                    onChange={handlePaymentChange}
                    className="mr-3"
                  />
                  <div>
                    <span className="font-medium">Stripe</span>
                    <p className="text-sm text-gray-500">
                      Accept credit cards, Apple Pay, Google Pay
                    </p>
                  </div>
                </label>
              </div>
              
              <div className="border rounded-lg p-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="paypalEnabled"
                    checked={settings.payments.paypalEnabled}
                    onChange={handlePaymentChange}
                    className="mr-3"
                  />
                  <div>
                    <span className="font-medium">PayPal</span>
                    <p className="text-sm text-gray-500">
                      Accept payments via PayPal
                    </p>
                  </div>
                </label>
              </div>
              
              <div className="border rounded-lg p-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="cashOnDelivery"
                    checked={settings.payments.cashOnDelivery}
                    onChange={handlePaymentChange}
                    className="mr-3"
                  />
                  <div>
                    <span className="font-medium">Cash on Delivery</span>
                    <p className="text-sm text-gray-500">
                      Customers pay with cash upon delivery
                    </p>
                  </div>
                </label>
              </div>
              
              <div className="border rounded-lg p-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="bankTransfer"
                    checked={settings.payments.bankTransfer}
                    onChange={handlePaymentChange}
                    className="mr-3"
                  />
                  <div>
                    <span className="font-medium">Bank Transfer</span>
                    <p className="text-sm text-gray-500">
                      Direct bank transfer / wire transfer
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* SEO Settings */}
        {activeTab === 'seo' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">SEO Configuration</h2>
            
            <div>
              <label className="block mb-1 font-medium">Meta Title</label>
              <input
                type="text"
                name="metaTitle"
                value={settings.seo.metaTitle}
                onChange={handleSeoChange}
                className="w-full border p-2 rounded"
              />
              <p className="text-sm text-gray-500 mt-1">
                Recommended length: 50-60 characters
              </p>
            </div>
            
            <div>
              <label className="block mb-1 font-medium">Meta Description</label>
              <textarea
                name="metaDescription"
                value={settings.seo.metaDescription}
                onChange={handleSeoChange}
                rows={3}
                className="w-full border p-2 rounded"
              />
              <p className="text-sm text-gray-500 mt-1">
                Recommended length: 150-160 characters
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Google Analytics ID</label>
                <input
                  type="text"
                  name="googleAnalyticsId"
                  value={settings.seo.googleAnalyticsId}
                  onChange={handleSeoChange}
                  className="w-full border p-2 rounded"
                  placeholder="UA-XXXXX-Y"
                />
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Facebook Pixel ID</label>
                <input
                  type="text"
                  name="facebookPixelId"
                  value={settings.seo.facebookPixelId}
                  onChange={handleSeoChange}
                  className="w-full border p-2 rounded"
                  placeholder="123456789012345"
                />
              </div>
            </div>
          </div>
        )}

        {/* Security Settings */}
        {activeTab === 'security' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">Security Configuration</h2>
            
            <div className="space-y-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="twoFactorAuth"
                  checked={settings.security.twoFactorAuth}
                  onChange={handleSecurityChange}
                  className="mr-3"
                />
                <span className="font-medium">Two-Factor Authentication</span>
                <span className="ml-2 text-sm text-gray-500">
                  Require 2FA for admin accounts
                </span>
              </label>
              
              <div>
                <label className="block mb-1 font-medium">Session Timeout (minutes)</label>
                <input
                  type="number"
                  name="sessionTimeout"
                  value={settings.security.sessionTimeout}
                  onChange={handleSecurityChange}
                  min="5"
                  max="480"
                  className="w-full border p-2 rounded"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Automatically log out after inactivity
                </p>
              </div>
              
              <div>
                <label className="block mb-1 font-medium">Password Expiry (days)</label>
                <input
                  type="number"
                  name="passwordExpiry"
                  value={settings.security.passwordExpiry}
                  onChange={handleSecurityChange}
                  min="0"
                  max="365"
                  className="w-full border p-2 rounded"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Force password change after X days (0 = never)
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}