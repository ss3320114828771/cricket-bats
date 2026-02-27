'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image: string
  variant?: {
    size?: string
    color?: string
  }
}

interface Cart {
  items: CartItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  itemCount: number
}

interface CheckoutForm {
  email: string
  firstName: string
  lastName: string
  address: string
  apartment: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
  shippingMethod: 'standard' | 'express' | 'nextDay'
  paymentMethod: 'creditCard' | 'paypal' | 'cashOnDelivery'
  saveInfo: boolean
  notes: string
}

interface FormErrors {
  email?: string
  firstName?: string
  lastName?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
  phone?: string
  paymentMethod?: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [cart, setCart] = useState<Cart | null>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [formData, setFormData] = useState<CheckoutForm>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    phone: '',
    shippingMethod: 'standard',
    paymentMethod: 'creditCard',
    saveInfo: false,
    notes: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})

  // Mock cart data - in real app, fetch from API/cart
  useEffect(() => {
    const fetchCart = async () => {
      setLoading(true)
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800))
        
        const mockCart: Cart = {
          items: [
            {
              id: 'item_1',
              productId: 'prod_1',
              name: 'Wireless Headphones',
              price: 199.99,
              quantity: 1,
              image: 'https://via.placeholder.com/100x100?text=Headphones',
              variant: { color: 'Black' }
            },
            {
              id: 'item_2',
              productId: 'prod_3',
              name: 'Cotton T-Shirt',
              price: 24.99,
              quantity: 2,
              image: 'https://via.placeholder.com/100x100?text=T-Shirt',
              variant: { color: 'Blue', size: 'Medium' }
            }
          ],
          subtotal: 249.97,
          tax: 24.99,
          shipping: 10.00,
          total: 284.96,
          itemCount: 3
        }
        
        setCart(mockCart)
      } catch (error) {
        console.error('Error fetching cart:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCart()
  }, [])

  const validateStep1 = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    
    if (!formData.firstName) newErrors.firstName = 'First name is required'
    if (!formData.lastName) newErrors.lastName = 'Last name is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!formData.address) newErrors.address = 'Address is required'
    if (!formData.city) newErrors.city = 'City is required'
    if (!formData.state) newErrors.state = 'State is required'
    if (!formData.zipCode) newErrors.zipCode = 'Zip code is required'
    if (!formData.country) newErrors.country = 'Country is required'
    if (!formData.phone) newErrors.phone = 'Phone number is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep3 = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!formData.paymentMethod) newErrors.paymentMethod = 'Please select a payment method'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    let isValid = false
    
    if (step === 1) isValid = validateStep1()
    else if (step === 2) isValid = validateStep2()
    else if (step === 3) isValid = validateStep3()
    
    if (isValid) {
      if (step < 3) {
        setStep((step + 1) as 1 | 2 | 3)
        setErrors({})
      }
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as 1 | 2 | 3)
      setErrors({})
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateStep3()) return
    
    setProcessing(true)
    
    try {
      // Simulate API call to place order
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Redirect to order confirmation
      router.push('/checkout/success')
    } catch (error) {
      console.error('Error placing order:', error)
      alert('Failed to place order. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // Clear error for this field
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name as keyof FormErrors]
        return newErrors
      })
    }
  }

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (!cart) return
    
    if (newQuantity === 0) {
      // Remove item
      setCart({
        ...cart,
        items: cart.items.filter(item => item.id !== itemId)
      })
    } else {
      // Update quantity
      setCart({
        ...cart,
        items: cart.items.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      })
    }
    
    // Recalculate totals (simplified)
    setTimeout(() => {
      if (cart) {
        const newSubtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        const newTax = newSubtotal * 0.1
        const newShipping = newSubtotal > 100 ? 0 : 10
        const newTotal = newSubtotal + newTax + newShipping
        
        setCart({
          ...cart,
          subtotal: newSubtotal,
          tax: newTax,
          shipping: newShipping,
          total: newTotal
        })
      }
    }, 100)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const shippingCosts = {
    standard: 5.99,
    express: 12.99,
    nextDay: 24.99
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading checkout...</p>
        </div>
      </div>
    )
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md p-6">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
          <Link
            href="/products"
            className="inline-block px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/cart" className="text-blue-500 hover:text-blue-700 mb-4 inline-block">
            ← Back to Cart
          </Link>
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center">
            <div className={`flex items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                step >= 1 ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300'
              }`}>
                1
              </div>
              <span className="ml-2 text-sm font-medium">Information</span>
            </div>
            <div className={`flex-1 h-0.5 mx-4 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                step >= 2 ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300'
              }`}>
                2
              </div>
              <span className="ml-2 text-sm font-medium">Shipping</span>
            </div>
            <div className={`flex-1 h-0.5 mx-4 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
            <div className={`flex items-center ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                step >= 3 ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300'
              }`}>
                3
              </div>
              <span className="ml-2 text-sm font-medium">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Contact Information */}
              {step === 1 && (
                <div className="bg-white rounded-lg border p-6">
                  <h2 className="text-xl font-semibold mb-6">Contact Information</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 font-medium">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full border p-3 rounded ${errors.email ? 'border-red-500' : ''}`}
                        placeholder="you@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1 font-medium">First Name *</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className={`w-full border p-3 rounded ${errors.firstName ? 'border-red-500' : ''}`}
                        />
                        {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <label className="block mb-1 font-medium">Last Name *</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className={`w-full border p-3 rounded ${errors.lastName ? 'border-red-500' : ''}`}
                        />
                        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block mb-1 font-medium">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full border p-3 rounded"
                        placeholder="+1 234 567 8900"
                      />
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        name="saveInfo"
                        checked={formData.saveInfo}
                        onChange={handleInputChange}
                        className="mr-2"
                      />
                      <label className="text-sm text-gray-600">
                        Save this information for next time
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Shipping Address */}
              {step === 2 && (
                <div className="bg-white rounded-lg border p-6">
                  <h2 className="text-xl font-semibold mb-6">Shipping Address</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 font-medium">Address *</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className={`w-full border p-3 rounded ${errors.address ? 'border-red-500' : ''}`}
                        placeholder="Street address"
                      />
                      {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                    </div>

                    <div>
                      <label className="block mb-1 font-medium">Apartment, suite, etc. (optional)</label>
                      <input
                        type="text"
                        name="apartment"
                        value={formData.apartment}
                        onChange={handleInputChange}
                        className="w-full border p-3 rounded"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1 font-medium">City *</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className={`w-full border p-3 rounded ${errors.city ? 'border-red-500' : ''}`}
                        />
                        {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <label className="block mb-1 font-medium">State *</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className={`w-full border p-3 rounded ${errors.state ? 'border-red-500' : ''}`}
                        />
                        {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1 font-medium">ZIP Code *</label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className={`w-full border p-3 rounded ${errors.zipCode ? 'border-red-500' : ''}`}
                        />
                        {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>}
                      </div>
                      <div>
                        <label className="block mb-1 font-medium">Country *</label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="w-full border p-3 rounded"
                        >
                          <option value="USA">United States</option>
                          <option value="CAN">Canada</option>
                          <option value="UK">United Kingdom</option>
                          <option value="AUS">Australia</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block mb-1 font-medium">Shipping Method *</label>
                      <div className="space-y-2">
                        <label className="flex items-center p-3 border rounded hover:bg-gray-50">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value="standard"
                            checked={formData.shippingMethod === 'standard'}
                            onChange={handleInputChange}
                            className="mr-3"
                          />
                          <div className="flex-1">
                            <span className="font-medium">Standard Shipping</span>
                            <p className="text-sm text-gray-600">5-7 business days</p>
                          </div>
                          <span className="font-medium">{formatCurrency(shippingCosts.standard)}</span>
                        </label>

                        <label className="flex items-center p-3 border rounded hover:bg-gray-50">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value="express"
                            checked={formData.shippingMethod === 'express'}
                            onChange={handleInputChange}
                            className="mr-3"
                          />
                          <div className="flex-1">
                            <span className="font-medium">Express Shipping</span>
                            <p className="text-sm text-gray-600">2-3 business days</p>
                          </div>
                          <span className="font-medium">{formatCurrency(shippingCosts.express)}</span>
                        </label>

                        <label className="flex items-center p-3 border rounded hover:bg-gray-50">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value="nextDay"
                            checked={formData.shippingMethod === 'nextDay'}
                            onChange={handleInputChange}
                            className="mr-3"
                          />
                          <div className="flex-1">
                            <span className="font-medium">Next Day Delivery</span>
                            <p className="text-sm text-gray-600">Next business day</p>
                          </div>
                          <span className="font-medium">{formatCurrency(shippingCosts.nextDay)}</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Payment Method */}
              {step === 3 && (
                <div className="bg-white rounded-lg border p-6">
                  <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="flex items-center p-3 border rounded hover:bg-gray-50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="creditCard"
                          checked={formData.paymentMethod === 'creditCard'}
                          onChange={handleInputChange}
                          className="mr-3"
                        />
                        <div className="flex-1">
                          <span className="font-medium">Credit Card</span>
                          <p className="text-sm text-gray-600">Visa, MasterCard, American Express</p>
                        </div>
                      </label>

                      <label className="flex items-center p-3 border rounded hover:bg-gray-50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="paypal"
                          checked={formData.paymentMethod === 'paypal'}
                          onChange={handleInputChange}
                          className="mr-3"
                        />
                        <div className="flex-1">
                          <span className="font-medium">PayPal</span>
                          <p className="text-sm text-gray-600">Pay with your PayPal account</p>
                        </div>
                      </label>

                      <label className="flex items-center p-3 border rounded hover:bg-gray-50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cashOnDelivery"
                          checked={formData.paymentMethod === 'cashOnDelivery'}
                          onChange={handleInputChange}
                          className="mr-3"
                        />
                        <div className="flex-1">
                          <span className="font-medium">Cash on Delivery</span>
                          <p className="text-sm text-gray-600">Pay when you receive</p>
                        </div>
                      </label>
                    </div>

                    {errors.paymentMethod && (
                      <p className="text-red-500 text-sm">{errors.paymentMethod}</p>
                    )}

                    {/* Credit Card Fields (conditional) */}
                    {formData.paymentMethod === 'creditCard' && (
                      <div className="mt-4 p-4 bg-gray-50 rounded space-y-4">
                        <div>
                          <label className="block mb-1 font-medium">Card Number</label>
                          <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            className="w-full border p-3 rounded"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block mb-1 font-medium">Expiry Date</label>
                            <input
                              type="text"
                              placeholder="MM/YY"
                              className="w-full border p-3 rounded"
                            />
                          </div>
                          <div>
                            <label className="block mb-1 font-medium">CVV</label>
                            <input
                              type="text"
                              placeholder="123"
                              className="w-full border p-3 rounded"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block mb-1 font-medium">Name on Card</label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full border p-3 rounded"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block mb-1 font-medium">Order Notes (optional)</label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full border p-3 rounded"
                        placeholder="Special instructions for delivery..."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="mt-6 flex justify-between">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-3 border rounded hover:bg-gray-50"
                  >
                    Back
                  </button>
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ml-auto px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={processing}
                    className="ml-auto px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    {processing ? 'Processing...' : 'Place Order'}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              
              {/* Cart Items */}
              <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex space-x-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{item.name}</h3>
                      {item.variant && (
                        <p className="text-xs text-gray-500">
                          {item.variant.color} {item.variant.size}
                        </p>
                      )}
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                        <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span>{formatCurrency(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span>{formatCurrency(shippingCosts[formData.shippingMethod])}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span>{formatCurrency(cart.tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>{formatCurrency(cart.total + shippingCosts[formData.shippingMethod] - cart.shipping)}</span>
                </div>
              </div>

              {/* Security Message */}
              <div className="mt-4 text-xs text-gray-500 text-center">
                <p>🔒 Secure checkout powered by Stripe</p>
                <p className="mt-1">Your information is encrypted and secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}