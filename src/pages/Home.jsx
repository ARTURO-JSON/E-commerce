import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Truck, Shield, RotateCcw, Headphones, LogIn } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import ProductCarousel from '../components/ProductCarousel'
import LazySection from '../components/LazySection'
import { useProduct } from '../context/ProductContext'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { products } = useProduct()
  const featuredProducts = products.slice(0, 8)
  const { openAuthModal, isAuthenticated, user } = useAuth()
  const [currentBanner, setCurrentBanner] = useState(0)
  
  // Banner data with different texts for each image
  const banners = [
    {
      image: '/images/banner.jpg',
      title: isAuthenticated ? `Welcome Back${user?.name ? `, ${user.name}` : ''}!` : 'Welcome to eMat',
      description: isAuthenticated 
        ? 'Discover our latest products and exclusive deals' 
        : 'Your one-stop shop for quality products at unbeatable prices',
      showButton: !isAuthenticated
    },
    {
      image: '/images/banner2.jpg',
      title: 'New Arrivals',
      description: 'Explore our latest collection of trending products',
      showButton: !isAuthenticated
    },
    {
      image: '/images/banner3.jpg',
      title: 'Special Offers',
      description: 'Limited time deals on your favorite items',
      showButton: !isAuthenticated
    },
    {
      image: '/images/banner4.jpg',
      title: 'Premium Quality',
      description: 'Shop the finest selection of products',
      showButton: !isAuthenticated
    },
    {
      image: '/images/banner5.jpg',
      title: 'Kids Clothes',
      description: 'We sell kids clothes',
      showButton: !isAuthenticated
    },
    {
      image: '/images/banner7.jpg',
      title: 'Shop Now',
      description: 'Discover amazing products at great prices',
      showButton: !isAuthenticated
    },
    {
      image: '/images/banner8.jpg',
      title: 'Quality Products',
      description: 'Premium selection for every need',
      showButton: !isAuthenticated
    },
    {
      image: '/images/banner9.jpeg',
      title: 'Electronic Gadgets',
      description: 'We sell electronic gadgets like phones and other accessories',
      showButton: !isAuthenticated
    }
  ]
  
  // Get products with discounts for carousel
  const discountedProducts = products
    .filter((product) => product.discount && product.discount > 0)
    .slice(0, 6) // Limit to 6 products for carousel

  // Auto-rotate banners every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [banners.length])

  // Auto-open modal on first visit (optional - you can remove this if you don't want auto-open)
  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited')
    if (!hasVisited) {
      // Uncomment the line below if you want the modal to auto-open on first visit
      // openAuthModal()
      localStorage.setItem('hasVisited', 'true')
    }
  }, [openAuthModal])

  return (
    <div className="animate-fade-in">
      {/* Hero Banner Slider Section */}
      <section className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden group cursor-pointer">
        {/* Banner Images */}
        <div className="relative w-full h-full">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentBanner ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={banner.image}
                alt={`eMat Banner ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              {/* Gradient overlay that changes on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/30 to-black/40 group-hover:from-black/50 group-hover:via-black/40 group-hover:to-black/50 transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Overlay with Text Content */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 flex items-center justify-center z-20 transition-all duration-500">
          <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative w-full">
            {banners.map((banner, index) => (
              <div
                key={index}
                className={`transition-all duration-1000 ease-in-out ${
                  index === currentBanner
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-4 pointer-events-none absolute inset-0 flex flex-col items-center justify-center'
                }`}
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:text-primary-100">
                  {banner.title}
                </h1>
                <p className="text-white text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto drop-shadow-md group-hover:drop-shadow-lg transition-all duration-500 group-hover:translate-y-[-4px] group-hover:text-gray-100">
                  {banner.description}
                </p>
                {banner.showButton && (
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-2 py-3 sm:py-4 px-6 sm:px-8 text-white font-semibold bg-primary-600 hover:bg-primary-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 text-sm sm:text-base group-hover:shadow-2xl group-hover:shadow-primary-500/50 group-hover:ring-2 group-hover:ring-primary-400"
                  >
                    Shop Now
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Banner Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentBanner
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Hero Carousel Section - Only show when NOT authenticated */}
      {!isAuthenticated && discountedProducts.length > 0 && (
        <LazySection>
          <ProductCarousel products={discountedProducts} />
        </LazySection>
      )}

      {/* Features Section - Only show when NOT authenticated */}
      {!isAuthenticated && (
        <LazySection>
          <section className="bg-white py-16 sm:py-20 border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Truck className="text-primary-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1.5 text-sm sm:text-base">Free Shipping</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">On orders over $50</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <RotateCcw className="text-primary-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1.5 text-sm sm:text-base">Easy Returns</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">30-day return policy</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Shield className="text-primary-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1.5 text-sm sm:text-base">Secure Payment</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">100% secure checkout</p>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Headphones className="text-primary-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1.5 text-sm sm:text-base">24/7 Support</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">Always here to help</p>
            </div>
          </div>
        </div>
        </section>
        </LazySection>
      )}

      {/* Featured Products */}
      <LazySection>
        <section className={`py-16 sm:py-20 lg:py-24 ${isAuthenticated ? 'bg-white' : 'bg-gradient-to-b from-gray-50 to-white'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 sm:mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 tracking-tight">
                {isAuthenticated ? 'All Products' : 'Featured Products'}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                {isAuthenticated ? 'Browse our complete catalog' : 'Handpicked items just for you'}
              </p>
            </div>
            <Link
              to="/products"
              className="text-primary-600 font-semibold hover:text-primary-700 flex items-center space-x-2 group transition-colors text-sm sm:text-base"
            >
              <span>View All</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
            {(isAuthenticated ? products : featuredProducts).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
        </section>
      </LazySection>

      {/* Categories Section - Only show when NOT authenticated */}
      {!isAuthenticated && (
        <LazySection>
          <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
              Explore our curated collections across different categories
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {[
              { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400', link: '/products?category=electronics' },
              { name: 'Clothing', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400', link: '/products?category=clothing' },
              { name: 'Home & Garden', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400', link: '/products?category=home' },
              { name: 'Sports', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400', link: '/products?category=sports' },
              { name: 'Shoes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', link: '/products?category=shoes' },
              { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', link: '/products?category=accessories' },
            ].map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group relative overflow-hidden rounded-2xl aspect-square shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-primary-200"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <h3 className="text-white text-lg sm:text-xl font-bold drop-shadow-lg">{category.name}</h3>
                  <p className="text-white/90 text-xs sm:text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Shop now →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        </section>
        </LazySection>
      )}

      {/* Stats Section - Only show when NOT authenticated */}
      {!isAuthenticated && (
        <LazySection>
          <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
            <h3 className="text-gray-900 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4">
              Our customers are always happy
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Join thousands of satisfied customers who trust us for their shopping needs. We're committed to providing the best products and service.
            </p>
          </div>
          <div className="mt-8 sm:mt-12">
            <ul className="flex flex-col items-center justify-center gap-8 sm:gap-10 sm:flex-row sm:flex-wrap lg:divide-x lg:divide-gray-200">
              {[
                {
                  data: "35K+",
                  title: "Happy Customers"
                },
                {
                  data: "10K+",
                  title: "Products Sold"
                },
                {
                  data: "40+",
                  title: "Countries Served"
                },
                {
                  data: "30M+",
                  title: "Total Revenue"
                },
              ].map((item, idx) => (
                <li key={idx} className="text-center px-6 sm:px-8 lg:px-12 xl:px-16">
                  <h4 className="text-3xl sm:text-4xl lg:text-5xl text-primary-600 font-bold mb-2">{item.data}</h4>
                  <p className="text-sm sm:text-base font-medium text-gray-700">{item.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </section>
        </LazySection>
      )}

      {/* CTA Section - Only show when NOT authenticated */}
      {!isAuthenticated && (
        <LazySection>
          <section className="py-20 sm:py-24 lg:py-28" style={{ background: "linear-gradient(152.92deg, rgba(192, 132, 252, 0.2) 4.54%, rgba(232, 121, 249, 0.17) 34.2%, rgba(192, 132, 252, 0.1) 77.55%)" }}>
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto space-y-4 sm:space-y-5">
            <h3 className="text-primary-600 font-semibold text-sm sm:text-base uppercase tracking-wide">
              Premium Shopping Experience
            </h3>
            <p className="text-gray-900 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Start Shopping Today
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Discover amazing products at unbeatable prices. Enjoy free shipping on orders over $50, easy returns, and secure checkout. Join thousands of satisfied customers shopping with us.
            </p>
          </div>
          <div className="mt-8 sm:mt-10">
            <Link 
              to="/products" 
              className="inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-6 sm:px-8 text-white font-semibold bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              Shop Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
        </section>
        </LazySection>
      )}
    </div>
  )
}

export default Home

