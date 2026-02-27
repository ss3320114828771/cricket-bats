'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  ShoppingCart,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  TrendingUp,
  Award,
  Star,
  MessageCircle,
  Bell,
  Shield,
  Truck,
  CreditCard,
  FileText,
  HelpCircle,
  Home,
  Menu,
  X,
  PlusCircle,
  Edit3,
  Trash2,
  Download,
  Upload,
  Filter,
  Search,
  Eye,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  isCollapsed: boolean
  onToggle: () => void
}

const menuSections = [
  {
    title: 'MAIN',
    items: [
      { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} />, color: '#ff6b6b' },
      { name: 'Analytics', path: '/admin/analytics', icon: <BarChart3 size={20} />, color: '#4ecdc4' },
      { name: 'Products', path: '/admin/products', icon: <Package size={20} />, color: '#ffe66d' },
      { name: 'Orders', path: '/admin/orders', icon: <ShoppingCart size={20} />, color: '#a78bfa' },
      { name: 'Customers', path: '/admin/customers', icon: <Users size={20} />, color: '#f472b6' },
    ]
  },
  {
    title: 'MANAGEMENT',
    items: [
      { name: 'Inventory', path: '/admin/inventory', icon: <Package size={20} />, color: '#34d399' },
      { name: 'Categories', path: '/admin/categories', icon: <Filter size={20} />, color: '#60a5fa' },
      { name: 'Reviews', path: '/admin/reviews', icon: <Star size={20} />, color: '#fbbf24' },
      { name: 'Coupons', path: '/admin/coupons', icon: <Award size={20} />, color: '#f87171' },
      { name: 'Shipping', path: '/admin/shipping', icon: <Truck size={20} />, color: '#c084fc' },
    ]
  },
  {
    title: 'FINANCE',
    items: [
      { name: 'Sales', path: '/admin/sales', icon: <TrendingUp size={20} />, color: '#10b981' },
      { name: 'Payments', path: '/admin/payments', icon: <CreditCard size={20} />, color: '#3b82f6' },
      { name: 'Reports', path: '/admin/reports', icon: <FileText size={20} />, color: '#8b5cf6' },
      { name: 'Expenses', path: '/admin/expenses', icon: <DollarSign size={20} />, color: '#ec4899' },
    ]
  },
  {
    title: 'SYSTEM',
    items: [
      { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} />, color: '#94a3b8' },
      { name: 'Support', path: '/admin/support', icon: <HelpCircle size={20} />, color: '#64748b' },
      { name: 'Logs', path: '/admin/logs', icon: <FileText size={20} />, color: '#475569' },
    ]
  }
]

const quickStats = [
  { label: 'Today\'s Sales', value: '$2,450', change: '+12%', icon: <TrendingUp size={16} />, color: '#10b981' },
  { label: 'New Orders', value: '24', change: '+8%', icon: <ShoppingCart size={16} />, color: '#3b82f6' },
  { label: 'Pending', value: '6', change: '-2%', icon: <Clock size={16} />, color: '#f59e0b' },
  { label: 'Completed', value: '18', change: '+15%', icon: <CheckCircle size={16} />, color: '#10b981' },
]

