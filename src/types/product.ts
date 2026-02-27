// Product core types
export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription?: string
  price: number
  compareAtPrice?: number | null
  cost?: number
  sku: string
  barcode?: string
  quantity: number
  lowStockThreshold?: number
  category: string
  categoryId: string
  brand: string
  brandId: string
  tags: string[]
  images: ProductImage[]
  status: ProductStatus
  weight?: number
  dimensions?: ProductDimensions
  isPhysical: boolean
  isTaxable: boolean
  seo?: ProductSEO
  variants?: ProductVariant[]
  rating?: number
  reviewCount?: number
  createdAt: string
  updatedAt: string
  publishedAt?: string
}

export type ProductStatus = 'active' | 'draft' | 'archived' | 'outOfStock'

export interface ProductImage {
  id: string
  url: string
  alt?: string
  position: number
  isPrimary?: boolean
}

export interface ProductDimensions {
  length: number
  width: number
  height: number
  unit: 'cm' | 'in' | 'm'
}

export interface ProductSEO {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
  canonical?: string
}

// Product variant types
export interface ProductVariant {
  id: string
  productId: string
  name: string
  sku: string
  price: number
  compareAtPrice?: number | null
  quantity: number
  attributes: ProductVariantAttributes
  image?: string
  images?: string[]
  isDefault?: boolean
  status?: ProductStatus
  createdAt?: string
  updatedAt?: string
}

export interface ProductVariantAttributes {
  size?: string
  color?: string
  style?: string
  material?: string
  [key: string]: string | undefined
}

// Product category types
export interface ProductCategory {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  parentId?: string | null
  children?: ProductCategory[]
  productCount?: number
  createdAt?: string
  updatedAt?: string
}

export interface ProductCategoryHierarchy {
  id: string
  name: string
  slug: string
  level: number
  path: string
  children?: ProductCategoryHierarchy[]
}

// Product brand types
export interface ProductBrand {
  id: string
  name: string
  slug: string
  logo?: string
  description?: string
  website?: string
  productCount?: number
  createdAt?: string
  updatedAt?: string
}

// Product review types
export interface ProductReview {
  id: string
  productId: string
  userId?: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  content: string
  images?: string[]
  verified: boolean
  helpful: number
  notHelpful: number
  reported: boolean
  status: ReviewStatus
  response?: ProductReviewResponse
  createdAt: string
  updatedAt: string
}

export type ReviewStatus = 'approved' | 'pending' | 'rejected' | 'spam'

export interface ProductReviewResponse {
  id: string
  content: string
  userName: string
  createdAt: string
}

export interface ProductReviewStats {
  average: number
  total: number
  distribution: {
    1: number
    2: number
    3: number
    4: number
    5: number
  }
  verifiedCount: number
  withImages: number
  recommendedCount?: number
}

// Product tag types
export interface ProductTag {
  id: string
  name: string
  slug: string
  productCount?: number
}

