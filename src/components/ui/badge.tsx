import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full'
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  onClick?: () => void
  className?: string
  title?: string
  removable?: boolean
  onRemove?: () => void
  href?: string
  target?: string
}

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  rounded = 'full',
  icon,
  iconPosition = 'left',
  onClick,
  className = '',
  title,
  removable = false,
  onRemove,
  href,
  target
}: BadgeProps) {
  // Variant styles
  const variantStyles = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-blue-100 text-blue-800',
    secondary: 'bg-purple-100 text-purple-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-cyan-100 text-cyan-800',
    outline: 'bg-transparent border border-gray-300 text-gray-700'
  }

  // Size styles
  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5'
  }

  // Rounded styles
  const roundedStyles = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full'
  }

  // Interactive styles
  const interactiveStyles = (onClick || href) 
    ? 'cursor-pointer hover:opacity-80 transition-opacity' 
    : ''

  const baseStyles = 'inline-flex items-center font-medium'
  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${roundedStyles[rounded]} ${interactiveStyles} ${className}`

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onRemove) {
      onRemove()
    }
  }

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.stopPropagation()
      onClick()
    }
  }

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className={`inline-flex ${size === 'sm' ? 'mr-1' : size === 'md' ? 'mr-1.5' : 'mr-2'}`}>
          {icon}
        </span>
      )}
      
      <span>{children}</span>
      
      {icon && iconPosition === 'right' && (
        <span className={`inline-flex ${size === 'sm' ? 'ml-1' : size === 'md' ? 'ml-1.5' : 'ml-2'}`}>
          {icon}
        </span>
      )}
      
      {removable && (
        <button
          onClick={handleRemove}
          className={`inline-flex ml-1.5 focus:outline-none ${
            size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base'
          } hover:text-gray-900 transition-colors`}
          aria-label="Remove"
          type="button"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </>
  )

  // If href is provided, render as link
  if (href) {
    return (
      <a
        href={href}
        target={target}
        className={combinedClassName}
        title={title}
        onClick={handleClick}
      >
        {content}
      </a>
    )
  }

  // If onClick is provided, render as button
  if (onClick) {
    return (
      <button
        type="button"
        className={combinedClassName}
        onClick={handleClick}
        title={title}
      >
        {content}
      </button>
    )
  }

  // Default: render as span
  return (
    <span className={combinedClassName} title={title}>
      {content}
    </span>
  )
}

// Dot badge component (for notification indicators)
export function DotBadge({
  variant = 'danger',
  size = 'md',
  className = '',
  pulse = false
}: {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  pulse?: boolean
}) {
  const sizeStyles = {
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3'
  }

  const variantStyles = {
    default: 'bg-gray-400',
    primary: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    danger: 'bg-red-500',
    info: 'bg-cyan-500'
  }

  return (
    <span
      className={`inline-block rounded-full ${sizeStyles[size]} ${variantStyles[variant]} ${
        pulse ? 'animate-pulse' : ''
      } ${className}`}
    />
  )
}

// Counter badge component
export function CounterBadge({
  count,
  max = 99,
  variant = 'danger',
  size = 'md',
  className = '',
  showZero = false
}: {
  count: number
  max?: number
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showZero?: boolean
}) {
  if (!showZero && count === 0) {
    return null
  }

  const sizeStyles = {
    sm: 'min-w-[1.25rem] h-5 text-xs px-1',
    md: 'min-w-[1.5rem] h-6 text-sm px-1.5',
    lg: 'min-w-[1.75rem] h-7 text-base px-2'
  }

  const variantStyles = {
    default: 'bg-gray-200 text-gray-800',
    primary: 'bg-blue-500 text-white',
    success: 'bg-green-500 text-white',
    warning: 'bg-yellow-500 text-white',
    danger: 'bg-red-500 text-white',
    info: 'bg-cyan-500 text-white'
  }

  const displayCount = count > max ? `${max}+` : count.toString()

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-medium ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {displayCount}
    </span>
  )
}

// Status badge component
export function StatusBadge({
  status,
  customLabels,
  className = ''
}: {
  status: 'active' | 'inactive' | 'pending' | 'blocked' | 'deleted' | 'completed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'
  customLabels?: Record<string, string>
  className?: string
}) {
  const statusConfig: Record<string, { variant: BadgeProps['variant']; label: string }> = {
    active: { variant: 'success', label: 'Active' },
    inactive: { variant: 'default', label: 'Inactive' },
    pending: { variant: 'warning', label: 'Pending' },
    blocked: { variant: 'danger', label: 'Blocked' },
    deleted: { variant: 'danger', label: 'Deleted' },
    completed: { variant: 'success', label: 'Completed' },
    processing: { variant: 'primary', label: 'Processing' },
    shipped: { variant: 'info', label: 'Shipped' },
    delivered: { variant: 'success', label: 'Delivered' },
    cancelled: { variant: 'danger', label: 'Cancelled' },
    refunded: { variant: 'warning', label: 'Refunded' }
  }

  const config = statusConfig[status] || { variant: 'default', label: status }
  const label = customLabels?.[status] || config.label

  return (
    <Badge variant={config.variant} size="sm" className={className}>
      {label}
    </Badge>
  )
}

// Export all badge variants
export const BadgeVariants = {
  Default: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="default" {...props} />,
  Primary: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="primary" {...props} />,
  Secondary: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="secondary" {...props} />,
  Success: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="success" {...props} />,
  Warning: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="warning" {...props} />,
  Danger: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="danger" {...props} />,
  Info: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="info" {...props} />,
  Outline: (props: Omit<BadgeProps, 'variant'>) => <Badge variant="outline" {...props} />
}