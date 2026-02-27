'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { 
  Menu, 
  X, 
  ShoppingCart, 
  User, 
  Search,
  Home,
  Info,
  Phone,
  MapPin,
  Shield,
  LogIn,
  UserPlus,
  ChevronDown
} from 'lucide-react'

const navItems = [
  { 
    name: 'Home', 
    path: '/', 
    icon: <Home size={18} />,
    glow: 'rgba(255, 107, 107, 0.8)'
  },
  { 
    name: 'Products', 
    path: '/products', 
    icon: '🏏',
    glow: 'rgba(78, 205, 196, 0.8)'
  },
  { 
    name: 'About', 
    path: '/about', 
    icon: <Info size={18} />,
    glow: 'rgba(255, 215, 107, 0.8)'
  },
  { 
    name: 'Contact', 
    path: '/contact', 
    icon: <Phone size={18} />,
    glow: 'rgba(155, 107, 255, 0.8)'
  },
  { 
    name: 'Directions', 
    path: '/directions', 
    icon: <MapPin size={18} />,
    glow: 'rgba(255, 107, 201, 0.8)'
  },
  { 
    name: 'Cart', 
    path: '/cart', 
    icon: <ShoppingCart size={18} />,
    glow: 'rgba(107, 255, 178, 0.8)',
    badge: 3
  },
]

const userMenuItems = [
  { name: 'Admin Dashboard', path: '/admin', icon: <Shield size={16} /> },
  { name: 'Login', path: '/auth/login', icon: <LogIn size={16} /> },
  { name: 'Register', path: '/auth/register', icon: <UserPlus size={16} /> },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const pathname = usePathname()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
    setIsUserMenuOpen(false)
  }, [pathname])

  return (
    <>
      {/* Bismillah Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 py-3 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <p className="text-center text-2xl md:text-3xl font-arabic text-white glow-text animate-pulse">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
          </p>
        </div>
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-xl shadow-2xl' 
          : 'bg-gradient-to-r from-purple-900/90 via-pink-800/90 to-orange-800/90 backdrop-blur-md'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center space-x-3 group"
            >
              <div className="relative w-12 h-12 transform group-hover:rotate-12 transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-1 bg-black rounded-full flex items-center justify-center">
                  <span className="text-2xl transform group-hover:scale-110 transition-transform">
                    🏏
                  </span>
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-white glow-text block leading-tight">
                  Hafiz Sajid
                </span>
                <span className="text-xs text-orange-200 block">
                  Cricket Sports
                </span>
              </div>
            </Link>

            {/* Desktop Search Bar */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full group">
                <input
                  type="text"
                  placeholder="Search cricket bats..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-5 py-2.5 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-all"
                />
                <Search className="absolute right-3 top-2.5 text-white/60 w-5 h-5" />
                
                {/* Search Results Dropdown */}
                {searchQuery && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden">
                    <div className="p-3 text-white/70 text-sm">Searching for "{searchQuery}"...</div>
                  </div>
                )}
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = pathname === item.path
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className="relative group"
                  >
                    <div className={`
                      px-4 py-2 rounded-xl flex items-center space-x-2
                      transition-all duration-300 relative overflow-hidden
                      ${isActive 
                        ? 'bg-white/20 text-white' 
                        : 'hover:bg-white/10 text-white/90'
                      }
                    `}>
                      {/* Glow Effect */}
                      <div 
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                        style={{ background: item.glow }}
                      ></div>
                      
                      {/* Content */}
                      <span className="relative z-10">{item.icon}</span>
                      <span className="relative z-10 font-medium">{item.name}</span>
                      
                      {/* Badge */}
                      {item.badge && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </Link>
                )
              })}

              {/* User Menu Dropdown */}
              <div className="relative ml-2">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center space-x-2 hover:shadow-xl transition-all duration-300 group"
                >
                  <User size={18} />
                  <span>Account</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-black/90 backdrop-blur-xl rounded-xl border border-white/20 overflow-hidden">
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.path}
                        className="flex items-center space-x-3 px-4 py-3 text-white/90 hover:bg-white/10 transition-colors"
                      >
                        <span className="text-orange-400">{item.icon}</span>
                        <span>{item.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {isOpen ? (
                <X className="relative z-10 text-white w-6 h-6" />
              ) : (
                <Menu className="relative z-10 text-white w-6 h-6" />
              )}
            </button>

            {/* Mobile Cart Icon */}
            <Link
              href="/cart"
              className="lg:hidden relative w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center ml-2"
            >
              <ShoppingCart className="text-white w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`
            lg:hidden fixed inset-x-0 top-[116px] bottom-0 z-50
            transform transition-transform duration-500 ease-in-out
            ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          {/* Backdrop */}
          <div 
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ${
              isOpen ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Menu Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-gradient-to-b from-purple-900 to-pink-900 shadow-2xl overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Mobile Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-3 bg-white/10 rounded-xl text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white"
                />
                <Search className="absolute right-3 top-3 text-white/60" size={20} />
              </div>

              {/* Mobile Navigation Items */}
              <div className="space-y-2">
                {navItems.map((item) => {
                  const isActive = pathname === item.path
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      className={`
                        flex items-center space-x-4 px-4 py-4 rounded-xl
                        transition-all duration-300 transform hover:scale-105
                        ${isActive 
                          ? 'bg-white/20 shadow-lg' 
                          : 'bg-white/5 hover:bg-white/10'
                        }
                      `}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-2xl w-8 text-center">{item.icon}</span>
                      <span className="flex-1 text-white font-medium">{item.name}</span>
                      {item.badge && (
                        <span className="w-6 h-6 bg-red-500 text-white text-sm rounded-full flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </div>

              {/* Mobile User Menu */}
              <div className="space-y-2 pt-4 border-t border-white/20">
                {userMenuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    className="flex items-center space-x-4 px-4 py-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-orange-400">{item.icon}</span>
                    <span className="text-white">{item.name}</span>
                  </Link>
                ))}
              </div>

              {/* Admin Info */}
              <div className="mt-6 p-4 bg-white/10 rounded-xl">
                <p className="text-sm text-orange-200">Administrator</p>
                <p className="text-white font-semibold">Hafiz Sajid Syed</p>
                <p className="text-xs text-white/60 mt-1">hafiz.sajid@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Floating Action Button for Mobile */}
      <div className="lg:hidden fixed bottom-6 right-6 z-50">
        <button className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform">
          <Search size={24} />
        </button>
      </div>
    </>
  )
}