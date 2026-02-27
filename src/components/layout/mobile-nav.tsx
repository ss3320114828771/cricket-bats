'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import {
  Home,
  ShoppingBag,
  Info,
  Phone,
  MapPin,
  ShoppingCart,
  User,
  Search,
  Settings,
  LogIn,
  UserPlus,
  Shield,
  Heart,
  Star,
  Menu,
  X,
  ChevronRight,
  Award,
  Truck,
  RefreshCw,
  CreditCard,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  MessageCircle  // ✅ Added missing import
} from 'lucide-react'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

const mainMenuItems = [
  {
    category: "Main",
    items: [
      { name: 'Home', path: '/', icon: <Home size={22} />, color: '#ff6b6b' },
      { name: 'Products', path: '/products', icon: <ShoppingBag size={22} />, color: '#4ecdc4' },
      { name: 'About', path: '/about', icon: <Info size={22} />, color: '#ffe66d' },
      { name: 'Contact', path: '/contact', icon: <Phone size={22} />, color: '#a78bfa' },
      { name: 'Directions', path: '/directions', icon: <MapPin size={22} />, color: '#f472b6' },
    ]
  },
  {
    category: "Products",
    items: [
      { name: 'English Willow', path: '/products?type=english', icon: <Award size={22} />, color: '#34d399' },
      { name: 'Kashmir Willow', path: '/products?type=kashmir', icon: <Star size={22} />, color: '#60a5fa' },
      { name: 'Junior Bats', path: '/products?type=junior', icon: <Heart size={22} />, color: '#f87171' },
      { name: 'Accessories', path: '/products?type=accessories', icon: <ShoppingBag size={22} />, color: '#c084fc' },
    ]
  },
  {
    category: "Account",
    items: [
      { name: 'Cart', path: '/cart', icon: <ShoppingCart size={22} />, color: '#fbbf24', badge: 3 },
      { name: 'Login', path: '/auth/login', icon: <LogIn size={22} />, color: '#60a5fa' },
      { name: 'Register', path: '/auth/register', icon: <UserPlus size={22} />, color: '#34d399' },
      { name: 'Admin', path: '/admin', icon: <Shield size={22} />, color: '#f87171' },
    ]
  }
]

const quickActions = [
  { icon: <Search size={20} />, label: 'Search', action: 'search' },
  { icon: <User size={20} />, label: 'Profile', action: 'profile' },
  { icon: <Heart size={20} />, label: 'Wishlist', action: 'wishlist' },
  { icon: <Settings size={20} />, label: 'Settings', action: 'settings' },
]

