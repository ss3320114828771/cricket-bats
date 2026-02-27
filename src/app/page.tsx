'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

interface HeroSlide {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  ctaText: string
  ctaLink: string
}

interface Category {
  id: string
  name: string
  slug: string
  image: string
  productCount: number
}

interface Product {
  id: string
  name: string
  slug: string
  price: number
  compareAtPrice: number | null
  image: string
  rating: number
  reviewCount: number
  isNew?: boolean
  isFeatured?: boolean
}

interface Testimonial {
  id: string
  name: string
  avatar: string
  rating: number
  content: string
  date: string
}

interface Brand {
  id: string
  name: string
  logo: string
  slug: string
}

export default function HomePage() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loading, setLoading] = useState(true)
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [newArrivals, setNewArrivals] = useState<Product[]>([])
  const [bestSellers, setBestSellers] = useState<Product[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)

  useEffect(() => {
    const fetchHomepageData = async () => {
      setLoading(true)
      try {
        // Simulate API calls
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Mock hero slides
        setHeroSlides([
          {
            id: '1',
            title: 'Summer Collection 2024',
            subtitle: 'New Arrivals',
            description: 'Discover the latest trends for the summer season. Shop now and get up to 40% off on selected items.',
            image: 'https://via.placeholder.com/1920x600?text=Summer+Collection',
            ctaText: 'Shop Now',
            ctaLink: '/collections/summer'
          },
          {
            id: '2',
            title: 'Wireless Headphones',
            subtitle: 'Tech Special',
            description: 'Experience premium sound quality with our latest wireless headphones. Noise cancellation and 30-hour battery life.',
            image: 'https://via.placeholder.com/1920x600?text=Headphones',
            ctaText: 'Learn More',
            ctaLink: '/products/wireless-headphones'
          },
          {
            id: '3',
            title: 'Flash Sale',
            subtitle: 'Up to 50% Off',
            description: 'Limited time offer on thousands of products. Don\'t miss out on these amazing deals!',
            image: 'https://via.placeholder.com/1920x600?text=Flash+Sale',
            ctaText: 'View Deals',
            ctaLink: '/sale'
          }
        ])

        // Mock categories
        setCategories([
          { id: '1', name: 'Electronics', slug: 'electronics', image: 'https://via.placeholder.com/400x300?text=Electronics', productCount: 1245 },
          { id: '2', name: 'Clothing', slug: 'clothing', image: 'https://via.placeholder.com/400x300?text=Clothing', productCount: 2341 },
          { id: '3', name: 'Home & Garden', slug: 'home-garden', image: 'https://via.placeholder.com/400x300?text=Home+Garden', productCount: 892 },
          { id: '4', name: 'Sports', slug: 'sports', image: 'https://via.placeholder.com/400x300?text=Sports', productCount: 567 },
          { id: '5', name: 'Books', slug: 'books', image: 'https://via.placeholder.com/400x300?text=Books', productCount: 3456 },
          { id: '6', name: 'Toys', slug: 'toys', image: 'https://via.placeholder.com/400x300?text=Toys', productCount: 789 }
        ])

        // Mock featured products
        setFeaturedProducts([
          { id: '1', name: 'Wireless Headphones', slug: 'wireless-headphones', price: 199.99, compareAtPrice: 249.99, image: 'https://via.placeholder.com/300x300?text=Headphones', rating: 4.5, reviewCount: 128, isFeatured: true },
          { id: '2', name: 'Smart Watch', slug: 'smart-watch', price: 299.99, compareAtPrice: 349.99, image: 'https://via.placeholder.com/300x300?text=Watch', rating: 4.3, reviewCount: 89, isFeatured: true },
          { id: '3', name: 'Laptop Backpack', slug: 'laptop-backpack', price: 49.99, compareAtPrice: null, image: 'https://via.placeholder.com/300x300?text=Backpack', rating: 4.7, reviewCount: 156, isFeatured: true },
          { id: '4', name: 'Bluetooth Speaker', slug: 'bluetooth-speaker', price: 89.99, compareAtPrice: 129.99, image: 'https://via.placeholder.com/300x300?text=Speaker', rating: 4.2, reviewCount: 67, isFeatured: true },
          { id: '5', name: 'Coffee Maker', slug: 'coffee-maker', price: 79.99, compareAtPrice: 99.99, image: 'https://via.placeholder.com/300x300?text=Coffee+Maker', rating: 4.4, reviewCount: 92, isFeatured: true },
          { id: '6', name: 'Yoga Mat', slug: 'yoga-mat', price: 29.99, compareAtPrice: 39.99, image: 'https://via.placeholder.com/300x300?text=Yoga+Mat', rating: 4.6, reviewCount: 203, isFeatured: true }
        ])

        // Mock new arrivals
        setNewArrivals([
          { id: '7', name: 'Summer Dress', slug: 'summer-dress', price: 59.99, compareAtPrice: 79.99, image: 'https://via.placeholder.com/300x300?text=Dress', rating: 4.8, reviewCount: 12, isNew: true },
          { id: '8', name: 'Sunglasses', slug: 'sunglasses', price: 129.99, compareAtPrice: 159.99, image: 'https://via.placeholder.com/300x300?text=Sunglasses', rating: 4.4, reviewCount: 8, isNew: true },
          { id: '9', name: 'Running Shoes', slug: 'running-shoes', price: 89.99, compareAtPrice: 119.99, image: 'https://via.placeholder.com/300x300?text=Shoes', rating: 4.9, reviewCount: 5, isNew: true },
          { id: '10', name: 'Water Bottle', slug: 'water-bottle', price: 19.99, compareAtPrice: null, image: 'https://via.placeholder.com/300x300?text=Bottle', rating: 4.2, reviewCount: 3, isNew: true }
        ])

        // Mock best sellers
        setBestSellers([
          { id: '11', name: 'Cotton T-Shirt', slug: 'cotton-t-shirt', price: 24.99, compareAtPrice: 34.99, image: 'https://via.placeholder.com/300x300?text=T-Shirt', rating: 4.7, reviewCount: 345 },
          { id: '12', name: 'Jeans', slug: 'jeans', price: 49.99, compareAtPrice: 69.99, image: 'https://via.placeholder.com/300x300?text=Jeans', rating: 4.5, reviewCount: 289 },
          { id: '13', name: 'Sneakers', slug: 'sneakers', price: 79.99, compareAtPrice: 99.99, image: 'https://via.placeholder.com/300x300?text=Sneakers', rating: 4.6, reviewCount: 178 },
          { id: '14', name: 'Backpack', slug: 'backpack', price: 39.99, compareAtPrice: 49.99, image: 'https://via.placeholder.com/300x300?text=Backpack', rating: 4.8, reviewCount: 234 }
        ])

        // Mock testimonials
        setTestimonials([
          { id: '1', name: 'Sarah Johnson', avatar: 'https://via.placeholder.com/100x100?text=Sarah', rating: 5, content: 'Amazing quality products and fast shipping! The customer service is exceptional. Will definitely shop again.', date: '2024-01-15' },
          { id: '2', name: 'Michael Chen', avatar: 'https://via.placeholder.com/100x100?text=Michael', rating: 5, content: 'Best online shopping experience I\'ve had. The prices are competitive and the website is easy to navigate.', date: '2024-01-10' },
          { id: '3', name: 'Emily Rodriguez', avatar: 'https://via.placeholder.com/100x100?text=Emily', rating: 4, content: 'Great selection of products. The items arrived in perfect condition and ahead of schedule.', date: '2024-01-05' }
        ])

        // Mock brands
        setBrands([
          { id: '1', name: 'Nike', logo: 'https://via.placeholder.com/150x80?text=Nike', slug: 'nike' },
          { id: '2', name: 'Adidas', logo: 'https://via.placeholder.com/150x80?text=Adidas', slug: 'adidas' },
          { id: '3', name: 'Apple', logo: 'https://via.placeholder.com/150x80?text=Apple', slug: 'apple' },
          { id: '4', name: 'Samsung', logo: 'https://via.placeholder.com/150x80?text=Samsung', slug: 'samsung' },
          { id: '5', name: 'Sony', logo: 'https://via.placeholder.com/150x80?text=Sony', slug: 'sony' },
          { id: '6', name: 'LG', logo: 'https://via.placeholder.com/150x80?text=LG', slug: 'lg' }
        ])

      } catch (error) {
        console.error('Error fetching homepage data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchHomepageData()

    // Auto-rotate hero slides
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [heroSlides.length])

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newsletterEmail) {
      setNewsletterSubscribed(true)
      setNewsletterEmail('')
      setTimeout(() => setNewsletterSubscribed(false), 3000)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-2 text-sm text-gray-600">({rating})</span>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading amazing products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40 z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center text-center">
              <div className="max-w-3xl px-4">
                <p className="text-sm uppercase tracking-wider text-white mb-2">
                  {slide.subtitle}
                </p>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                  {slide.title}
                </h1>
                <p className="text-lg text-white mb-8">
                  {slide.description}
                </p>
                <Link
                  href={slide.ctaLink}
                  className="inline-block px-8 py-4 bg-white text-gray-900 font-semibold rounded hover:bg-gray-100 transition-colors"
                >
                  {slide.ctaText}
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white bg-opacity-30 hover:bg-opacity-50 rounded-full p-2 text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white bg-opacity-30 hover:bg-opacity-50 rounded-full p-2 text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'w-8 bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group text-center"
            >
              <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gray-100">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-medium">{category.name}</h3>
              <p className="text-sm text-gray-500">{category.productCount} products</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 max-w-7xl mx-auto bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="bg-white rounded-lg border p-4 hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-medium mb-2">{product.name}</h3>
              <div className="mb-2">{renderStars(product.rating)}</div>
              <div className="flex items-center">
                <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="ml-2 text-sm text-gray-500 line-through">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Summer Sale</h2>
          <p className="text-xl mb-8">Get up to 50% off on selected items</p>
          <Link
            href="/sale"
            className="inline-block px-8 py-4 bg-white text-gray-900 font-semibold rounded hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">New Arrivals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="bg-white rounded-lg border p-4 hover:shadow-lg transition-shadow relative"
            >
              {product.isNew && (
                <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                  New
                </span>
              )}
              <div className="aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-medium mb-2">{product.name}</h3>
              <div className="mb-2">{renderStars(product.rating)}</div>
              <div className="flex items-center">
                <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="ml-2 text-sm text-gray-500 line-through">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 px-4 max-w-7xl mx-auto bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Brand</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/brands/${brand.slug}`}
              className="bg-white p-4 rounded-lg border hover:shadow-lg transition-shadow flex items-center justify-center"
            >
              <img src={brand.logo} alt={brand.name} className="max-h-12 w-auto" />
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Best Sellers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="bg-white rounded-lg border p-4 hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square mb-4 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-medium mb-2">{product.name}</h3>
              <div className="mb-2">{renderStars(product.rating)}</div>
              <div className="flex items-center">
                <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
                {product.compareAtPrice && (
                  <span className="ml-2 text-sm text-gray-500 line-through">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 max-w-7xl mx-auto bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-lg border p-6">
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.date}</p>
                </div>
              </div>
              <div className="mb-3">{renderStars(testimonial.rating)}</div>
              <p className="text-gray-600 italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="bg-blue-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-xl mb-8">Get the latest updates on new products and upcoming sales</p>
          
          {newsletterSubscribed ? (
            <div className="bg-green-500 text-white p-4 rounded-lg max-w-md mx-auto">
              Thank you for subscribing!
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded text-gray-900"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-blue-600 font-semibold rounded hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 max-w-7xl mx-auto border-t">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Quality Products</h3>
            <p className="text-sm text-gray-600">All products are carefully selected</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Fast Delivery</h3>
            <p className="text-sm text-gray-600">Free shipping on orders over $50</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Secure Payment</h3>
            <p className="text-sm text-gray-600">Multiple payment options available</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">24/7 Support</h3>
            <p className="text-sm text-gray-600">Dedicated customer service</p>
          </div>
        </div>
      </section>
    </div>
  )
}