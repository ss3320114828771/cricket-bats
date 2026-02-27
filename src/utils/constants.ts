// App information
export const APP_NAME = 'MyStore'
export const APP_DESCRIPTION = 'Your one-stop shop for everything'
export const APP_VERSION = '1.0.0'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'

// Pagination
export const DEFAULT_PAGE_SIZE = 10
export const MAX_PAGE_SIZE = 100
export const PRODUCTS_PER_PAGE = 12
export const ORDERS_PER_PAGE = 10
export const REVIEWS_PER_PAGE = 5

// Currency
export const CURRENCY = {
  code: 'USD',
  symbol: '$',
  name: 'US Dollar',
  locale: 'en-US'
}

// Shipping
export const FREE_SHIPPING_THRESHOLD = 100
export const STANDARD_SHIPPING_COST = 5.99
export const EXPRESS_SHIPPING_COST = 12.99
export const NEXT_DAY_SHIPPING_COST = 24.99

export const SHIPPING_METHODS = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: 'Delivery in 5-7 business days',
    cost: STANDARD_SHIPPING_COST,
    estimatedDays: '5-7 days'
  },
  {
    id: 'express',
    name: 'Express Shipping',
    description: 'Delivery in 2-3 business days',
    cost: EXPRESS_SHIPPING_COST,
    estimatedDays: '2-3 days'
  },
  {
    id: 'nextDay',
    name: 'Next Day Delivery',
    description: 'Delivery next business day',
    cost: NEXT_DAY_SHIPPING_COST,
    estimatedDays: 'Next day'
  }
]

// Tax
export const TAX_RATE = 0.1 // 10%
export const TAX_INCLUDED = false
export const TAX_SHIPPING = true

// Date formats
export const DATE_FORMAT = {
  full: 'MMMM Do, YYYY',
  short: 'MMM D, YYYY',
  iso: 'YYYY-MM-DD',
  time: 'h:mm A',
  dateTime: 'MMMM Do, YYYY h:mm A',
  api: 'YYYY-MM-DDTHH:mm:ss.SSSZ'
}

// Timeouts (ms)
export const TIMEOUTS = {
  short: 3000,
  medium: 5000,
  long: 8000,
  veryLong: 15000,
  api: 10000,
  upload: 30000
}

// Animation durations (ms)
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 1000
}

// Breakpoints (px)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
}

// Z-index levels
export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  toast: 1080,
  loading: 1090
}

// User roles
export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EDITOR: 'editor',
  USER: 'user',
  GUEST: 'guest'
} as const

// Order statuses
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
  ON_HOLD: 'on_hold',
  PAYMENT_PENDING: 'payment_pending',
  PAYMENT_FAILED: 'payment_failed'
} as const

export const ORDER_STATUS_LABELS: Record<string, string> = {
  [ORDER_STATUS.PENDING]: 'Pending',
  [ORDER_STATUS.PROCESSING]: 'Processing',
  [ORDER_STATUS.SHIPPED]: 'Shipped',
  [ORDER_STATUS.DELIVERED]: 'Delivered',
  [ORDER_STATUS.CANCELLED]: 'Cancelled',
  [ORDER_STATUS.REFUNDED]: 'Refunded',
  [ORDER_STATUS.ON_HOLD]: 'On Hold',
  [ORDER_STATUS.PAYMENT_PENDING]: 'Payment Pending',
  [ORDER_STATUS.PAYMENT_FAILED]: 'Payment Failed'
}

export const ORDER_STATUS_COLORS: Record<string, string> = {
  [ORDER_STATUS.PENDING]: 'yellow',
  [ORDER_STATUS.PROCESSING]: 'blue',
  [ORDER_STATUS.SHIPPED]: 'purple',
  [ORDER_STATUS.DELIVERED]: 'green',
  [ORDER_STATUS.CANCELLED]: 'red',
  [ORDER_STATUS.REFUNDED]: 'gray',
  [ORDER_STATUS.ON_HOLD]: 'orange',
  [ORDER_STATUS.PAYMENT_PENDING]: 'yellow',
  [ORDER_STATUS.PAYMENT_FAILED]: 'red'
}

