'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface StatCard {
  id: string
  title: string
  value: number | string
  change: number
  changeLabel?: string
  icon: React.ReactNode
  color: 'blue' | 'green' | 'purple' | 'yellow' | 'red' | 'indigo'
  link?: string
  format?: 'currency' | 'number' | 'percentage'
}

interface StatsCardsProps {
  title?: string
  cards?: StatCard[]
  loading?: boolean
  className?: string
  columns?: 2 | 3 | 4 | 5
  onCardClick?: (cardId: string) => void
}

export default function StatsCards({
  title,
  cards: externalCards,
  loading: externalLoading = false,
  className = '',
  columns = 4,
  onCardClick
}: StatsCardsProps) {
  const [cards, setCards] = useState<StatCard[]>([])
  const [loading, setLoading] = useState(externalLoading)

  useEffect(() => {
    if (externalCards) {
      setCards(externalCards)
      setLoading(false)
    } else {
      fetchStats()
    }
  }, [externalCards])

  const fetchStats = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      const mockCards: StatCard[] = [
        {
          id: '1',
          title: 'Total Revenue',
          value: 245890.50,
          change: 12.5,
          changeLabel: 'vs last month',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          color: 'green',
          link: '/dashboard/analytics',
          format: 'currency'
        },
        {
          id: '2',
          title: 'Total Orders',
          value: 1247,
          change: 8.2,
          changeLabel: 'vs last month',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          ),
          color: 'blue',
          link: '/dashboard/orders',
          format: 'number'
        },
        {
          id: '3',
          title: 'Total Customers',
          value: 3456,
          change: 15.3,
          changeLabel: 'vs last month',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ),
          color: 'purple',
          link: '/dashboard/customers',
          format: 'number'
        },
        {
          id: '4',
          title: 'Conversion Rate',
          value: 3.6,
          change: -0.8,
          changeLabel: 'vs last month',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          ),
          color: 'yellow',
          link: '/dashboard/analytics',
          format: 'percentage'
        },
        {
          id: '5',
          title: 'Avg. Order Value',
          value: 197.25,
          change: 5.2,
          changeLabel: 'vs last month',
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          ),
          color: 'indigo',
          format: 'currency'
        }
      ]

      setCards(mockCards)
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatValue = (card: StatCard) => {
    if (typeof card.value === 'string') return card.value

    switch (card.format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        }).format(card.value)
      case 'percentage':
        return `${card.value}%`
      default:
        return new Intl.NumberFormat('en-US').format(card.value)
    }
  }

  const getColorClasses = (color: StatCard['color']) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        text: 'text-blue-600',
        icon: 'text-blue-600',
        border: 'border-blue-100',
        hover: 'hover:border-blue-200'
      },
      green: {
        bg: 'bg-green-50',
        text: 'text-green-600',
        icon: 'text-green-600',
        border: 'border-green-100',
        hover: 'hover:border-green-200'
      },
      purple: {
        bg: 'bg-purple-50',
        text: 'text-purple-600',
        icon: 'text-purple-600',
        border: 'border-purple-100',
        hover: 'hover:border-purple-200'
      },
      yellow: {
        bg: 'bg-yellow-50',
        text: 'text-yellow-600',
        icon: 'text-yellow-600',
        border: 'border-yellow-100',
        hover: 'hover:border-yellow-200'
      },
      red: {
        bg: 'bg-red-50',
        text: 'text-red-600',
        icon: 'text-red-600',
        border: 'border-red-100',
        hover: 'hover:border-red-200'
      },
      indigo: {
        bg: 'bg-indigo-50',
        text: 'text-indigo-600',
        icon: 'text-indigo-600',
        border: 'border-indigo-100',
        hover: 'hover:border-indigo-200'
      }
    }
    return colors[color]
  }

  const getGridCols = () => {
    switch (columns) {
      case 2: return 'grid-cols-1 sm:grid-cols-2'
      case 3: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      case 4: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      case 5: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
      default: return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
    }
  }

  const handleCardClick = (card: StatCard) => {
    if (onCardClick) {
      onCardClick(card.id)
    } else if (card.link) {
      window.location.href = card.link
    }
  }

  if (loading) {
    return (
      <div className={className}>
        {title && (
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4 animate-pulse"></div>
        )}
        <div className={`grid ${getGridCols()} gap-4`}>
          {[...Array(columns)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg border p-6 animate-pulse">
              <div className="flex items-start justify-between">
                <div className="space-y-3 flex-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
                <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      {title && (
        <h2 className="text-lg font-semibold mb-4">{title}</h2>
      )}
      
      <div className={`grid ${getGridCols()} gap-4`}>
        {cards.map((card) => {
          const colors = getColorClasses(card.color)
          const formattedValue = formatValue(card)
          const isPositive = card.change > 0
          
          const CardWrapper = card.link || onCardClick ? 'button' : 'div'
          
          return (
            <CardWrapper
              key={card.id}
              onClick={() => handleCardClick(card)}
              className={`bg-white rounded-lg border p-6 transition-all ${colors.border} ${colors.hover} ${
                (card.link || onCardClick) ? 'cursor-pointer hover:shadow-md' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{card.title}</p>
                  <p className={`text-2xl font-bold ${colors.text}`}>
                    {formattedValue}
                  </p>
                  
                  {/* Change Indicator */}
                  <div className="flex items-center mt-2">
                    <span className={`inline-flex items-center text-xs font-medium ${
                      isPositive ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {isPositive ? (
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                      ) : (
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      )}
                      {Math.abs(card.change)}%
                    </span>
                    {card.changeLabel && (
                      <span className="text-xs text-gray-500 ml-2">
                        {card.changeLabel}
                      </span>
                    )}
                  </div>
                </div>

                {/* Icon */}
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center ${colors.icon}`}>
                  {card.icon}
                </div>
              </div>

              {/* Progress bar for certain metrics (optional) */}
              {card.id === '4' && (
                <div className="mt-4">
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-500 rounded-full"
                      style={{ width: '68%' }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Target: 5%</span>
                    <span>68% of goal</span>
                  </div>
                </div>
              )}
            </CardWrapper>
          )
        })}
      </div>
    </div>
  )
}