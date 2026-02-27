/**
 * Generate a random ID
 * @param prefix - Optional prefix for the ID
 * @returns Random ID string
 */
export function generateId(prefix: string = ''): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 9)
  return `${prefix}${timestamp}${random}`
}

/**
 * Generate a slug from a string
 * @param text - The text to convert to slug
 * @returns URL-friendly slug
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .replace(/^-|-$/g, '') // Remove leading/trailing hyphens
}

/**
 * Truncate text to a specified length
 * @param text - The text to truncate
 * @param maxLength - Maximum length (default: 100)
 * @param suffix - Suffix to add (default: '...')
 * @returns Truncated text
 */
export function truncateText(
  text: string,
  maxLength: number = 100,
  suffix: string = '...'
): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + suffix
}

/**
 * Capitalize first letter of a string
 * @param text - The text to capitalize
 * @returns Capitalized text
 */
export function capitalize(text: string): string {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

/**
 * Capitalize each word in a string
 * @param text - The text to capitalize
 * @returns Capitalized words
 */
export function capitalizeWords(text: string): string {
  return text.replace(/\b\w/g, char => char.toUpperCase())
}

/**
 * Get initials from a name
 * @param name - The full name
 * @param maxChars - Maximum number of initials (default: 2)
 * @returns Initials
 */
export function getInitials(name: string, maxChars: number = 2): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, maxChars)
}

/**
 * Calculate discount percentage
 * @param originalPrice - Original price
 * @param salePrice - Sale price
 * @returns Discount percentage
 */
export function calculateDiscount(
  originalPrice: number,
  salePrice: number
): number {
  if (originalPrice <= 0 || salePrice <= 0) return 0
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100)
}

/**
 * Calculate tax amount
 * @param amount - Base amount
 * @param taxRate - Tax rate (e.g., 0.1 for 10%)
 * @returns Tax amount
 */
export function calculateTax(amount: number, taxRate: number): number {
  return amount * taxRate
}

/**
 * Calculate total with tax
 * @param amount - Base amount
 * @param taxRate - Tax rate (e.g., 0.1 for 10%)
 * @returns Total with tax
 */
export function calculateTotalWithTax(amount: number, taxRate: number): number {
  return amount + calculateTax(amount, taxRate)
}

/**
 * Calculate average of numbers
 * @param numbers - Array of numbers
 * @returns Average value
 */
export function calculateAverage(numbers: number[]): number {
  if (numbers.length === 0) return 0
  const sum = numbers.reduce((acc, num) => acc + num, 0)
  return sum / numbers.length
}

/**
 * Calculate percentage
 * @param value - Current value
 * @param total - Total value
 * @returns Percentage
 */
export function calculatePercentage(value: number, total: number): number {
  if (total === 0) return 0
  return (value / total) * 100
}

/**
 * Deep clone an object
 * @param obj - Object to clone
 * @returns Cloned object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj))
}

/**
 * Check if an object is empty
 * @param obj - Object to check
 * @returns True if empty
 */
export function isEmpty(obj: object): boolean {
  return Object.keys(obj).length === 0
}

/**
 * Remove duplicates from an array
 * @param array - Array to remove duplicates from
 * @returns Array with unique values
 */
export function uniqueArray<T>(array: T[]): T[] {
  return [...new Set(array)]
}

/**
 * Chunk an array into smaller arrays
 * @param array - Array to chunk
 * @param size - Chunk size
 * @returns Array of chunks
 */
export function chunkArray<T>(array: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size)
  )
}

/**
 * Group array by a key
 * @param array - Array to group
 * @param key - Key to group by
 * @returns Grouped object
 */
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((result, item) => {
    const groupKey = String(item[key])
    if (!result[groupKey]) {
      result[groupKey] = []
    }
    result[groupKey].push(item)
    return result
  }, {} as Record<string, T[]>)
}

/**
 * Sort array by a key
 * @param array - Array to sort
 * @param key - Key to sort by
 * @param order - Sort order ('asc' or 'desc')
 * @returns Sorted array
 */