// Product collection types
export interface ProductCollection {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  products?: Product[]
  productCount?: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

// Product filter types
export interface ProductFilter {
  category?: string | string[]
  brand?: string | string[]
  price?: {
    min?: number
    max?: number
  }
  rating?: number
  inStock?: boolean
  onSale?: boolean
  tags?: string[]
  attributes?: Record<string, string[]>
  search?: string
}

export interface ProductFilterOption {
  id: string
  name: string
  count: number
  selected?: boolean
  disabled?: boolean
}

export interface ProductFilterGroup {
  id: string
  name: string
  type: 'checkbox' | 'radio' | 'range' | 'color' | 'size'
  options: ProductFilterOption[]
}

// Product sort types
export type ProductSortField = 
  | 'createdAt'
  | 'updatedAt'
  | 'name'
  | 'price'
  | 'rating'
  | 'popularity'
  | 'sales'

export type ProductSortOrder = 'asc' | 'desc'

export interface ProductSort {
  field: ProductSortField
  order: ProductSortOrder
}

// Product pagination types
export interface ProductPagination {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface ProductQueryParams {
  page?: number
  limit?: number
  sort?: string
  order?: ProductSortOrder
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  inStock?: boolean
  search?: string
  tags?: string[]
}

// Product API response types
export interface ProductApiResponse {
  success: boolean
  message?: string
  product?: Product
  products?: Product[]
  pagination?: ProductPagination
  errors?: Record<string, string[]>
}

export interface ProductListApiResponse {
  success: boolean
  products: Product[]
  pagination: ProductPagination
  filters?: ProductFilterGroup[]
  sortOptions?: ProductSort[]
}

// Product form types
export interface ProductFormData {
  name: string
  description: string
  shortDescription?: string
  price: number
  compareAtPrice?: number | null
  cost?: number
  sku: string
  barcode?: string
  quantity: number
  lowStockThreshold?: number
  categoryId: string
  brandId: string
  tags: string[]
  images: File[]
  status: ProductStatus
  weight?: number
  dimensions?: ProductDimensions
  isPhysical: boolean
  isTaxable: boolean
  seo?: ProductSEO
  variants?: ProductVariantFormData[]
}

export interface ProductVariantFormData {
  name: string
  sku: string
  price: number
  compareAtPrice?: number | null
  quantity: number
  attributes: ProductVariantAttributes
  image?: File
}

// Product import/export types
export interface ProductImport {
  id?: string
  name: string
  description: string
  price: number
  sku: string
  quantity: number
  category: string
  brand: string
  tags?: string
  images?: string
  [key: string]: any
}

export interface ProductImportResult {
  success: boolean
  imported: number
  failed: number
  errors: Array<{
    row: number
    errors: Record<string, string>
  }>
}

export interface ProductExport {
  id: string
  name: string
  sku: string
  price: number
  quantity: number
  category: string
  brand: string
  status: string
  createdAt: string
  [key: string]: any
}

// Product analytics types
export interface ProductAnalytics {
  views: number
  uniqueViews: number
  addToCarts: number
  purchases: number
  revenue: number
  conversionRate: number
  averageRating: number
  reviewCount: number
}

export interface ProductPerformance {
  productId: string
  productName: string
  views: number
  sales: number
  revenue: number
  conversion: number
}

export interface ProductSalesData {
  date: string
  sales: number
  revenue: number
  quantity: number
}

// Product related types
export interface RelatedProduct {
  id: string
  name: string
  slug: string
  price: number
  image?: string
  rating?: number
  type: 'upsell' | 'cross-sell' | 'related'
}

export interface ProductRecommendation {
  id: string
  name: string
  slug: string
  price: number
  image?: string
  reason?: string
}

// Product wishlist types
export interface WishlistItem {
  id: string
  userId: string
  productId: string
  product?: Product
  addedAt: string
  notes?: string
}

export interface Wishlist {
  id: string
  userId: string
  name: string
  items: WishlistItem[]
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

// Product comparison types
export interface ProductComparison {
  products: Product[]
  differences: Record<string, any[]>
  common: Record<string, any>
}

// Product subscription types
export interface ProductSubscription {
  id: string
  userId: string
  productId: string
  email: string
  notifyWhen: 'inStock' | 'priceDrop'
  targetPrice?: number
  createdAt: string
  notified: boolean
}

// Product hook return types
export interface UseProductReturn {
  product: Product | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export interface UseProductsReturn {
  products: Product[]
  pagination: ProductPagination
  loading: boolean
  error: string | null
  filters: ProductFilterGroup[]
  sort: ProductSort
  setSort: (sort: ProductSort) => void
  setFilter: (filter: ProductFilter) => void
  nextPage: () => void
  prevPage: () => void
  goToPage: (page: number) => void
}

export interface UseProductSearchReturn {
  results: Product[]
  loading: boolean
  error: string | null
  search: (query: string) => Promise<void>
  clear: () => void
}

// Product component props
export interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact' | 'horizontal'
  showRating?: boolean
  showCategory?: boolean
  showBrand?: boolean
  showActions?: boolean
  onAddToCart?: (product: Product) => void
  onQuickView?: (product: Product) => void
  onWishlist?: (product: Product) => void
  className?: string
}

export interface ProductGridProps {
  products: Product[]
  loading?: boolean
  columns?: number
  gap?: number
  onLoadMore?: () => void
  hasMore?: boolean
  className?: string
}

export interface ProductFilterProps {
  filters: ProductFilterGroup[]
  selectedFilters: ProductFilter
  onChange: (filters: ProductFilter) => void
  onClear: () => void
  className?: string
}

export interface ProductSortProps {
  options: ProductSort[]
  selected: ProductSort
  onChange: (sort: ProductSort) => void
  className?: string
}

export interface ProductPaginationProps {
  pagination: ProductPagination
  onPageChange: (page: number) => void
  className?: string
}

export interface ProductBreadcrumbProps {
  category?: ProductCategory
  product?: Product
  className?: string
}

export interface ProductGalleryProps {
  images: ProductImage[]
  onImageClick?: (index: number) => void
  className?: string
}

export interface ProductTabsProps {
  product: Product
  reviews?: ProductReview[]
  reviewStats?: ProductReviewStats
  className?: string
}

export interface ProductReviewsProps {
  reviews: ProductReview[]
  stats: ProductReviewStats
  onLoadMore?: () => void
  hasMore?: boolean
  className?: string
}

export interface ProductReviewFormProps {
  productId: string
  onSubmit: (review: any) => Promise<void>
  onCancel?: () => void
  className?: string
}