// Payment statuses
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
  PARTIALLY_REFUNDED: 'partially_refunded',
  CANCELLED: 'cancelled'
} as const

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  [PAYMENT_STATUS.PENDING]: 'Pending',
  [PAYMENT_STATUS.PROCESSING]: 'Processing',
  [PAYMENT_STATUS.COMPLETED]: 'Completed',
  [PAYMENT_STATUS.FAILED]: 'Failed',
  [PAYMENT_STATUS.REFUNDED]: 'Refunded',
  [PAYMENT_STATUS.PARTIALLY_REFUNDED]: 'Partially Refunded',
  [PAYMENT_STATUS.CANCELLED]: 'Cancelled'
}

// Payment methods
export const PAYMENT_METHODS = [
  {
    id: 'creditCard',
    name: 'Credit Card',
    icon: '💳',
    providers: ['visa', 'mastercard', 'amex', 'discover']
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: '🅿️'
  },
  {
    id: 'applePay',
    name: 'Apple Pay',
    icon: '🍎'
  },
  {
    id: 'googlePay',
    name: 'Google Pay',
    icon: '📱'
  },
  {
    id: 'cashOnDelivery',
    name: 'Cash on Delivery',
    icon: '💵'
  },
  {
    id: 'bankTransfer',
    name: 'Bank Transfer',
    icon: '🏦'
  }
]

// Product statuses
export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  DRAFT: 'draft',
  ARCHIVED: 'archived',
  OUT_OF_STOCK: 'out_of_stock',
  COMING_SOON: 'coming_soon'
} as const

export const PRODUCT_STATUS_LABELS: Record<string, string> = {
  [PRODUCT_STATUS.ACTIVE]: 'Active',
  [PRODUCT_STATUS.DRAFT]: 'Draft',
  [PRODUCT_STATUS.ARCHIVED]: 'Archived',
  [PRODUCT_STATUS.OUT_OF_STOCK]: 'Out of Stock',
  [PRODUCT_STATUS.COMING_SOON]: 'Coming Soon'
}

// Review statuses
export const REVIEW_STATUS = {
  APPROVED: 'approved',
  PENDING: 'pending',
  REJECTED: 'rejected',
  SPAM: 'spam'
} as const

// Categories
export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', slug: 'electronics', icon: '📱' },
  { id: 'clothing', name: 'Clothing', slug: 'clothing', icon: '👕' },
  { id: 'home', name: 'Home & Garden', slug: 'home-garden', icon: '🏠' },
  { id: 'sports', name: 'Sports', slug: 'sports', icon: '⚽' },
  { id: 'books', name: 'Books', slug: 'books', icon: '📚' },
  { id: 'toys', name: 'Toys', slug: 'toys', icon: '🧸' },
  { id: 'beauty', name: 'Beauty', slug: 'beauty', icon: '💄' },
  { id: 'automotive', name: 'Automotive', slug: 'automotive', icon: '🚗' },
  { id: 'jewelry', name: 'Jewelry', slug: 'jewelry', icon: '💍' },
  { id: 'food', name: 'Food & Beverages', slug: 'food', icon: '🍔' }
]

// Sort options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' }
]

// Countries
export const COUNTRIES = [
  { code: 'US', name: 'United States', phoneCode: '+1' },
  { code: 'CA', name: 'Canada', phoneCode: '+1' },
  { code: 'GB', name: 'United Kingdom', phoneCode: '+44' },
  { code: 'AU', name: 'Australia', phoneCode: '+61' },
  { code: 'DE', name: 'Germany', phoneCode: '+49' },
  { code: 'FR', name: 'France', phoneCode: '+33' },
  { code: 'JP', name: 'Japan', phoneCode: '+81' },
  { code: 'IT', name: 'Italy', phoneCode: '+39' },
  { code: 'ES', name: 'Spain', phoneCode: '+34' },
  { code: 'NL', name: 'Netherlands', phoneCode: '+31' },
  { code: 'BR', name: 'Brazil', phoneCode: '+55' },
  { code: 'IN', name: 'India', phoneCode: '+91' },
  { code: 'CN', name: 'China', phoneCode: '+86' },
  { code: 'MX', name: 'Mexico', phoneCode: '+52' },
  { code: 'SG', name: 'Singapore', phoneCode: '+65' }
]