export function sortBy<T>(
  array: T[],
  key: keyof T,
  order: 'asc' | 'desc' = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const aVal = a[key]
    const bVal = b[key]
    
    if (aVal < bVal) return order === 'asc' ? -1 : 1
    if (aVal > bVal) return order === 'asc' ? 1 : -1
    return 0
  })
}

/**
 * Filter array by search query
 * @param array - Array to filter
 * @param searchTerm - Search term
 * @param keys - Keys to search in
 * @returns Filtered array
 */
export function filterBySearch<T>(
  array: T[],
  searchTerm: string,
  keys: (keyof T)[]
): T[] {
  if (!searchTerm) return array
  
  const term = searchTerm.toLowerCase()
  return array.filter(item =>
    keys.some(key =>
      String(item[key]).toLowerCase().includes(term)
    )
  )
}

/**
 * Paginate array
 * @param array - Array to paginate
 * @param page - Page number (1-based)
 * @param limit - Items per page
 * @returns Paginated items and pagination info
 */
export function paginateArray<T>(
  array: T[],
  page: number = 1,
  limit: number = 10
): {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
} {
  const start = (page - 1) * limit
  const end = start + limit
  const items = array.slice(start, end)
  const total = array.length
  const totalPages = Math.ceil(total / limit)
  
  return {
    items,
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1
  }
}

/**
 * Shuffle an array (Fisher-Yates algorithm)
 * @param array - Array to shuffle
 * @returns Shuffled array
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Sleep for a specified duration
 * @param ms - Milliseconds to sleep
 * @returns Promise that resolves after the delay
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Retry a function with exponential backoff
 * @param fn - Function to retry
 * @param maxAttempts - Maximum number of attempts
 * @param baseDelay - Base delay in milliseconds
 * @returns Promise with the result
 */
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn()
    } catch (error) {
      if (i === maxAttempts - 1) throw error
      const delay = baseDelay * Math.pow(2, i)
      await sleep(delay)
    }
  }
  throw new Error('Max attempts reached')
}

/**
 * Debounce a function
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return function (...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * Throttle a function
 * @param func - Function to throttle
 * @param limit - Limit in milliseconds
 * @returns Throttled function
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false
  
  return function (...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Parse query string to object
 * @param query - Query string (e.g., "?page=1&limit=10")
 * @returns Object with key-value pairs
 */
export function parseQueryString(query: string): Record<string, string> {
  return Object.fromEntries(new URLSearchParams(query))
}

/**
 * Build query string from object
 * @param params - Object with key-value pairs
 * @returns Query string (e.g., "?page=1&limit=10")
 */
export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams()
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })
  
  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ''
}

/**
 * Get query parameter from URL
 * @param key - Parameter key
 * @returns Parameter value or null
 */
export function getQueryParam(key: string): string | null {
  if (typeof window === 'undefined') return null
  const params = new URLSearchParams(window.location.search)
  return params.get(key)
}

/**
 * Set query parameter in URL
 * @param key - Parameter key
 * @param value - Parameter value
 */
export function setQueryParam(key: string, value: string): void {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  url.searchParams.set(key, value)
  window.history.pushState({}, '', url.toString())
}

/**
 * Remove query parameter from URL
 * @param key - Parameter key
 */
export function removeQueryParam(key: string): void {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  url.searchParams.delete(key)
  window.history.pushState({}, '', url.toString())
}

/**
 * Copy text to clipboard
 * @param text - Text to copy
 * @returns True if successful
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy:', err)
    return false
  }
}

/**
 * Download a file
 * @param content - File content
 * @param filename - File name
 * @param type - MIME type (default: 'text/plain')
 */
export function downloadFile(
  content: string,
  filename: string,
  type: string = 'text/plain'
): void {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Check if device is mobile
 * @returns True if mobile device
 */
export function isMobile(): boolean {
  if (typeof window === 'undefined') return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  )
}

/**
 * Check if device is touch-enabled
 * @returns True if touch device
 */
export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0
}

/**
 * Check if dark mode is enabled
 * @returns True if dark mode
 */