const socialLinks = [
  { icon: <Facebook size={20} />, color: '#1877f2', link: 'https://facebook.com' },
  { icon: <Twitter size={20} />, color: '#1da1f2', link: 'https://twitter.com' },
  { icon: <Instagram size={20} />, color: '#e4405f', link: 'https://instagram.com' },
  { icon: <Youtube size={20} />, color: '#ff0000', link: 'https://youtube.com' },
]

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname()
  const [activeCategory, setActiveCategory] = useState('Main')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Close on route change
  useEffect(() => {
    onClose()
  }, [pathname, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Mobile Menu Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-gradient-to-b from-gray-900 via-purple-900 to-pink-900 z-50 shadow-2xl animate-in slide-in-from-right duration-500">
        {/* Header */}
        <div className="relative h-48 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 rgb-bg opacity-50"></div>
          
          {/* Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group z-10"
          >
            <X size={24} className="text-white group-hover:rotate-90 transition-transform duration-300" />
          </button>

          {/* Profile Section */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center space-x-4">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-1 bg-black rounded-full flex items-center justify-center">
                  <span className="text-3xl transform group-hover:scale-110 transition-transform">
                    👤
                  </span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-lg glow-text">Hafiz Sajid Syed</h3>
                <p className="text-orange-200 text-sm">Administrator</p>
                <p className="text-white/60 text-xs">hafiz.sajid@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 py-4">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search cricket bats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSearch(true)}
              onBlur={() => setTimeout(() => setShowSearch(false), 200)}
              className="w-full px-5 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-all"
            />
            <Search className="absolute right-4 top-4 text-white/60 w-5 h-5" />
            
            {/* Search Results */}
            {showSearch && searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden z-20">
                <div className="p-4 text-white/70 text-sm border-b border-white/10">
                  Searching for "{searchQuery}"...
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center space-x-3 p-3 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 bg-white/10 rounded-lg"></div>
                    <div>
                      <p className="text-white">English Willow Pro {i}</p>
                      <p className="text-orange-400 text-sm">$299</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 py-2">
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide pb-2">
            {mainMenuItems.map((category) => (
              <button
                key={category.category}
                onClick={() => setActiveCategory(category.category)}
                className={`
                  px-6 py-3 rounded-xl font-medium transition-all duration-300 whitespace-nowrap
                  ${activeCategory === category.category
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }
                `}
              >
                {category.category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto px-4 py-2" style={{ maxHeight: 'calc(100vh - 400px)' }}>
          {mainMenuItems
            .find(c => c.category === activeCategory)
            ?.items.map((item, index) => (
              <Link
                key={item.name}
                href={item.path}
                className={`
                  group relative flex items-center space-x-4 p-4 mb-2 rounded-2xl
                  transition-all duration-500 transform hover:scale-105 hover:translate-x-2
                  ${pathname === item.path
                    ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 border-l-4 border-pink-500'
                    : 'bg-white/5 hover:bg-white/10'
                  }
                `}
                style={{
                  animation: `slideIn 0.3s ease-out ${index * 0.1}s both`
                }}
              >
                {/* Icon with glow */}
                <div 
                  className="relative w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: item.color + '20' }}
                >
                  <div 
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span style={{ color: item.color }} className="relative z-10">
                    {item.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <span className="text-white font-semibold">{item.name}</span>
                </div>

                {/* Badge */}
                {item.badge && (
                  <span className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                    {item.badge}
                  </span>
                )}

                {/* Arrow */}
                <ChevronRight 
                  size={20} 
                  className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all"
                />
              </Link>
            ))}
        </div>

        {/* Quick Actions Bar */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="grid grid-cols-4 gap-2">
            {quickActions.map((action) => (
              <button
                key={action.label}
                className="group relative p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10 flex flex-col items-center space-y-1">
                  <span className="text-white/80 group-hover:text-white group-hover:scale-110 transition-transform">
                    {action.icon}
                  </span>
                  <span className="text-[10px] text-white/60 group-hover:text-white/80">
                    {action.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="px-4 py-3 bg-white/5 border-t border-white/10">
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: <Truck size={14} />, text: 'Free Shipping' },
              { icon: <RefreshCw size={14} />, text: '30 Day Return' },
              { icon: <Shield size={14} />, text: 'Secure' },
              { icon: <CreditCard size={14} />, text: 'Easy Pay' },
            ].map((feature) => (
              <div key={feature.text} className="flex items-center space-x-2 text-white/60 text-xs">
                <span className="text-orange-400">{feature.icon}</span>
                <span>{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="px-4 py-4 flex justify-center space-x-4 border-t border-white/10">
          {socialLinks.map((social) => (
            <a
              key={social.color}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group"
            >
              <div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"
                style={{ backgroundColor: social.color }}
              ></div>
              <div 
                className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-110"
                style={{ backgroundColor: social.color + '40' }}
              >
                <span style={{ color: social.color }}>{social.icon}</span>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Padding */}
        <div className="h-8"></div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
        <button className="w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform animate-bounce">
          <MessageCircle size={24} />  {/* ✅ Now properly imported */}
        </button>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform"
        >
          <ChevronRight size={24} className="transform -rotate-90" />
        </button>
      </div>
    </>
  )
}