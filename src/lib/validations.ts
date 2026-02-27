import * as z from 'zod'

// Common validation patterns
export const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Please enter a valid email address')

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character')

export const nameSchema = z
  .string()
  .min(2, 'Name must be at least 2 characters')
  .max(50, 'Name must be less than 50 characters')
  .regex(/^[a-zA-Z\s\-']+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')

export const phoneSchema = z
  .string()
  .min(10, 'Phone number must be at least 10 digits')
  .regex(/^[\d\s\+\-\(\)]+$/, 'Please enter a valid phone number')

export const urlSchema = z
  .string()
  .url('Please enter a valid URL')
  .optional()
  .nullable()

export const zipCodeSchema = z
  .string()
  .regex(/^\d{5}(-\d{4})?$/, 'Please enter a valid ZIP code (e.g., 12345 or 12345-6789)')

// Product validations
export const productSchema = z.object({
  name: z
    .string()
    .min(3, 'Product name must be at least 3 characters')
    .max(100, 'Product name must be less than 100 characters'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(2000, 'Description must be less than 2000 characters'),
  price: z
    .number()
    .positive('Price must be greater than 0')
    .max(999999.99, 'Price is too high'),
  compareAtPrice: z
    .number()
    .positive('Compare at price must be greater than 0')
    .optional()
    .nullable(),
  sku: z
    .string()
    .min(3, 'SKU must be at least 3 characters')
    .max(50, 'SKU must be less than 50 characters'),
  barcode: z
    .string()
    .optional()
    .nullable(),
  quantity: z
    .number()
    .int('Quantity must be a whole number')
    .min(0, 'Quantity cannot be negative')
    .max(999999, 'Quantity is too high'),
  lowStockThreshold: z
    .number()
    .int('Threshold must be a whole number')
    .min(0, 'Threshold cannot be negative')
    .default(5),
  category: z
    .string()
    .min(1, 'Category is required'),
  categoryId: z
    .string()
    .min(1, 'Category ID is required'),
  brand: z
    .string()
    .min(1, 'Brand is required'),
  brandId: z
    .string()
    .min(1, 'Brand ID is required'),
  tags: z
    .array(z.string())
    .optional()
    .default([]),
  images: z
    .array(z.string().url('Invalid image URL'))
    .min(1, 'At least one image is required'),
  status: z
    .enum(['active', 'draft', 'archived'])
    .default('draft'),
  weight: z
    .number()
    .min(0, 'Weight cannot be negative')
    .optional()
    .default(0),
  dimensions: z.object({
    length: z.number().min(0).default(0),
    width: z.number().min(0).default(0),
    height: z.number().min(0).default(0)
  }).optional(),
  isPhysical: z.boolean().default(true),
  isTaxable: z.boolean().default(true),
  seo: z.object({
    title: z.string().max(60).optional(),
    description: z.string().max(160).optional(),
    slug: z.string().optional()
  }).optional()
})

// Auth validations
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional().default(false)
})

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string().min(1, 'Please confirm your password')
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
})

export const forgotPasswordSchema = z.object({
  email: emailSchema
})

export const resetPasswordSchema = z.object({
  password: passwordSchema,
  confirmPassword: z.string().min(1, 'Please confirm your password')
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
})

// User profile validations
export const profileSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema.optional().nullable(),
  avatar: z.string().url().optional().nullable(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional().nullable()
})

export const addressSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  address: z.string().min(5, 'Address must be at least 5 characters'),
  apartment: z.string().optional().nullable(),
  city: z.string().min(2, 'City must be at least 2 characters'),
  state: z.string().min(2, 'State must be at least 2 characters'),
  zipCode: zipCodeSchema,
  country: z.string().min(2, 'Country must be at least 2 characters'),
  phone: phoneSchema,
  isDefault: z.boolean().optional().default(false)
})

// Order validations
export const orderItemSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  quantity: z.number().int().positive('Quantity must be at least 1'),
  price: z.number().positive('Price must be greater than 0'),
  variant: z.object({
    name: z.string(),
    value: z.string()
  }).optional()
})

export const orderSchema = z.object({
  customerInfo: z.object({
    name: z.string().min(2, 'Name is required'),
    email: emailSchema,
    phone: phoneSchema
  }),
  shippingAddress: addressSchema,
  billingAddress: addressSchema.optional(),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
  paymentMethod: z.enum(['creditCard', 'paypal', 'cashOnDelivery']),
  shippingMethod: z.enum(['standard', 'express', 'nextDay']),
  notes: z.string().max(500).optional().nullable(),
  discountCode: z.string().optional().nullable()
})

