'use client'

import { useState, useEffect } from 'react'

interface FilterOption {
  id: string
  label: string
  count?: number
}

interface FilterCategory {
  id: string
  name: string
  type: 'checkbox' | 'radio' | 'range' | 'color' | 'size'
  options: FilterOption[]
}

interface PriceRange {
  min: number
  max: number
}

interface ProductFilterProps {
  categories?: FilterCategory[]
  onFilterChange?: (filters: Record<string, any>) => void
  initialFilters?: Record<string, any>
  className?: string
  showSearch?: boolean
  showReset?: boolean
  onReset?: () => void
  loading?: boolean
  compact?: boolean
}

export default function ProductFilter({
  categories: externalCategories,
  onFilterChange,
  initialFilters = {},
  className = '',
  showSearch = true,
  showReset = true,
  onReset,
  loading = false,
  compact = false
}: ProductFilterProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilters, setSelectedFilters] = useState<Record<string, any>>(initialFilters)
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})
  const [priceRange, setPriceRange] = useState<PriceRange>({ min: 0, max: 1000 })
  const [tempPriceRange, setTempPriceRange] = useState<PriceRange>({ min: 0, max: 1000 })

  // Mock categories if none provided
  const categories: FilterCategory[] = externalCategories || [
    {
      id: 'category',
      name: 'Category',
      type: 'checkbox',
      options: [
        { id: 'electronics', label: 'Electronics', count: 45 },
        { id: 'clothing', label: 'Clothing', count: 32 },
        { id: 'home', label: 'Home & Garden', count: 28 },
        { id: 'sports', label: 'Sports', count: 19 },
        { id: 'books', label: 'Books', count: 56 },
        { id: 'toys', label: 'Toys', count: 23 }
      ]
    },
    {
      id: 'brand',
      name: 'Brand',
      type: 'checkbox',
      options: [
        { id: 'nike', label: 'Nike', count: 12 },
        { id: 'adidas', label: 'Adidas', count: 10 },
        { id: 'apple', label: 'Apple', count: 8 },
        { id: 'samsung', label: 'Samsung', count: 7 },
        { id: 'sony', label: 'Sony', count: 5 }
      ]
    },
    {
      id: 'size',
      name: 'Size',
      type: 'size',
      options: [
        { id: 'xs', label: 'XS' },
        { id: 's', label: 'S' },
        { id: 'm', label: 'M' },
        { id: 'l', label: 'L' },
        { id: 'xl', label: 'XL' },
        { id: 'xxl', label: 'XXL' }
      ]
    },
    {
      id: 'color',
      name: 'Color',
      type: 'color',
      options: [
        { id: 'black', label: 'Black' },
        { id: 'white', label: 'White' },
        { id: 'red', label: 'Red' },
        { id: 'blue', label: 'Blue' },
        { id: 'green', label: 'Green' },
        { id: 'yellow', label: 'Yellow' }
      ]
    },
    {
      id: 'price',
      name: 'Price Range',
      type: 'range',
      options: []
    },
    {
      id: 'rating',
      name: 'Rating',
      type: 'radio',
      options: [
        { id: '4up', label: '4★ & above' },
        { id: '3up', label: '3★ & above' },
        { id: '2up', label: '2★ & above' },
        { id: '1up', label: '1★ & above' }
      ]
    },
    {
      id: 'availability',
      name: 'Availability',
      type: 'checkbox',
      options: [
        { id: 'inStock', label: 'In Stock' },
        { id: 'outOfStock', label: 'Out of Stock' },
        { id: 'preOrder', label: 'Pre-Order' }
      ]
    }
  ]

  useEffect(() => {
    // Initialize expanded categories
    const initialExpanded: Record<string, boolean> = {}
    categories.forEach(cat => {
      initialExpanded[cat.id] = true
    })
    setExpandedCategories(initialExpanded)

    // Set initial price range from filters if available
    if (initialFilters.priceMin !== undefined && initialFilters.priceMax !== undefined) {
      setPriceRange({ min: initialFilters.priceMin, max: initialFilters.priceMax })
      setTempPriceRange({ min: initialFilters.priceMin, max: initialFilters.priceMax })
    }
  }, [])

  useEffect(() => {
    if (onFilterChange) {
      onFilterChange(selectedFilters)
    }
  }, [selectedFilters])

  const handleCheckboxChange = (categoryId: string, optionId: string, checked: boolean) => {
    setSelectedFilters(prev => {
      const current = prev[categoryId] || []
      const updated = checked 
        ? [...current, optionId]
        : current.filter((id: string) => id !== optionId)
      
      return {
        ...prev,
        [categoryId]: updated.length > 0 ? updated : undefined
      }
    })
  }

  const handleRadioChange = (categoryId: string, optionId: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [categoryId]: optionId
    }))
  }

  const handlePriceChange = (type: 'min' | 'max', value: number) => {
    setTempPriceRange(prev => ({
      ...prev,
      [type]: value
    }))
  }

  const applyPriceRange = () => {
    setPriceRange(tempPriceRange)
    setSelectedFilters(prev => ({
      ...prev,
      priceMin: tempPriceRange.min,
      priceMax: tempPriceRange.max
    }))
  }

  const handleColorSelect = (categoryId: string, color: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [categoryId]: color
    }))
  }

  const handleSizeSelect = (categoryId: string, size: string) => {
    setSelectedFilters(prev => {
      const current = prev[categoryId] || []
      const updated = current.includes(size)
        ? current.filter((s: string) => s !== size)
        : [...current, size]
      
      return {
        ...prev,
        [categoryId]: updated.length > 0 ? updated : undefined
      }
    })
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    setSelectedFilters(prev => ({
      ...prev,
      search: e.target.value
    }))
  }

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }))
  }

  const resetFilters = () => {
    setSelectedFilters({})
    setSearchTerm('')
    setPriceRange({ min: 0, max: 1000 })
    setTempPriceRange({ min: 0, max: 1000 })
    if (onReset) {
      onReset()
    }
  }

  const getSelectedCount = () => {
    return Object.keys(selectedFilters).filter(key => 
      selectedFilters[key] !== undefined && 
      selectedFilters[key] !== '' &&
      (Array.isArray(selectedFilters[key]) ? selectedFilters[key].length > 0 : true)
    ).length
  }

  const selectedCount = getSelectedCount()

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border p-4 ${className}`}>
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-200 rounded"></div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-5 bg-gray-200 rounded w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg border ${className}`}>
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">Filters</h3>
          {selectedCount > 0 && (
            <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded">
              {selectedCount} active
            </span>
          )}
        </div>

        {/* Search */}
        {showSearch && (
          <div className="mt-3">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search products..."
                className="w-full border rounded-lg pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <svg
                className="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Filter Categories */}
      <div className="p-4 space-y-4 max-h-[600px] overflow-y-auto">
        {categories.map((category) => (
          <div key={category.id} className="border-b last:border-0 pb-4 last:pb-0">
            {/* Category Header */}
            <button
              onClick={() => toggleCategory(category.id)}
              className="flex items-center justify-between w-full text-left font-medium mb-2 hover:text-blue-600"
            >
              <span>{category.name}</span>
              <svg
                className={`w-4 h-4 transition-transform ${
                  expandedCategories[category.id] ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Category Options */}
            {expandedCategories[category.id] && (
              <div className="space-y-2 mt-2">
                {/* Checkbox Type */}
                {category.type === 'checkbox' && category.options.map((option) => (
                  <label key={option.id} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedFilters[category.id]?.includes(option.id) || false}
                        onChange={(e) => handleCheckboxChange(category.id, option.id, e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-blue-600">
                        {option.label}
                      </span>
                    </div>
                    {option.count !== undefined && (
                      <span className="text-xs text-gray-400">({option.count})</span>
                    )}
                  </label>
                ))}

                {/* Radio Type */}
                {category.type === 'radio' && category.options.map((option) => (
                  <label key={option.id} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name={category.id}
                        value={option.id}
                        checked={selectedFilters[category.id] === option.id}
                        onChange={() => handleRadioChange(category.id, option.id)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-blue-600">
                        {option.label}
                      </span>
                    </div>
                  </label>
                ))}

                {/* Color Type */}
                {category.type === 'color' && (
                  <div className="grid grid-cols-4 gap-2">
                    {category.options.map((option) => {
                      const colorMap: Record<string, string> = {
                        black: 'bg-black',
                        white: 'bg-white border',
                        red: 'bg-red-500',
                        blue: 'bg-blue-500',
                        green: 'bg-green-500',
                        yellow: 'bg-yellow-500',
                        purple: 'bg-purple-500',
                        pink: 'bg-pink-500',
                        gray: 'bg-gray-500'
                      }
                      const isSelected = selectedFilters[category.id] === option.id
                      
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleColorSelect(category.id, option.id)}
                          className={`w-8 h-8 rounded-full ${colorMap[option.id] || 'bg-gray-200'} ${
                            isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
                          }`}
                          title={option.label}
                        />
                      )
                    })}
                  </div>
                )}

                {/* Size Type */}
                {category.type === 'size' && (
                  <div className="grid grid-cols-3 gap-2">
                    {category.options.map((option) => {
                      const isSelected = selectedFilters[category.id]?.includes(option.id)
                      
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleSizeSelect(category.id, option.id)}
                          className={`px-3 py-1.5 text-sm border rounded transition-colors ${
                            isSelected
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          {option.label}
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Range Type (Price) */}
                {category.type === 'range' && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1">
                        <label className="block text-xs text-gray-500 mb-1">Min ($)</label>
                        <input
                          type="number"
                          value={tempPriceRange.min}
                          onChange={(e) => handlePriceChange('min', parseInt(e.target.value) || 0)}
                          className="w-full border rounded px-2 py-1 text-sm"
                          min={0}
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs text-gray-500 mb-1">Max ($)</label>
                        <input
                          type="number"
                          value={tempPriceRange.max}
                          onChange={(e) => handlePriceChange('max', parseInt(e.target.value) || 0)}
                          className="w-full border rounded px-2 py-1 text-sm"
                          min={tempPriceRange.min}
                        />
                      </div>
                    </div>
                    
                    {/* Price Slider (simplified) */}
                    <div className="px-1">
                      <input
                        type="range"
                        min="0"
                        max="1000"
                        value={tempPriceRange.max}
                        onChange={(e) => handlePriceChange('max', parseInt(e.target.value))}
                        className="w-full"
                      />
                    </div>

                    <button
                      onClick={applyPriceRange}
                      className="w-full bg-gray-100 text-gray-700 py-1.5 rounded text-sm hover:bg-gray-200 transition-colors"
                    >
                      Apply Price
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      {showReset && (
        <div className="p-4 border-t">
          <button
            onClick={resetFilters}
            disabled={selectedCount === 0}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Reset All Filters</span>
          </button>
        </div>
      )}

      {/* Compact View Indicator */}
      {compact && selectedCount > 0 && (
        <div className="p-2 bg-blue-50 text-blue-600 text-xs text-center">
          {selectedCount} filter{selectedCount !== 1 ? 's' : ''} applied
        </div>
      )}
    </div>
  )
}