export function isDarkMode(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

/**
 * Get scroll position
 * @returns Scroll position object
 */
export function getScrollPosition(): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 0, y: 0 }
  return {
    x: window.pageXOffset,
    y: window.pageYOffset
  }
}

/**
 * Scroll to element
 * @param element - Element to scroll to
 * @param options - Scroll options
 */
export function scrollToElement(
  element: HTMLElement | null,
  options: ScrollIntoViewOptions = { behavior: 'smooth' }
): void {
  if (element) {
    element.scrollIntoView(options)
  }
}

/**
 * Get element position relative to document
 * @param element - Element to get position of
 * @returns Position object
 */
export function getElementPosition(
  element: HTMLElement
): { top: number; left: number } {
  const rect = element.getBoundingClientRect()
  return {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX
  }
}

/**
 * Validate email format
 * @param email - Email to validate
 * @returns True if valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number format
 * @param phone - Phone to validate
 * @returns True if valid
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

/**
 * Validate ZIP code (US)
 * @param zip - ZIP code to validate
 * @returns True if valid
 */
export function isValidZipCode(zip: string): boolean {
  const zipRegex = /^\d{5}(-\d{4})?$/
  return zipRegex.test(zip)
}

/**
 * Validate URL format
 * @param url - URL to validate
 * @returns True if valid
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Get file extension from filename
 * @param filename - File name
 * @returns File extension
 */
export function getFileExtension(filename: string): string {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2)
}

/**
 * Get file name without extension
 * @param filename - File name
 * @returns File name without extension
 */
export function getFileNameWithoutExtension(filename: string): string {
  return filename.substring(0, filename.lastIndexOf('.')) || filename
}

/**
 * Check if string contains only numbers
 * @param str - String to check
 * @returns True if only numbers
 */
export function isNumeric(str: string): boolean {
  return /^\d+$/.test(str)
}

/**
 * Check if string contains only letters
 * @param str - String to check
 * @returns True if only letters
 */
export function isAlpha(str: string): boolean {
  return /^[A-Za-z]+$/.test(str)
}

/**
 * Check if string contains only letters and numbers
 * @param str - String to check
 * @returns True if alphanumeric
 */
export function isAlphanumeric(str: string): boolean {
  return /^[A-Za-z0-9]+$/.test(str)
}

/**
 * Mask a string (e.g., for credit cards, emails)
 * @param str - String to mask
 * @param visibleCount - Number of visible characters at the end
 * @param maskChar - Mask character (default: '*')
 * @returns Masked string
 */
export function maskString(
  str: string,
  visibleCount: number = 4,
  maskChar: string = '*'
): string {
  if (str.length <= visibleCount) return str
  const masked = maskChar.repeat(str.length - visibleCount)
  const visible = str.slice(-visibleCount)
  return masked + visible
}

/**
 * Mask email address
 * @param email - Email to mask
 * @returns Masked email
 */
export function maskEmail(email: string): string {
  const [localPart, domain] = email.split('@')
  const maskedLocal = maskString(localPart, 3)
  return `${maskedLocal}@${domain}`
}

/**
 * Get contrast color (black or white) based on background
 * @param hexColor - Hex color code (e.g., "#FF0000")
 * @returns Black or white hex code
 */
export function getContrastColor(hexColor: string): string {
  // Remove # if present
  const hex = hexColor.replace('#', '')
  
  // Convert to RGB
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  
  return luminance > 0.5 ? '#000000' : '#FFFFFF'
}

/**
 * Parse JSON safely
 * @param str - JSON string to parse
 * @param fallback - Fallback value if parsing fails
 * @returns Parsed object or fallback
 */
export function safeJsonParse<T>(str: string, fallback: T): T {
  try {
    return JSON.parse(str)
  } catch {
    return fallback
  }
}

/**
 * Stringify JSON safely
 * @param obj - Object to stringify
 * @param fallback - Fallback value if stringifying fails
 * @returns JSON string or fallback
 */
export function safeJsonStringify(obj: any, fallback: string = ''): string {
  try {
    return JSON.stringify(obj)
  } catch {
    return fallback
  }
}