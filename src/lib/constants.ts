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
  name: 'US Dollar'
}

// Shipping
export const FREE_SHIPPING_THRESHOLD = 100
export const STANDARD_SHIPPING_COST = 5.99
export const EXPRESS_SHIPPING_COST = 12.99
export const NEXT_DAY_SHIPPING_COST = 24.99

// Tax
export const TAX_RATE = 0.1 // 10%

// Date formats
export const DATE_FORMAT = {
  full: 'MMMM Do, YYYY',
  short: 'MMM D, YYYY',
  iso: 'YYYY-MM-DD',
  time: 'h:mm A',
  dateTime: 'MMMM Do, YYYY h:mm A'
}

// User roles
export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EDITOR: 'editor',
  USER: 'user'
} as const

// Order statuses
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded'
} as const

export const ORDER_STATUS_LABELS: Record<keyof typeof ORDER_STATUS, string> = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded'
}

export const ORDER_STATUS_COLORS: Record<keyof typeof ORDER_STATUS, string> = {
  PENDING: 'yellow',
  PROCESSING: 'blue',
  SHIPPED: 'purple',
  DELIVERED: 'green',
  CANCELLED: 'red',
  REFUNDED: 'gray'
}

// Payment statuses
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded'
} as const

export const PAYMENT_STATUS_LABELS: Record<keyof typeof PAYMENT_STATUS, string> = {
  PENDING: 'Pending',
  PAID: 'Paid',
  FAILED: 'Failed',
  REFUNDED: 'Refunded'
}

// Product statuses
export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  DRAFT: 'draft',
  ARCHIVED: 'archived'
} as const

export const PRODUCT_STATUS_LABELS: Record<keyof typeof PRODUCT_STATUS, string> = {
  ACTIVE: 'Active',
  DRAFT: 'Draft',
  ARCHIVED: 'Archived'
}

// Categories
export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', slug: 'electronics' },
  { id: 'clothing', name: 'Clothing', slug: 'clothing' },
  { id: 'home', name: 'Home & Garden', slug: 'home-garden' },
  { id: 'sports', name: 'Sports', slug: 'sports' },
  { id: 'books', name: 'Books', slug: 'books' },
  { id: 'toys', name: 'Toys', slug: 'toys' },
  { id: 'beauty', name: 'Beauty', slug: 'beauty' },
  { id: 'automotive', name: 'Automotive', slug: 'automotive' }
]

// Sort options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Top Rated' }
]

// Countries
export const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'AU', name: 'Australia' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'JP', name: 'Japan' },
  { code: 'IT', name: 'Italy' },
  { code: 'ES', name: 'Spain' },
  { code: 'NL', name: 'Netherlands' }
]

// US States
export const US_STATES = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' }
]

// Local storage keys
export const STORAGE_KEYS = {
  CART: 'cart',
  AUTH_TOKEN: 'auth_token',
  USER: 'user',
  THEME: 'theme',
  WISHLIST: 'wishlist',
  RECENTLY_VIEWED: 'recently_viewed'
}

// Cookie names
export const COOKIE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  CART_ID: 'cart_id',
  SESSION_ID: 'session_id'
}

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password'
  },
  PRODUCTS: {
    LIST: '/api/products',
    DETAIL: (id: string) => `/api/products/${id}`,
    REVIEWS: (id: string) => `/api/products/${id}/reviews`
  },
  ORDERS: {
    LIST: '/api/orders',
    DETAIL: (id: string) => `/api/orders/${id}`
  },
  CART: {
    GET: '/api/cart',
    ADD: '/api/cart',
    UPDATE: (id: string) => `/api/cart/${id}`,
    REMOVE: (id: string) => `/api/cart/${id}`,
    CLEAR: '/api/cart/clear'
  },
  CHECKOUT: {
    PROCESS: '/api/checkout',
    VERIFY: '/api/checkout/verify'
  },
  UPLOAD: {
    SINGLE: '/api/upload',
    MULTIPLE: '/api/upload/multiple'
  }
}

// Validation rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  REVIEW_MIN_LENGTH: 10,
  REVIEW_MAX_LENGTH: 1000,
  PHONE_REGEX: /^[\d\s\+\-\(\)]{10,}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ZIP_CODE_REGEX: /^\d{5}(-\d{4})?$/
}

// File upload
export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
export const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'application/msword', 'text/plain']

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100
}

// Toast durations (ms)
export const TOAST_DURATION = {
  SHORT: 2000,
  MEDIUM: 3000,
  LONG: 5000,
  VERY_LONG: 8000
}

// Animation durations (ms)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
}

// Breakpoints (px)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
}

// Social media links
export const SOCIAL_LINKS = {
  FACEBOOK: 'https://facebook.com/mystore',
  TWITTER: 'https://twitter.com/mystore',
  INSTAGRAM: 'https://instagram.com/mystore',
  YOUTUBE: 'https://youtube.com/mystore',
  GITHUB: 'https://github.com/mystore'
}

// Contact information
export const CONTACT = {
  EMAIL: 'support@mystore.com',
  PHONE: '+1 (555) 123-4567',
  ADDRESS: '123 Main Street, New York, NY 10001'
}

// Error messages
export const ERROR_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_ZIP: 'Please enter a valid ZIP code',
  PASSWORD_MISMATCH: 'Passwords do not match',
  PASSWORD_TOO_SHORT: `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters`,
  PRODUCT_NOT_FOUND: 'Product not found',
  ORDER_NOT_FOUND: 'Order not found',
  USER_NOT_FOUND: 'User not found',
  UNAUTHORIZED: 'You must be logged in to access this page',
  FORBIDDEN: 'You do not have permission to access this page',
  NETWORK_ERROR: 'Network error. Please check your connection',
  SERVER_ERROR: 'Something went wrong. Please try again later'
}

// Success messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Successfully logged in',
  LOGOUT: 'Successfully logged out',
  REGISTER: 'Account created successfully',
  ORDER_PLACED: 'Order placed successfully',
  REVIEW_ADDED: 'Review added successfully',
  CART_UPDATED: 'Cart updated successfully',
  PROFILE_UPDATED: 'Profile updated successfully'
}

// Routes
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (slug: string) => `/products/${slug}`,
  CART: '/cart',
  CHECKOUT: '/checkout',
  CHECKOUT_SUCCESS: '/checkout/success',
  DASHBOARD: '/dashboard',
  DASHBOARD_ORDERS: '/dashboard/orders',
  DASHBOARD_ORDER: (id: string) => `/dashboard/orders/${id}`,
  DASHBOARD_PRODUCTS: '/dashboard/products',
  DASHBOARD_PRODUCT: (id: string) => `/dashboard/products/${id}`,
  DASHBOARD_CUSTOMERS: '/dashboard/customers',
  DASHBOARD_SETTINGS: '/dashboard/settings',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  PROFILE: '/profile',
  SETTINGS: '/settings'
}