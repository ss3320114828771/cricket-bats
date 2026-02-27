'use client'

import React, { useState, useRef, useEffect } from 'react'

interface SimpleDropdownProps {
  button: React.ReactNode
  children: React.ReactNode
  position?: 'left' | 'right'
  className?: string
}

export default function SimpleDropdown({
  button,
  children,
  position = 'left',
  className = ''
}: SimpleDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      {/* Button */}
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {button}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute z-50 mt-2 ${
            position === 'left' ? 'left-0' : 'right-0'
          } w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1`}
        >
          {children}
        </div>
      )}
    </div>
  )
}

// Simple menu item
export function MenuItem({
  children,
  onClick,
  className = ''
}: {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${className}`}
    >
      {children}
    </button>
  )
}

// Simple divider
export function MenuDivider() {
  return <div className="my-1 border-t border-gray-200" />
}