// Languages
export const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'fr', name: 'French', native: 'Français' },
  { code: 'de', name: 'German', native: 'Deutsch' },
  { code: 'it', name: 'Italian', native: 'Italiano' },
  { code: 'pt', name: 'Portuguese', native: 'Português' },
  { code: 'ru', name: 'Russian', native: 'Русский' },
  { code: 'zh', name: 'Chinese', native: '中文' },
  { code: 'ja', name: 'Japanese', native: '日本語' },
  { code: 'ko', name: 'Korean', native: '한국어' }
]

// Currencies
export const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' }
]

// Timezones
export const TIMEZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Australia/Sydney',
  'Pacific/Auckland'
]

// Local storage keys
export const STORAGE_KEYS = {
  CART: 'cart',
  AUTH_TOKEN: 'auth_token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  CURRENCY: 'currency',
  WISHLIST: 'wishlist',
  RECENTLY_VIEWED: 'recently_viewed',
  COMPARISON: 'comparison',
  SEARCH_HISTORY: 'search_history',
  NOTIFICATIONS: 'notifications'
}

// Cookie names
export const COOKIE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  CART_ID: 'cart_id',
  SESSION_ID: 'session_id',
  USER_PREFERENCES: 'user_preferences'
}

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
    REFRESH: '/api/auth/refresh',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
    VERIFY_EMAIL: '/api/auth/verify-email'
  },
  PRODUCTS: {
    LIST: '/api/products',
    DETAIL: (id: string) => `/api/products/${id}`,
    REVIEWS: (id: string) => `/api/products/${id}/reviews`,
    RELATED: (id: string) => `/api/products/${id}/related`,
    SEARCH: '/api/products/search'
  },
  ORDERS: {
    LIST: '/api/orders',
    DETAIL: (id: string) => `/api/orders/${id}`,
    TRACK: (id: string) => `/api/orders/${id}/track`
  },
  CART: {
    GET: '/api/cart',
    ADD: '/api/cart',
    UPDATE: (id: string) => `/api/cart/${id}`,
    REMOVE: (id: string) => `/api/cart/${id}`,
    CLEAR: '/api/cart/clear',
    APPLY_COUPON: '/api/cart/coupon'
  },
  CHECKOUT: {
    PROCESS: '/api/checkout',
    VERIFY: '/api/checkout/verify',
    SHIPPING: '/api/checkout/shipping',
    PAYMENT: '/api/checkout/payment'
  },
  USER: {
    PROFILE: '/api/user/profile',
    ADDRESSES: '/api/user/addresses',
    PAYMENT_METHODS: '/api/user/payment-methods',
    PREFERENCES: '/api/user/preferences',
    ACTIVITY: '/api/user/activity'
  },
  UPLOAD: {
    SINGLE: '/api/upload',
    MULTIPLE: '/api/upload/multiple',
    DELETE: (id: string) => `/api/upload/${id}`
  }
}

// Validation rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 50,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  REVIEW_MIN_LENGTH: 10,
  REVIEW_MAX_LENGTH: 1000,
  MESSAGE_MIN_LENGTH: 10,
  MESSAGE_MAX_LENGTH: 500,
  PHONE_REGEX: /^[\d\s\+\-\(\)]{10,}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ZIP_CODE_REGEX: /^\d{5}(-\d{4})?$/,
  URL_REGEX: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
}

// File upload
export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const MAX_FILES_PER_UPLOAD = 10
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml']
export const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain', 'text/csv']
export const ALLOWED_ALL_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOCUMENT_TYPES]

