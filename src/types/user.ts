// User core types
export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string | null
  phone?: string
  bio?: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say'
  createdAt: string
  updatedAt: string
  lastLogin?: string
  isActive: boolean
  isVerified: boolean
  twoFactorEnabled?: boolean
  preferences?: UserPreferences
  addresses?: UserAddress[]
  paymentMethods?: UserPaymentMethod[]
}

export type UserRole = 'admin' | 'manager' | 'editor' | 'user' | 'guest'

export interface UserPreferences {
  theme?: 'light' | 'dark' | 'system'
  language?: string
  currency?: string
  timezone?: string
  notifications?: NotificationPreferences
  privacy?: PrivacyPreferences
  marketing?: MarketingPreferences
}

export interface NotificationPreferences {
  email: {
    orders: boolean
    promotions: boolean
    newsletter: boolean
    account: boolean
    reviews: boolean
  }
  push: {
    orders: boolean
    promotions: boolean
    account: boolean
  }
  sms: {
    orders: boolean
    promotions: boolean
  }
}

export interface PrivacyPreferences {
  profileVisibility: 'public' | 'private' | 'contacts'
  showEmail: boolean
  showPhone: boolean
  showOrders: boolean
  allowTracking: boolean
}

export interface MarketingPreferences {
  receivePromotions: boolean
  receiveNewsletter: boolean
  allowThirdParty: boolean
  cookieConsent: boolean
}

// User address types
export interface UserAddress {
  id: string
  type: 'shipping' | 'billing' | 'both'
  firstName: string
  lastName: string
  address: string
  apartment?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
  isDefault: boolean
  createdAt: string
  updatedAt: string
}

// User payment method types
export interface UserPaymentMethod {
  id: string
  type: 'card' | 'paypal' | 'bank'
  isDefault: boolean
  lastUsed?: string
  createdAt: string
  updatedAt: string
  
  // Card specific
  cardBrand?: string
  cardLast4?: string
  cardExpiryMonth?: number
  cardExpiryYear?: number
  cardHolderName?: string
  
  // PayPal specific
  paypalEmail?: string
  
  // Bank specific
  bankName?: string
  accountLast4?: string
}

// User authentication types
export interface UserAuth {
  userId: string
  token: string
  refreshToken?: string
  expiresAt: string
  provider: 'email' | 'google' | 'facebook' | 'github' | 'apple'
}

export interface UserSession {
  id: string
  userId: string
  token: string
  device: string
  browser: string
  os: string
  ip: string
  location?: string
  lastActive: string
  createdAt: string
  expiresAt: string
  isActive: boolean
}

export interface UserLoginHistory {
  id: string
  userId: string
  timestamp: string
  ip: string
  device: string
  browser: string
  os: string
  location?: string
  success: boolean
  failureReason?: string
}

// User security types
export interface UserSecurity {
  userId: string
  twoFactorEnabled: boolean
  twoFactorMethod?: 'app' | 'sms' | 'email'
  backupCodes?: string[]
  lastPasswordChange: string
  passwordExpiry?: string
  loginAttempts: number
  lockedUntil?: string
  securityQuestions?: UserSecurityQuestion[]
}

export interface UserSecurityQuestion {
  id: string
  question: string
  answerHash: string
  updatedAt: string
}

// User activity types
export interface UserActivity {
  id: string
  userId: string
  action: string
  details: any
  ip: string
  device: string
  timestamp: string
}

export type UserActivityType = 
  | 'login'
  | 'logout'
  | 'register'
  | 'password_change'
  | 'profile_update'
  | 'address_add'
  | 'address_update'
  | 'address_delete'
  | 'payment_add'
  | 'payment_update'
  | 'payment_delete'
  | 'order_placed'
  | 'order_viewed'
  | 'product_viewed'
  | 'search_performed'
  | 'review_added'

// User permission types
export interface Permission {
  id: string
  name: string
  description: string
  resource: string
  action: 'create' | 'read' | 'update' | 'delete' | 'manage'
}

export interface Role {
  id: string
  name: UserRole
  description: string
  permissions: Permission[]
  isDefault?: boolean
  createdAt: string
  updatedAt: string
}

export interface UserRoleAssignment {
  userId: string
  roleId: string
  assignedBy: string
  assignedAt: string
  expiresAt?: string
}

// User team/organization types
export interface Organization {
  id: string
  name: string
  slug: string
  logo?: string
  website?: string
  email: string
  phone?: string
  address?: UserAddress
  createdAt: string
  updatedAt: string
  members: UserOrganizationMember[]
}

export interface UserOrganizationMember {
  userId: string
  organizationId: string
  role: 'owner' | 'admin' | 'member' | 'viewer'
  joinedAt: string
  invitedBy?: string
  status: 'active' | 'invited' | 'suspended'
}

// User subscription types
export interface UserSubscription {
  id: string
  userId: string
  plan: string
  status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'incomplete'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  paymentMethod?: string
  createdAt: string
  updatedAt: string
}

export interface UserSubscriptionHistory {
  id: string
  userId: string
  action: 'created' | 'updated' | 'canceled' | 'reactivated' | 'expired'
  previousPlan?: string
  newPlan?: string
  reason?: string
  timestamp: string
}

// User API types
export interface UserApiResponse {
  success: boolean
  message?: string
  user?: User
  users?: User[]
  pagination?: UserPagination
  errors?: Record<string, string[]>
}

export interface UserPagination {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface UserQueryParams {
  page?: number
  limit?: number
  search?: string
  role?: UserRole
  isActive?: boolean
  isVerified?: boolean
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  dateFrom?: string
  dateTo?: string
}

// User form types
export interface UserRegisterFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
  acceptTerms: boolean
  phone?: string
}

