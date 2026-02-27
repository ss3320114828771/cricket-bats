import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hoverable?: boolean
  padded?: boolean
}

interface CardHeaderProps {
  children: React.ReactNode
  className?: string
  title?: string
  subtitle?: string
  action?: React.ReactNode
}

interface CardBodyProps {
  children: React.ReactNode
  className?: string
}

interface CardFooterProps {
  children: React.ReactNode
  className?: string
  divider?: boolean
}

export default function Card({
  children,
  className = '',
  onClick,
  hoverable = false,
  padded = true
}: CardProps) {
  const baseStyles = 'bg-white border border-gray-200 rounded-lg overflow-hidden'
  const hoverStyles = hoverable ? 'transition-shadow hover:shadow-md cursor-pointer' : ''
  const paddingStyles = padded ? 'p-6' : ''
  
  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${paddingStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  children,
  className = '',
  title,
  subtitle,
  action
}: CardHeaderProps) {
  return (
    <div className={`border-b border-gray-200 pb-4 mb-4 ${className}`}>
      {children ? (
        children
      ) : (
        <div className="flex items-center justify-between">
          <div>
            {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
            {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
    </div>
  )
}

export function CardBody({
  children,
  className = ''
}: CardBodyProps) {
  return (
    <div className={className}>
      {children}
    </div>
  )
}

export function CardFooter({
  children,
  className = '',
  divider = true
}: CardFooterProps) {
  return (
    <div className={`${divider ? 'border-t border-gray-200 pt-4 mt-4' : ''} ${className}`}>
      {children}
    </div>
  )
}

// Image card variant
export function ImageCard({
  image,
  title,
  description,
  onClick,
  className = ''
}: {
  image: string
  title: string
  description?: string
  onClick?: () => void
  className?: string
}) {
  return (
    <Card onClick={onClick} hoverable className={className}>
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
    </Card>
  )
}

// Product card variant
export function ProductCard({
  image,
  name,
  price,
  originalPrice,
  rating,
  reviewCount,
  onClick,
  className = ''
}: {
  image: string
  name: string
  price: number
  originalPrice?: number
  rating?: number
  reviewCount?: number
  onClick?: () => void
  className?: string
}) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  return (
    <Card onClick={onClick} hoverable className={className}>
      <div className="aspect-square w-full overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{name}</h3>
        
        {rating && (
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            {reviewCount && (
              <span className="text-xs text-gray-500 ml-2">({reviewCount})</span>
            )}
          </div>
        )}

        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(price)}
          </span>
          {originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatCurrency(originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}

// Stats card variant
export function StatsCard({
  title,
  value,
  icon,
  change,
  changeLabel,
  className = ''
}: {
  title: string
  value: string | number
  icon?: React.ReactNode
  change?: number
  changeLabel?: string
  className?: string
}) {
  const isPositive = change && change > 0

  return (
    <Card padded={false} className={className}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          {icon && <div className="text-gray-400">{icon}</div>}
        </div>
        <div className="text-2xl font-bold text-gray-900 mb-2">{value}</div>
        
        {change !== undefined && (
          <div className="flex items-center text-sm">
            <span className={`font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '+' : ''}{change}%
            </span>
            {changeLabel && <span className="text-gray-500 ml-2">{changeLabel}</span>}
          </div>
        )}
      </div>
    </Card>
  )
}