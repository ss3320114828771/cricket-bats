'use client'

import { useState, useEffect } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue
    }

    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      
      // Save state
      setStoredValue(valueToStore)
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }

  // Listen for changes in other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue))
        } catch (error) {
          console.error('Error parsing storage change:', error)
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [key])

  return [storedValue, setValue] as const
}

// Simplified hook for boolean values
export function useLocalStorageBoolean(key: string, initialValue: boolean = false) {
  const [value, setValue] = useLocalStorage<boolean>(key, initialValue)
  return [value, setValue] as const
}

// Hook for storing objects
export function useLocalStorageObject<T extends object>(key: string, initialValue: T = {} as T) {
  const [value, setValue] = useLocalStorage<T>(key, initialValue)
  
  const updateValue = (newValue: Partial<T>) => {
    setValue(prev => ({ ...prev, ...newValue }))
  }
  
  return [value, updateValue, setValue] as const
}

// Hook for storing arrays
export function useLocalStorageArray<T>(key: string, initialValue: T[] = []) {
  const [value, setValue] = useLocalStorage<T[]>(key, initialValue)
  
  const addItem = (item: T) => {
    setValue(prev => [...prev, item])
  }
  
  const removeItem = (index: number) => {
    setValue(prev => prev.filter((_, i) => i !== index))
  }
  
  const updateItem = (index: number, item: T) => {
    setValue(prev => prev.map((oldItem, i) => i === index ? item : oldItem))
  }
  
  const clearItems = () => {
    setValue([])
  }
  
  return {
    value,
    setValue,
    addItem,
    removeItem,
    updateItem,
    clearItems
  }
}

// Hook for storing numbers
export function useLocalStorageNumber(key: string, initialValue: number = 0) {
  const [value, setValue] = useLocalStorage<number>(key, initialValue)
  
  const increment = (amount: number = 1) => {
    setValue(prev => prev + amount)
  }
  
  const decrement = (amount: number = 1) => {
    setValue(prev => Math.max(prev - amount, 0))
  }
  
  return [value, setValue, { increment, decrement }] as const
}

// Hook for storing strings
export function useLocalStorageString(key: string, initialValue: string = '') {
  const [value, setValue] = useLocalStorage<string>(key, initialValue)
  return [value, setValue] as const
}

// Hook for storing with expiration
export function useLocalStorageWithExpiry<T>(key: string, initialValue: T, expiryMs: number) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue
    }

    try {
      const item = window.localStorage.getItem(key)
      if (!item) return initialValue
      
      const parsed = JSON.parse(item)
      const now = new Date().getTime()
      
      if (parsed.expiry && now > parsed.expiry) {
        window.localStorage.removeItem(key)
        return initialValue
      }
      
      return parsed.value
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return initialValue
    }
  })

  const setValueWithExpiry = (newValue: T) => {
    try {
      const expiry = new Date().getTime() + expiryMs
      const item = { value: newValue, expiry }
      
      window.localStorage.setItem(key, JSON.stringify(item))
      setValue(newValue)
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }

  return [value, setValueWithExpiry] as const
}

// Hook for managing multiple localStorage items
export function useLocalStorageManager() {
  const getAll = () => {
    if (typeof window === 'undefined') return {}
    
    const items: Record<string, any> = {}
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i)
      if (key) {
        try {
          items[key] = JSON.parse(window.localStorage.getItem(key) || 'null')
        } catch {
          items[key] = window.localStorage.getItem(key)
        }
      }
    }
    return items
  }

  const removeItem = (key: string) => {
    if (typeof window === 'undefined') return
    window.localStorage.removeItem(key)
  }

  const clearAll = () => {
    if (typeof window === 'undefined') return
    window.localStorage.clear()
  }

  const hasItem = (key: string) => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(key) !== null
  }

  const getItemSize = (key: string) => {
    if (typeof window === 'undefined') return 0
    const item = window.localStorage.getItem(key)
    return item ? new Blob([item]).size : 0
  }

  return {
    getAll,
    removeItem,
    clearAll,
    hasItem,
    getItemSize
  }
}

// Hook for form data persistence
export function useLocalStorageForm<T extends object>(key: string, initialValue: T) {
  const [formData, setFormData] = useLocalStorage<T>(key, initialValue)
  
  const handleChange = (field: keyof T, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }
  
  const resetForm = () => {
    setFormData(initialValue)
  }
  
  return {
    formData,
    handleChange,
    resetForm,
    setFormData
  }
}

// Hook for theme preference
export function useLocalStorageTheme(key: string = 'theme', initialValue: 'light' | 'dark' = 'light') {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>(key, initialValue)
  
  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  }, [theme])
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }
  
  return { theme, setTheme, toggleTheme }
}