export interface UserLoginFormData {
  email: string
  password: string
  rememberMe?: boolean
}

export interface UserProfileFormData {
  name: string
  email: string
  phone?: string
  bio?: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say'
  avatar?: File
}

export interface UserPasswordFormData {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface UserAddressFormData {
  firstName: string
  lastName: string
  address: string
  apartment?: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
  isDefault?: boolean
  type: 'shipping' | 'billing' | 'both'
}

export interface UserPreferencesFormData {
  theme: 'light' | 'dark' | 'system'
  language: string
  currency: string
  timezone: string
  notifications: NotificationPreferences
  privacy: PrivacyPreferences
  marketing: MarketingPreferences
}

// User statistics types
export interface UserStatistics {
  totalUsers: number
  activeUsers: number
  newUsersToday: number
  newUsersThisWeek: number
  newUsersThisMonth: number
  byRole: Record<UserRole, number>
  byStatus: {
    active: number
    inactive: number
    unverified: number
    locked: number
  }
  topCountries: Array<{
    country: string
    count: number
  }>
}

export interface UserActivityStatistics {
  totalLogins: number
  uniqueLogins: number
  averageSessionDuration: number
  topActions: Array<{
    action: string
    count: number
  }>
  activityByHour: Record<number, number>
  activityByDay: Record<string, number>
}

// User import/export types
export interface UserImport {
  name: string
  email: string
  role?: UserRole
  phone?: string
  [key: string]: any
}

export interface UserImportResult {
  success: boolean
  imported: number
  failed: number
  errors: Array<{
    row: number
    errors: Record<string, string>
  }>
}

export interface UserExport {
  id: string
  name: string
  email: string
  role: string
  createdAt: string
  lastLogin?: string
  isActive: boolean
  isVerified: boolean
  [key: string]: any
}

// User hook return types
export interface UseUserReturn {
  user: User | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
  updateProfile: (data: UserProfileFormData) => Promise<boolean>
  updatePassword: (data: UserPasswordFormData) => Promise<boolean>
  updatePreferences: (data: UserPreferencesFormData) => Promise<boolean>
  uploadAvatar: (file: File) => Promise<boolean>
  deleteAvatar: () => Promise<boolean>
}

export interface UseUsersReturn {
  users: User[]
  pagination: UserPagination
  loading: boolean
  error: string | null
  filters: UserQueryParams
  setFilters: (filters: UserQueryParams) => void
  nextPage: () => void
  prevPage: () => void
  goToPage: (page: number) => void
  refresh: () => Promise<void>
}

export interface UseUserAuthReturn {
  user: User | null
  loading: boolean
  error: string | null
  login: (credentials: UserLoginFormData) => Promise<boolean>
  register: (data: UserRegisterFormData) => Promise<boolean>
  logout: () => Promise<void>
  forgotPassword: (email: string) => Promise<boolean>
  resetPassword: (token: string, password: string) => Promise<boolean>
  verifyEmail: (token: string) => Promise<boolean>
  resendVerification: () => Promise<boolean>
}

export interface UseUserAddressesReturn {
  addresses: UserAddress[]
  loading: boolean
  error: string | null
  addAddress: (address: UserAddressFormData) => Promise<boolean>
  updateAddress: (id: string, address: Partial<UserAddressFormData>) => Promise<boolean>
  deleteAddress: (id: string) => Promise<boolean>
  setDefaultAddress: (id: string) => Promise<boolean>
}

export interface UseUserActivityReturn {
  activities: UserActivity[]
  loading: boolean
  error: string | null
  hasMore: boolean
  loadMore: () => Promise<void>
  refresh: () => Promise<void>
}

// User component props
export interface UserProfileProps {
  user: User
  editable?: boolean
  onEdit?: () => void
  onSave?: (data: UserProfileFormData) => Promise<void>
  className?: string
}

export interface UserAvatarProps {
  user: User
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showName?: boolean
  showEmail?: boolean
  onClick?: () => void
  className?: string
}

export interface UserAddressCardProps {
  address: UserAddress
  editable?: boolean
  onEdit?: () => void
  onDelete?: () => void
  onSetDefault?: () => void
  className?: string
}

export interface UserAddressFormProps {
  address?: UserAddress
  onSubmit: (data: UserAddressFormData) => Promise<void>
  onCancel?: () => void
  loading?: boolean
  className?: string
}

export interface UserPreferencesFormProps {
  preferences: UserPreferences
  onSubmit: (data: UserPreferencesFormData) => Promise<void>
  loading?: boolean
  className?: string
}

export interface UserSecuritySettingsProps {
  user: User
  security: UserSecurity
  onEnableTwoFactor?: () => void
  onDisableTwoFactor?: () => void
  onChangePassword?: () => void
  className?: string
}

export interface UserActivityLogProps {
  activities: UserActivity[]
  loading?: boolean
  hasMore?: boolean
  onLoadMore?: () => void
  className?: string
}

export interface UserTableProps {
  users: User[]
  loading?: boolean
  onUserClick?: (user: User) => void
  onEdit?: (user: User) => void
  onDelete?: (user: User) => void
  onStatusChange?: (user: User, isActive: boolean) => void
  className?: string
}

export interface UserFiltersProps {
  filters: UserQueryParams
  onChange: (filters: UserQueryParams) => void
  onClear: () => void
  className?: string
}

export interface UserStatsCardProps {
  title: string
  value: number
  change?: number
  icon?: React.ReactNode
  className?: string
}