// Checkout validations
export const checkoutSchema = z.object({
  email: emailSchema,
  firstName: nameSchema,
  lastName: nameSchema,
  address: z.string().min(5, 'Address is required'),
  apartment: z.string().optional().nullable(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: zipCodeSchema,
  country: z.string().min(2, 'Country is required'),
  phone: phoneSchema,
  shippingMethod: z.enum(['standard', 'express', 'nextDay']),
  paymentMethod: z.enum(['creditCard', 'paypal', 'cashOnDelivery']),
  saveInfo: z.boolean().optional().default(false),
  notes: z.string().max(500).optional().nullable(),
  billingSameAsShipping: z.boolean().default(true)
})

// Payment validations
export const creditCardSchema = z.object({
  cardNumber: z
    .string()
    .min(16, 'Card number must be 16 digits')
    .max(19, 'Card number must be 16-19 digits')
    .regex(/^\d[\d\s]*$/, 'Card number can only contain digits and spaces'),
  cardHolder: z
    .string()
    .min(2, 'Card holder name is required')
    .max(50, 'Card holder name is too long'),
  expiryDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Please enter a valid expiry date (MM/YY)'),
  cvv: z
    .string()
    .min(3, 'CVV must be 3-4 digits')
    .max(4, 'CVV must be 3-4 digits')
    .regex(/^\d+$/, 'CVV can only contain digits')
})

// Review validations
export const reviewSchema = z.object({
  rating: z
    .number()
    .int()
    .min(1, 'Please select a rating')
    .max(5, 'Rating must be between 1 and 5'),
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be less than 100 characters'),
  content: z
    .string()
    .min(10, 'Review must be at least 10 characters')
    .max(1000, 'Review must be less than 1000 characters'),
  images: z
    .array(z.string().url())
    .max(5, 'Maximum 5 images allowed')
    .optional()
    .default([])
})

// Search validations
export const searchSchema = z.object({
  query: z.string().optional().default(''),
  category: z.string().optional(),
  brand: z.string().optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  inStock: z.boolean().optional(),
  sortBy: z.enum(['newest', 'price-low', 'price-high', 'popular', 'rating']).optional(),
  page: z.number().int().min(1).optional().default(1),
  limit: z.number().int().min(1).max(100).optional().default(20)
})

// API key validations
export const apiKeySchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  permissions: z.array(z.enum(['read', 'write', 'delete'])).min(1, 'At least one permission is required'),
  expiresAt: z.date().optional().nullable()
})

// Settings validations
export const storeSettingsSchema = z.object({
  storeName: z.string().min(3, 'Store name must be at least 3 characters'),
  storeEmail: emailSchema,
  storePhone: phoneSchema,
  currency: z.enum(['USD', 'EUR', 'GBP', 'JPY']),
  timezone: z.string(),
  language: z.enum(['en', 'es', 'fr', 'de']),
  taxRate: z.number().min(0).max(100),
  freeShippingThreshold: z.number().min(0).optional().nullable(),
  defaultShippingRate: z.number().min(0)
})

// Newsletter subscription
export const newsletterSchema = z.object({
  email: emailSchema,
  name: nameSchema.optional().nullable(),
  preferences: z.array(z.string()).optional().default([])
})

// Contact form
export const contactSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters')
})

// Coupon validations
export const couponSchema = z.object({
  code: z
    .string()
    .min(3, 'Coupon code must be at least 3 characters')
    .max(20, 'Coupon code must be less than 20 characters')
    .regex(/^[A-Z0-9]+$/, 'Code can only contain uppercase letters and numbers'),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.number().positive('Discount value must be positive'),
  minOrderAmount: z.number().min(0).optional().nullable(),
  maxDiscountAmount: z.number().min(0).optional().nullable(),
  startDate: z.date(),
  endDate: z.date(),
  usageLimit: z.number().int().min(1).optional().nullable(),
  perUserLimit: z.number().int().min(1).optional().nullable()
}).refine((data) => data.endDate > data.startDate, {
  message: 'End date must be after start date',
  path: ['endDate']
})

// Export types
export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type ProductInput = z.infer<typeof productSchema>
export type OrderInput = z.infer<typeof orderSchema>
export type CheckoutInput = z.infer<typeof checkoutSchema>
export type ReviewInput = z.infer<typeof reviewSchema>
export type AddressInput = z.infer<typeof addressSchema>
export type ProfileInput = z.infer<typeof profileSchema>
export type CreditCardInput = z.infer<typeof creditCardSchema>
export type SearchInput = z.infer<typeof searchSchema>
export type ContactInput = z.infer<typeof contactSchema>
export type CouponInput = z.infer<typeof couponSchema>
export type StoreSettingsInput = z.infer<typeof storeSettingsSchema>