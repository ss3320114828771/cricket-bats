// Cart item types
export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
  variant?: CartItemVariant
  maxQuantity?: number
  addedAt?: string
  updatedAt?: string
}

export interface CartItemVariant {
  id: string
  name: string
  sku?: string
  attributes?: Record<string, string>
  price?: number
  image?: string
}

export interface CartItemOption {
  label: string
  value: string
  price?: number
}

// Cart summary types
export interface CartSummary {
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  itemCount: number
  uniqueItemCount: number
  weight?: number
  estimatedDelivery?: string
}

export interface CartTaxBreakdown {
  rate: number
  amount: number
  details?: {
    federal?: number
    state?: number
    local?: number
  }
}

export interface CartShippingBreakdown {
  method: string
  cost: number
  estimatedDays: string
  tracking?: string
  carrier?: string
}

export interface CartDiscountBreakdown {
  code: string
  type: 'percentage' | 'fixed'
  value: number
  amount: number
  description?: string
}

// Cart state types
export interface CartState {
  id: string
  userId?: string | null
  sessionId: string
  items: CartItem[]
  summary: CartSummary
  coupon?: CartCoupon | null
  createdAt: string
  updatedAt: string
  expiresAt?: string
}

export interface CartCoupon {
  id: string
  code: string
  type: 'percentage' | 'fixed'
  value: number
  minOrder?: number
  maxDiscount?: number
  description?: string
}

// Cart action types
export type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'id' | 'addedAt' | 'updatedAt'> }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_COUPON'; payload: { code: string } }
  | { type: 'REMOVE_COUPON' }
  | { type: 'UPDATE_SHIPPING'; payload: { method: string; cost: number } }
  | { type: 'SYNC_CART'; payload: { items: CartItem[]; summary: CartSummary } }
  | { type: 'RESET_CART' }

// Cart context types
export interface CartContextType {
  state: CartState
  addItem: (item: Omit<CartItem, 'id' | 'addedAt' | 'updatedAt'>) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
  applyCoupon: (code: string) => Promise<boolean>
  removeCoupon: () => void
  updateShipping: (method: string, cost: number) => void
  isInCart: (productId: string, variantId?: string) => boolean
  getItemQuantity: (productId: string, variantId?: string) => number
  loading: boolean
  error: string | null
}

// Cart API response types
export interface CartApiResponse {
  success: boolean
  message?: string
  cart?: CartState
  item?: CartItem
  errors?: Record<string, string[]>
}

export interface CartApiRequest {
  action: 'add' | 'update' | 'remove' | 'clear' | 'applyCoupon'
  item?: Omit<CartItem, 'id' | 'addedAt' | 'updatedAt'>
  itemId?: string
  quantity?: number
  couponCode?: string
}

// Cart error types
export interface CartError {
  code: string
  message: string
  field?: string
  details?: any
}

export const CartErrorCodes = {
  ITEM_NOT_FOUND: 'ITEM_NOT_FOUND',
  INSUFFICIENT_STOCK: 'INSUFFICIENT_STOCK',
  INVALID_QUANTITY: 'INVALID_QUANTITY',
  COUPON_INVALID: 'COUPON_INVALID',
  COUPON_EXPIRED: 'COUPON_EXPIRED',
  MIN_ORDER_NOT_MET: 'MIN_ORDER_NOT_MET',
  MAX_DISCOUNT_EXCEEDED: 'MAX_DISCOUNT_EXCEEDED',
  SHIPPING_UNAVAILABLE: 'SHIPPING_UNAVAILABLE',
  CART_LIMIT_EXCEEDED: 'CART_LIMIT_EXCEEDED'
} as const

export type CartErrorCode = typeof CartErrorCodes[keyof typeof CartErrorCodes]

// Cart event types
export interface CartEvent {
  type: 'ADDED' | 'REMOVED' | 'UPDATED' | 'CLEARED' | 'COUPON_APPLIED' | 'COUPON_REMOVED'
  timestamp: string
  data: any
}

// Cart persistence types
export interface CartStorage {
  get: () => CartState | null
  set: (cart: CartState) => void
  remove: () => void
}

// Cart configuration types
export interface CartConfig {
  maxItems?: number
  minQuantity?: number
  maxQuantity?: number
  taxRate?: number
  freeShippingThreshold?: number
  defaultShippingCost?: number
  allowedCoupons?: string[]
  enablePersistence?: boolean
  persistenceKey?: string
  syncInterval?: number
}

// Cart shipping option types
export interface CartShippingOption {
  id: string
  name: string
  description: string
  cost: number
  estimatedDays: string
  carrier?: string
  minDeliveryDays?: number
  maxDeliveryDays?: number
  available: boolean
}