// Toast durations (ms)
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000,
  VERY_LONG: 8000,
  INFINITE: 0
}

// Social media links
export const SOCIAL_LINKS = {
  FACEBOOK: 'https://facebook.com/mystore',
  TWITTER: 'https://twitter.com/mystore',
  INSTAGRAM: 'https://instagram.com/mystore',
  YOUTUBE: 'https://youtube.com/mystore',
  GITHUB: 'https://github.com/mystore',
  LINKEDIN: 'https://linkedin.com/company/mystore'
}

// Contact information
export const CONTACT = {
  EMAIL: 'support@mystore.com',
  PHONE: '+1 (555) 123-4567',
  ADDRESS: '123 Main Street, New York, NY 10001',
  HOURS: 'Mon-Fri 9:00 AM - 6:00 PM EST'
}

// Error messages
export const ERROR_MESSAGES = {
  // Form validation
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_ZIP: 'Please enter a valid ZIP code',
  INVALID_URL: 'Please enter a valid URL',
  PASSWORD_MISMATCH: 'Passwords do not match',
  PASSWORD_TOO_SHORT: `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters`,
  PASSWORD_TOO_LONG: `Password must be less than ${VALIDATION.PASSWORD_MAX_LENGTH} characters`,
  
  // API errors
  NETWORK_ERROR: 'Network error. Please check your connection',
  SERVER_ERROR: 'Something went wrong. Please try again later',
  UNAUTHORIZED: 'You must be logged in to access this page',
  FORBIDDEN: 'You do not have permission to access this page',
  NOT_FOUND: 'The requested resource was not found',
  
  // Resource errors
  PRODUCT_NOT_FOUND: 'Product not found',
  ORDER_NOT_FOUND: 'Order not found',
  USER_NOT_FOUND: 'User not found',
  CART_NOT_FOUND: 'Cart not found',
  REVIEW_NOT_FOUND: 'Review not found',
  
  // Action errors
  ADD_TO_CART_FAILED: 'Failed to add item to cart',
  UPDATE_CART_FAILED: 'Failed to update cart',
  REMOVE_FROM_CART_FAILED: 'Failed to remove item from cart',
  CHECKOUT_FAILED: 'Checkout failed. Please try again',
  PAYMENT_FAILED: 'Payment failed. Please try again',
  
  // Auth errors
  LOGIN_FAILED: 'Invalid email or password',
  REGISTER_FAILED: 'Registration failed. Please try again',
  SESSION_EXPIRED: 'Your session has expired. Please log in again',
  ACCOUNT_LOCKED: 'Your account has been locked. Please contact support',
  
  // File errors
  FILE_TOO_LARGE: `File size must be less than ${MAX_FILE_SIZE / 1024 / 1024}MB`,
  INVALID_FILE_TYPE: 'Invalid file type',
  UPLOAD_FAILED: 'File upload failed'
}

// Success messages
export const SUCCESS_MESSAGES = {
  // Auth
  LOGIN: 'Successfully logged in',
  LOGOUT: 'Successfully logged out',
  REGISTER: 'Account created successfully',
  PASSWORD_RESET: 'Password reset successfully',
  EMAIL_VERIFIED: 'Email verified successfully',
  
  // Cart
  ADDED_TO_CART: 'Item added to cart',
  CART_UPDATED: 'Cart updated successfully',
  ITEM_REMOVED: 'Item removed from cart',
  CART_CLEARED: 'Cart cleared successfully',
  COUPON_APPLIED: 'Coupon applied successfully',
  
  // Orders
  ORDER_PLACED: 'Order placed successfully',
  ORDER_CANCELLED: 'Order cancelled successfully',
  
  // Reviews
  REVIEW_ADDED: 'Review added successfully',
  REVIEW_UPDATED: 'Review updated successfully',
  REVIEW_DELETED: 'Review deleted successfully',
  
  // Profile
  PROFILE_UPDATED: 'Profile updated successfully',
  ADDRESS_ADDED: 'Address added successfully',
  ADDRESS_UPDATED: 'Address updated successfully',
  ADDRESS_DELETED: 'Address deleted successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  
  // General
  SAVED: 'Changes saved successfully',
  DELETED: 'Item deleted successfully',
  UPLOADED: 'File uploaded successfully'
}