export default function Sidebar({ isOpen, onClose, isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState('MAIN')
  const [showNotifications, setShowNotifications] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Close on route change for mobile
  useEffect(() => {
    if (window.innerWidth < 1024) {
      onClose()
    }
  }, [pathname, onClose])

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        onClose() // Reset mobile state when switching to desktop
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [onClose])

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 lg:hidden animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed left-0 top-0 h-full z-50
          bg-gradient-to-b from-gray-900 via-purple-900 to-pink-900
          border-r border-white/10
          transition-all duration-500 ease-in-out
          ${isCollapsed ? 'w-20' : 'w-80'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header */}
        <div className="relative h-32 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 rgb-bg opacity-30"></div>
          
          {/* Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          {/* Toggle Button - Desktop */}
          <button
            onClick={onToggle}
            className="absolute -right-3 top-12 hidden lg:block w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-xl hover:scale-110 transition-transform z-10"
          >
            {isCollapsed ? <ChevronRight size={16} className="mx-auto" /> : <ChevronLeft size={16} className="mx-auto" />}
          </button>

          {/* Close Button - Mobile */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 lg:hidden w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center"
          >
            <X size={20} className="text-white" />
          </button>

          {/* Logo Area */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-4'}`}>
              <div className="relative w-12 h-12 flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-1 bg-black rounded-full flex items-center justify-center">
                  <span className="text-2xl">🏏</span>
                </div>
              </div>
              {!isCollapsed && (
                <div className="overflow-hidden">
                  <h2 className="text-xl font-bold text-white glow-text truncate">Hafiz Sajid</h2>
                  <p className="text-xs text-orange-200 truncate">Admin Dashboard</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Admin Profile */}
        <div className={`px-4 py-6 border-b border-white/10 ${isCollapsed ? 'text-center' : ''}`}>
          <div className={`flex ${isCollapsed ? 'flex-col' : 'items-center'} space-y-3 ${isCollapsed ? '' : 'space-x-4'}`}>
            <div className="relative w-14 h-14 flex-shrink-0 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
              <div className="absolute inset-1 bg-black rounded-full flex items-center justify-center overflow-hidden">
                <span className="text-3xl">👤</span>
              </div>
              <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-black rounded-full"></span>
            </div>
            {!isCollapsed && (
              <div className="flex-1">
                <h3 className="text-white font-semibold">Hafiz Sajid Syed</h3>
                <p className="text-xs text-white/60">Administrator</p>
                <p className="text-xs text-orange-400 mt-1 truncate">hafiz.sajid@gmail.com</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats - Only when expanded */}
        {!isCollapsed && (
          <div className="px-4 py-4 border-b border-white/10">
            <div className="grid grid-cols-2 gap-2">
              {quickStats.map((stat) => (
                <div key={stat.label} className="bg-white/5 rounded-lg p-2 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">{stat.label}</span>
                    <span style={{ color: stat.color }}>{stat.icon}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-white font-semibold text-sm">{stat.value}</span>
                    <span className={`text-xs ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search Bar - Only when expanded */}
        {!isCollapsed && (
          <div className="px-4 py-4 border-b border-white/10">
            <div className="relative">
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-all text-sm"
              />
              <Search size={16} className="absolute left-3 top-3 text-white/40" />
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <div className="flex-1 overflow-y-auto py-6 px-3" style={{ maxHeight: 'calc(100vh - 300px)' }}>
          {menuSections.map((section) => (
            <div key={section.title} className="mb-6">
              {!isCollapsed && (
                <div className="flex items-center justify-between px-3 mb-2">
                  <span className="text-xs font-semibold text-white/40 tracking-wider">{section.title}</span>
                  <button className="text-white/20 hover:text-white/40 transition-colors">
                    <PlusCircle size={14} />
                  </button>
                </div>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.path
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      className={`
                        group relative flex items-center rounded-xl transition-all duration-300
                        ${isCollapsed ? 'justify-center px-2 py-3' : 'px-4 py-3'}
                        ${isActive 
                          ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 border-l-4 border-pink-500' 
                          : 'hover:bg-white/10'
                        }
                      `}
                    >
                      {/* Icon with glow */}
                      <div 
                        className="relative flex items-center justify-center"
                        style={{ color: item.color }}
                      >
                        <div 
                          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="relative z-10">
                          {item.icon}
                        </span>
                      </div>

                      {/* Label */}
                      {!isCollapsed && (
                        <>
                          <span className="ml-4 flex-1 text-white/80 group-hover:text-white transition-colors">
                            {item.name}
                          </span>
                          
                          {/* Active Indicator */}
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
                          )}
                        </>
                      )}

                      {/* Tooltip for collapsed mode */}
                      {isCollapsed && (
                        <div className="absolute left-full ml-2 px-2 py-1 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                          {item.name}
                        </div>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 bg-black/30 backdrop-blur-sm">
          <div className={`flex ${isCollapsed ? 'flex-col' : 'items-center justify-between'}`}>
            {/* Notifications */}
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={`relative ${isCollapsed ? 'w-full mb-2' : ''} p-3 rounded-xl hover:bg-white/10 transition-colors group`}
            >
              <Bell size={20} className="text-white/60 group-hover:text-white transition-colors" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            {/* Notifications Panel */}
            {showNotifications && !isCollapsed && (
              <div className="absolute bottom-20 left-4 right-4 bg-black/90 backdrop-blur-xl rounded-xl border border-white/20 p-4">
                <h4 className="text-white font-semibold mb-3">Notifications</h4>
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center space-x-3 p-2 hover:bg-white/10 rounded-lg">
                      <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <Bell size={14} className="text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm">New order #{i}</p>
                        <p className="text-white/40 text-xs">2 min ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Logout */}
            <button className={`${isCollapsed ? 'w-full' : ''} p-3 rounded-xl hover:bg-white/10 transition-colors group`}>
              <LogOut size={20} className="text-white/60 group-hover:text-red-400 transition-colors" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={onClose}
        className="fixed bottom-6 left-6 z-50 lg:hidden w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform animate-bounce"
      >
        <Menu size={24} />
      </button>
    </>
  )
}