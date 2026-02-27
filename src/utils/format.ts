/**
 * Format a number as currency
 * @param amount - The amount to format
 * @param currency - The currency code (default: 'USD')
 * @param locale - The locale (default: 'en-US')
 * @returns Formatted currency string
 */
export function formatCurrency(
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

/**
 * Format a number with commas
 * @param num - The number to format
 * @param locale - The locale (default: 'en-US')
 * @returns Formatted number string
 */
export function formatNumber(
  num: number,
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale).format(num)
}

/**
 * Format a number as percentage
 * @param num - The number to format (0.1 = 10%)
 * @param decimals - Number of decimal places (default: 1)
 * @param locale - The locale (default: 'en-US')
 * @returns Formatted percentage string
 */
export function formatPercentage(
  num: number,
  decimals: number = 1,
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(num)
}

/**
 * Format a date
 * @param date - The date to format (Date object or string)
 * @param format - The format style (default: 'medium')
 * @param locale - The locale (default: 'en-US')
 * @returns Formatted date string
 */
export function formatDate(
  date: Date | string | number,
  format: 'full' | 'long' | 'medium' | 'short' = 'medium',
  locale: string = 'en-US'
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
  
  const options: Intl.DateTimeFormatOptions = {
    dateStyle: format
  }
  
  return new Intl.DateTimeFormat(locale, options).format(d)
}

/**
 * Format a time
 * @param date - The date to format (Date object or string)
 * @param format - The time format (default: 'short')
 * @param locale - The locale (default: 'en-US')
 * @returns Formatted time string
 */
export function formatTime(
  date: Date | string | number,
  format: 'full' | 'long' | 'medium' | 'short' = 'short',
  locale: string = 'en-US'
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
  
  const options: Intl.DateTimeFormatOptions = {
    timeStyle: format
  }
  
  return new Intl.DateTimeFormat(locale, options).format(d)
}

/**
 * Format a date and time
 * @param date - The date to format (Date object or string)
 * @param dateFormat - The date format (default: 'medium')
 * @param timeFormat - The time format (default: 'short')
 * @param locale - The locale (default: 'en-US')
 * @returns Formatted date and time string
 */
export function formatDateTime(
  date: Date | string | number,
  dateFormat: 'full' | 'long' | 'medium' | 'short' = 'medium',
  timeFormat: 'full' | 'long' | 'medium' | 'short' = 'short',
  locale: string = 'en-US'
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
  
  const options: Intl.DateTimeFormatOptions = {
    dateStyle: dateFormat,
    timeStyle: timeFormat
  }
  
  return new Intl.DateTimeFormat(locale, options).format(d)
}

/**
 * Format a relative time (e.g., "2 hours ago")
 * @param date - The date to format (Date object or string)
 * @param locale - The locale (default: 'en-US')
 * @returns Relative time string
 */
export function formatRelativeTime(
  date: Date | string | number,
  locale: string = 'en-US'
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000)
  
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  
  if (diffInSeconds < 60) {
    return rtf.format(-diffInSeconds, 'second')
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60)
  if (diffInMinutes < 60) {
    return rtf.format(-diffInMinutes, 'minute')
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60)
  if (diffInHours < 24) {
    return rtf.format(-diffInHours, 'hour')
  }
  
  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays < 30) {
    return rtf.format(-diffInDays, 'day')
  }
  
  const diffInMonths = Math.floor(diffInDays / 30)
  if (diffInMonths < 12) {
    return rtf.format(-diffInMonths, 'month')
  }
  
  const diffInYears = Math.floor(diffInMonths / 12)
  return rtf.format(-diffInYears, 'year')
}

/**
 * Format file size in bytes to human readable string
 * @param bytes - Size in bytes
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted file size string
 */