// Cart payment option types
export interface CartPaymentOption {
  id: string
  name: string
  description: string
  icon?: string
  fee?: number
  feeType?: 'fixed' | 'percentage'
  available: boolean
}

// Cart item validation types
export interface CartItemValidation {
  isValid: boolean
  errors: CartError[]
  warnings: CartError[]
}

// Cart price breakdown types
export interface CartPriceBreakdown {
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
    total: number
    discount?: number
  }>
  subtotal: number
  discounts: Array<{
    code: string
    amount: number
    description: string
  }>
  taxes: Array<{
    name: string
    rate: number
    amount: number
  }>
  shipping: {
    method: string
    cost: number
    discounts?: number
  }
  total: number
}

// Cart recommendation types
export interface CartRecommendation {
  id: string
  type: 'upsell' | 'cross-sell' | 'frequently-bought'
  productId: string
  productName: string
  productImage?: string
  price: number
  reason?: string
}

// Cart analytics types
export interface CartAnalytics {
  abandonedCount: number
  conversionRate: number
  averageValue: number
  totalRevenue: number
  topItems: Array<{
    productId: string
    productName: string
    quantity: number
    revenue: number
  }>
  couponUsage: Array<{
    code: string
    usageCount: number
    totalDiscount: number
  }>
}

// Cart export types
export interface CartExport {
  id: string
  userId?: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    price: number
    total: number
  }>
  summary: CartSummary
  createdAt: string
  updatedAt: string
}

// Cart hook return types
export interface UseCartReturn {
  // State
  items: CartItem[]
  summary: CartSummary
  coupon: CartCoupon | null
  loading: boolean
  error: string | null

  // Actions
  addItem: (item: Omit<CartItem, 'id' | 'addedAt' | 'updatedAt'>) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
  applyCoupon: (code: string) => Promise<boolean>
  removeCoupon: () => void

  // Utilities
  isInCart: (productId: string, variantId?: string) => boolean
  getItemQuantity: (productId: string, variantId?: string) => number
  getItemTotal: (id: string) => number
  getSubtotal: () => number
  getTax: () => number
  getShipping: () => number
  getTotal: () => number

  // Sync
  refresh: () => Promise<void>
  sync: () => void
}

// Cart provider props
export interface CartProviderProps {
  children: React.ReactNode
  config?: CartConfig
  initialCart?: CartState
  onCartChange?: (cart: CartState) => void
  onError?: (error: CartError) => void
}

// Cart page props
export interface CartPageProps {
  cart?: CartState
  loading?: boolean
  error?: string
  onCheckout?: () => void
  onContinueShopping?: () => void
}

// Cart item component props
export interface CartItemProps {
  item: CartItem
  editable?: boolean
  showImage?: boolean
  showVariant?: boolean
  showPrice?: boolean
  showTotal?: boolean
  onQuantityChange?: (id: string, quantity: number) => void
  onRemove?: (id: string) => void
  className?: string
}

// Cart summary component props
export interface CartSummaryProps {
  summary: CartSummary
  coupon?: CartCoupon | null
  showBreakdown?: boolean
  showCheckoutButton?: boolean
  onApplyCoupon?: (code: string) => void
  onRemoveCoupon?: () => void
  onCheckout?: () => void
  className?: string
  loading?: boolean
}

// Cart icon component props
export interface CartIconProps {
  count?: number
  onClick?: () => void
  className?: string
  showBadge?: boolean
  badgeClassName?: string
}

// Cart dropdown props
export interface CartDropdownProps {
  items: CartItem[]
  summary: CartSummary
  onViewCart?: () => void
  onCheckout?: () => void
  onRemoveItem?: (id: string) => void
  maxItems?: number
  className?: string
}

// Cart API types
export interface AddToCartRequest {
  productId: string
  quantity: number
  variantId?: string
  options?: Record<string, string>
}

export interface UpdateCartRequest {
  itemId: string
  quantity: number
}

export interface ApplyCouponRequest {
  code: string
}

export interface CartResponse {
  success: boolean
  data?: CartState
  error?: string
}

// Cart filter types
export interface CartFilter {
  dateFrom?: string
  dateTo?: string
  status?: 'active' | 'abandoned' | 'converted'
  userId?: string
  minValue?: number
  maxValue?: number
  hasCoupon?: boolean
}

// Cart sort types
export type CartSortField = 'createdAt' | 'updatedAt' | 'total' | 'itemCount'
export type CartSortOrder = 'asc' | 'desc'

export interface CartSort {
  field: CartSortField
  order: CartSortOrder
}