// Routes
export const ROUTES = {
  // Public
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (slug: string) => `/products/${slug}`,
  CATEGORY: (slug: string) => `/categories/${slug}`,
  BRAND: (slug: string) => `/brands/${slug}`,
  SEARCH: '/search',
  CART: '/cart',
  CHECKOUT: '/checkout',
  CHECKOUT_SUCCESS: '/checkout/success',
  
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  VERIFY_EMAIL: '/auth/verify-email',
  
  // User
  PROFILE: '/profile',
  PROFILE_EDIT: '/profile/edit',
  ADDRESSES: '/profile/addresses',
  ORDERS: '/profile/orders',
  ORDER_DETAIL: (id: string) => `/profile/orders/${id}`,
  WISHLIST: '/profile/wishlist',
  SETTINGS: '/profile/settings',
  
  // Dashboard (Admin)
  DASHBOARD: '/dashboard',
  DASHBOARD_ORDERS: '/dashboard/orders',
  DASHBOARD_ORDER: (id: string) => `/dashboard/orders/${id}`,
  DASHBOARD_PRODUCTS: '/dashboard/products',
  DASHBOARD_PRODUCT: (id: string) => `/dashboard/products/${id}`,
  DASHBOARD_CATEGORIES: '/dashboard/categories',
  DASHBOARD_BRANDS: '/dashboard/brands',
  DASHBOARD_USERS: '/dashboard/users',
  DASHBOARD_CUSTOMERS: '/dashboard/customers',
  DASHBOARD_ANALYTICS: '/dashboard/analytics',
  DASHBOARD_SETTINGS: '/dashboard/settings',
  
  // Static
  ABOUT: '/about',
  CONTACT: '/contact',
  FAQ: '/faq',
  TERMS: '/terms',
  PRIVACY: '/privacy',
  RETURNS: '/returns',
  SHIPPING: '/shipping'
}

// SEO defaults
export const SEO_DEFAULTS = {
  TITLE: 'MyStore - Your One-Stop Shop',
  DESCRIPTION: 'Shop the best products at amazing prices',
  KEYWORDS: 'ecommerce, shop, store, online shopping',
  OG_IMAGE: '/images/og-image.jpg',
  TWITTER_HANDLE: '@mystore'
}

// Cache durations (seconds)
export const CACHE_DURATION = {
  SHORT: 60, // 1 minute
  MEDIUM: 300, // 5 minutes
  LONG: 3600, // 1 hour
  VERY_LONG: 86400, // 1 day
  WEEK: 604800 // 1 week
}

// Rate limiting
export const RATE_LIMIT = {
  LOGIN: { window: 15 * 60, max: 5 }, // 5 attempts per 15 minutes
  REGISTER: { window: 60 * 60, max: 3 }, // 3 attempts per hour
  API: { window: 60, max: 60 }, // 60 requests per minute
  UPLOAD: { window: 60 * 60, max: 10 } // 10 uploads per hour
}

// Feature flags
export const FEATURES = {
  WISHLIST: true,
  COMPARISON: true,
  REVIEWS: true,
  RATINGS: true,
  COUPONS: true,
  GIFT_CARDS: false,
  SUBSCRIPTIONS: false,
  MULTI_CURRENCY: true,
  MULTI_LANGUAGE: true,
  DARK_MODE: true,
  SOCIAL_LOGIN: true,
  TWO_FACTOR: false
}

// Default images
export const DEFAULT_IMAGES = {
  PRODUCT: '/images/product-placeholder.jpg',
  CATEGORY: '/images/category-placeholder.jpg',
  BRAND: '/images/brand-placeholder.jpg',
  AVATAR: '/images/avatar-placeholder.jpg',
  BANNER: '/images/banner-placeholder.jpg'
}