export function formatFileSize(
  bytes: number,
  decimals: number = 2
): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`
}

/**
 * Format a phone number
 * @param phone - The phone number string
 * @param country - Country code (default: 'US')
 * @returns Formatted phone number
 */
export function formatPhoneNumber(
  phone: string,
  country: string = 'US'
): string {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '')
  
  // Format based on country
  switch (country) {
    case 'US':
      if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
      } else if (cleaned.length === 11 && cleaned.startsWith('1')) {
        return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`
      }
      break
    case 'GB':
      if (cleaned.length === 10) {
        return `0${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`
      }
      break
  }
  
  return phone
}

/**
 * Format a credit card number
 * @param cardNumber - The card number string
 * @param mask - Whether to mask the number (default: false)
 * @returns Formatted card number
 */
export function formatCardNumber(
  cardNumber: string,
  mask: boolean = false
): string {
  const cleaned = cardNumber.replace(/\D/g, '')
  const groups = cleaned.match(/.{1,4}/g) || []
  
  if (mask && cleaned.length > 4) {
    const lastFour = cleaned.slice(-4)
    const masked = '•'.repeat(cleaned.length - 4)
    return `${masked.match(/.{1,4}/g)?.join(' ') || ''} ${lastFour}`.trim()
  }
  
  return groups.join(' ')
}

/**
 * Format a number as ordinal (1st, 2nd, 3rd, etc.)
 * @param n - The number to format
 * @returns Ordinal string
 */
export function formatOrdinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}

/**
 * Format a number with K/M/B suffix (e.g., 1.5K, 2.3M)
 * @param n - The number to format
 * @param decimals - Number of decimal places (default: 1)
 * @returns Compact number string
 */
export function formatCompactNumber(
  n: number,
  decimals: number = 1
): string {
  if (n < 1000) return n.toString()
  
  const units = ['', 'K', 'M', 'B', 'T']
  const i = Math.floor(Math.log(n) / Math.log(1000))
  
  return `${(n / Math.pow(1000, i)).toFixed(decimals)}${units[i]}`
}

/**
 * Format a duration in seconds to human readable string
 * @param seconds - Duration in seconds
 * @param format - Format type ('full', 'short', 'minimal')
 * @returns Formatted duration string
 */
export function formatDuration(
  seconds: number,
  format: 'full' | 'short' | 'minimal' = 'full'
): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  
  const parts = []
  
  if (format === 'full') {
    if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`)
    if (minutes > 0) parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`)
    if (secs > 0) parts.push(`${secs} ${secs === 1 ? 'second' : 'seconds'}`)
    return parts.join(' ')
  }
  
  if (format === 'short') {
    if (hours > 0) parts.push(`${hours}h`)
    if (minutes > 0) parts.push(`${minutes}m`)
    if (secs > 0) parts.push(`${secs}s`)
    return parts.join(' ')
  }
  
  // minimal format
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

/**
 * Format a list of items with commas and conjunctions
 * @param items - Array of strings to format
 * @param conjunction - The conjunction to use (default: 'and')
 * @returns Formatted list string
 */
export function formatList(
  items: string[],
  conjunction: string = 'and'
): string {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]
  if (items.length === 2) return `${items[0]} ${conjunction} ${items[1]}`
  
  const last = items[items.length - 1]
  const rest = items.slice(0, -1).join(', ')
  return `${rest}, ${conjunction} ${last}`
}

/**
 * Format a name (e.g., "John Doe" -> "J. Doe")
 * @param firstName - First name
 * @param lastName - Last name
 * @param options - Formatting options
 * @returns Formatted name
 */
export function formatName(
  firstName: string,
  lastName: string,
  options: {
    firstNameInitial?: boolean
    lastNameInitial?: boolean
    reverse?: boolean
  } = {}
): string {
  const {
    firstNameInitial = false,
    lastNameInitial = false,
    reverse = false
  } = options
  
  let first = firstName
  let last = lastName
  
  if (firstNameInitial) {
    first = firstName.charAt(0).toUpperCase() + '.'
  }
  
  if (lastNameInitial) {
    last = lastName.charAt(0).toUpperCase() + '.'
  }
  
  if (reverse) {
    return `${last} ${first}`.trim()
  }
  
  return `${first} ${last}`.trim()
}

