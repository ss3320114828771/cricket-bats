'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  Clock,
  CreditCard,
  Truck,
  Shield,
  RefreshCw,
  ChevronRight,
  Heart
} from 'lucide-react'

const quickLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'Directions', path: '/directions' },
  { name: 'Privacy Policy', path: '/privacy' },
  { name: 'Terms & Conditions', path: '/terms' },
  { name: 'FAQs', path: '/faqs' },
]

const products = [
  { name: 'English Willow', path: '/products?type=english' },
  { name: 'Kashmir Willow', path: '/products?type=kashmir' },
  { name: 'Junior Bats', path: '/products?type=junior' },
  { name: 'Professional Series', path: '/products?type=professional' },
  { name: 'Batting Accessories', path: '/products?type=accessories' },
  { name: 'New Arrivals', path: '/products?new' },
]

const socialLinks = [
  { icon: <Facebook size={20} />, name: 'Facebook', color: '#1877f2', link: 'https://facebook.com' },
  { icon: <Twitter size={20} />, name: 'Twitter', color: '#1da1f2', link: 'https://twitter.com' },
  { icon: <Instagram size={20} />, name: 'Instagram', color: '#e4405f', link: 'https://instagram.com' },
  { icon: <Youtube size={20} />, name: 'YouTube', color: '#ff0000', link: 'https://youtube.com' },
]

const paymentMethods = [
  { icon: '💳', name: 'Visa' },
  { icon: '💳', name: 'Mastercard' },
  { icon: '📱', name: 'PayPal' },
  { icon: '🏦', name: 'Bank Transfer' },
]

const features = [
  { icon: <Truck />, title: 'Free Shipping', desc: 'On orders over $100' },
  { icon: <RefreshCw />, title: '30 Days Return', desc: 'Money back guarantee' },
  { icon: <Shield />, title: 'Secure Payment', desc: '100% secure transactions' },
  { icon: <CreditCard />, title: 'Easy Checkout', desc: 'Multiple payment options' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* RGB Animated Background */}
      <div className="absolute inset-0 rgb-bg opacity-30"></div>
      
      {/* Main Footer Content */}
      <div className="relative z-10 bg-black/80 backdrop-blur-xl border-t border-white/10">
        {/* Features Bar */}
        <div className="container mx-auto px-4 py-8 border-b border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group relative p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-500 transform hover:scale-105"
                style={{
                  animation: `float 3s ease-in-out ${index * 0.2}s infinite`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10 flex items-center space-x-4">
                  <div className="text-3xl text-white group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold glow-text">{feature.title}</h4>
                    <p className="text-white/60 text-sm">{feature.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 group">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-1 bg-black rounded-full flex items-center justify-center">
                    <span className="text-2xl transform group-hover:scale-110 transition-transform">
                      🏏
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white glow-text">
                    Hafiz Sajid
                  </h3>
                  <p className="text-orange-200 text-sm">Cricket Sports</p>
                </div>
              </div>

              <p className="text-white/70 text-sm leading-relaxed">
                Premium cricket bats crafted for champions. Experience the perfect blend of tradition, innovation, and excellence in every shot.
              </p>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-white/80 group hover:text-white transition-colors">
                  <MapPin size={18} className="text-orange-400" />
                  <span className="text-sm">123 Cricket Avenue, Sports City</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80 group hover:text-white transition-colors">
                  <Phone size={18} className="text-pink-400" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80 group hover:text-white transition-colors">
                  <Mail size={18} className="text-purple-400" />
                  <span className="text-sm">hafiz.sajid@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3 text-white/80">
                  <Clock size={18} className="text-blue-400" />
                  <span className="text-sm">Mon-Sat: 9am - 8pm</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 glow-text flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-3"></span>
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={link.name}>
                    <Link
                      href={link.path}
                      className="group flex items-center text-white/70 hover:text-white transition-all duration-300 transform hover:translate-x-2"
                    >
                      <ChevronRight 
                        size={16} 
                        className="mr-2 text-orange-400 opacity-0 group-hover:opacity-100 transition-all"
                      />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 glow-text flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded-full mr-3"></span>
                Our Bats
              </h3>
              <ul className="space-y-3">
                {products.map((product, index) => (
                  <li key={product.name}>
                    <Link
                      href={product.path}
                      className="group flex items-center text-white/70 hover:text-white transition-all duration-300 transform hover:translate-x-2"
                    >
                      <ChevronRight 
                        size={16} 
                        className="mr-2 text-green-400 opacity-0 group-hover:opacity-100 transition-all"
                      />
                      <span>{product.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 glow-text flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-yellow-500 to-red-500 rounded-full mr-3"></span>
                Stay Connected
              </h3>

              {/* Newsletter */}
              <div className="mb-6">
                <p className="text-white/70 text-sm mb-3">
                  Subscribe for latest updates and offers!
                </p>
                <form className="flex">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-l-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40"
                  />
                  <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-r-lg hover:shadow-xl transition-all duration-300">
                    <Mail size={18} />
                  </button>
                </form>
              </div>

              {/* Social Links */}
              <div className="mb-6">
                <h4 className="text-white/80 text-sm mb-3">Follow Us</h4>
                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-white rounded-full opacity-0 group-hover:opacity-20 transition-opacity"></div>
                      <div
                        className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-12"
                        style={{ backgroundColor: social.color }}
                      >
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <h4 className="text-white/80 text-sm mb-3">We Accept</h4>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.name}
                      className="px-3 py-1 bg-white/10 rounded-full text-white/80 text-sm flex items-center space-x-1"
                    >
                      <span>{method.icon}</span>
                      <span>{method.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="text-white/60 text-sm text-center md:text-left">
                © {currentYear} Hafiz Sajid Cricket Sports. All rights reserved.
                <span className="mx-2">|</span>
                Made with <Heart size={14} className="inline text-red-500 animate-pulse" /> by Hafiz Sajid Syed
              </div>

              {/* Administrator Info */}
              <div className="text-white/80 text-sm bg-white/5 px-4 py-2 rounded-full">
                <span className="text-orange-400">Administrator:</span> Hafiz Sajid Syed
                <span className="mx-2 text-white/40">|</span>
                <span className="text-blue-400">hafiz.sajid@gmail.com</span>
              </div>

              {/* Footer Links */}
              <div className="flex space-x-4 text-sm">
                <Link href="/privacy" className="text-white/60 hover:text-white transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="text-white/60 hover:text-white transition-colors">
                  Terms
                </Link>
                <Link href="/sitemap" className="text-white/60 hover:text-white transition-colors">
                  Sitemap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform animate-bounce"
      >
        <ChevronRight size={24} className="transform -rotate-90" />
      </button>
    </footer>
  )
}