/**
 * Format a number as currency in compact form (e.g., $1.2K)
 * @param amount - The amount to format
 * @param currency - The currency code (default: 'USD')
 * @returns Compact currency string
 */
export function formatCompactCurrency(
  amount: number,
  currency: string = 'USD'
): string {
  const symbol = getCurrencySymbol(currency)
  const compact = formatCompactNumber(amount)
  
  return `${symbol}${compact}`
}

/**
 * Get currency symbol
 * @param currency - Currency code (default: 'USD')
 * @returns Currency symbol
 */
export function getCurrencySymbol(currency: string = 'USD'): string {
  return (0)
    .toLocaleString('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })
    .replace(/\d/g, '')
    .trim()
}

/**
 * Format a number as distance (e.g., 5.2 km)
 * @param distance - Distance in meters
 * @param unit - Unit system ('metric' or 'imperial')
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted distance string
 */
export function formatDistance(
  distance: number,
  unit: 'metric' | 'imperial' = 'metric',
  decimals: number = 1
): string {
  if (unit === 'metric') {
    if (distance < 1000) {
      return `${distance.toFixed(0)} m`
    }
    return `${(distance / 1000).toFixed(decimals)} km`
  } else {
    const miles = distance / 1609.344
    if (miles < 0.1) {
      return `${(distance / 0.3048).toFixed(0)} ft`
    }
    return `${miles.toFixed(decimals)} mi`
  }
}

/**
 * Format a number as temperature
 * @param temp - Temperature in Celsius
 * @param unit - Unit ('c' or 'f')
 * @returns Formatted temperature string
 */
export function formatTemperature(
  temp: number,
  unit: 'c' | 'f' = 'c'
): string {
  if (unit === 'f') {
    temp = (temp * 9/5) + 32
  }
  
  return `${Math.round(temp)}°${unit.toUpperCase()}`
}

/**
 * Format a number as a percentage change with arrow
 * @param change - Percentage change
 * @param options - Formatting options
 * @returns Formatted change string with arrow
 */
export function formatChange(
  change: number,
  options: {
    showSign?: boolean
    showArrow?: boolean
    parentheses?: boolean
    decimals?: number
  } = {}
): string {
  const {
    showSign = true,
    showArrow = true,
    parentheses = false,
    decimals = 1
  } = options
  
  const sign = change > 0 ? '+' : ''
  const arrow = change > 0 ? '↑' : change < 0 ? '↓' : '→'
  const value = `${sign}${change.toFixed(decimals)}%`
  
  let result = value
  if (showArrow) result = `${arrow} ${result}`
  if (parentheses) result = `(${result})`
  
  return result
}

/**
 * Format a number with units (e.g., 5px, 2rem)
 * @param value - The numeric value
 * @param unit - The unit to append
 * @returns Formatted string with unit
 */
export function formatWithUnit(
  value: number,
  unit: string
): string {
  return `${value}${unit}`
}

/**
 * Format a number as a rating with stars
 * @param rating - Rating value (0-5)
 * @param maxRating - Maximum rating (default: 5)
 * @param options - Formatting options
 * @returns Formatted rating string
 */
export function formatRating(
  rating: number,
  maxRating: number = 5,
  options: {
    showValue?: boolean
    showMax?: boolean
    decimals?: number
  } = {}
): string {
  const {
    showValue = true,
    showMax = false,
    decimals = 1
  } = options
  
  const stars = '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '')
  const empty = '☆'.repeat(maxRating - Math.ceil(rating))
  
  let result = stars + empty
  
  if (showValue) {
    result += ` ${rating.toFixed(decimals)}`
    if (showMax) result += `/${maxRating}`
  }
  
  return result
}