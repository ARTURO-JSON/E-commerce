import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProductCarousel = ({ products }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const carouselRef = useRef(null)
  const { openAuthModal } = useAuth()

  // Minimum swipe distance (in pixels)
  const minSwipeDistance = 50

  // Auto-rotate carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [products.length])

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  // Touch handlers for swipe
  const onTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      goToNext()
    }
    if (isRightSwipe) {
      goToPrevious()
    }
  }

  if (products.length === 0) return null

  const currentProduct = products[currentIndex]
  const discountPercentage = currentProduct.discount || 0
  const originalPrice = currentProduct.originalPrice || currentProduct.price

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900">
      {/* Orange accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-orange-500 z-10"></div>

      <div className="max-w-screen-xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        <div 
          ref={carouselRef}
          className="relative"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Carousel Content */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              {/* Product Image */}
              <div className="relative order-2 md:order-1">
                <div className="relative bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 shadow-2xl">
                  <div className="aspect-square bg-white rounded-lg sm:rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={currentProduct.image}
                      alt={currentProduct.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {/* Discount Badge */}
                  {discountPercentage > 0 && (
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-orange-500 text-white px-2 sm:px-3 md:px-4 py-1 sm:py-2 rounded-full font-bold text-xs sm:text-sm md:text-base shadow-lg">
                      {discountPercentage}% OFF
                    </div>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="order-1 md:order-2 text-white space-y-3 sm:space-y-4 md:space-y-6">
                <div>
                  <p className="text-orange-300 text-xs sm:text-sm md:text-base font-semibold uppercase tracking-wider mb-2">
                    Holiday Savings
                  </p>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-3 sm:mb-4">
                    {currentProduct.name}
                  </h2>
                  {discountPercentage > 0 && (
                    <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white/90 mb-2">
                      Now ${currentProduct.price.toFixed(2)}
                    </p>
                  )}
                  {discountPercentage > 0 && originalPrice > currentProduct.price && (
                    <p className="text-base sm:text-lg md:text-xl text-white/70 line-through">
                      Was ${originalPrice.toFixed(2)}
                    </p>
                  )}
                </div>

                <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg">
                  {currentProduct.description || 'Premium quality product with exceptional features.'}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                  <Link
                    to={`/product/${currentProduct.id}`}
                    className="inline-flex items-center justify-center gap-2 py-2.5 sm:py-3 px-5 sm:px-6 md:px-8 bg-white text-emerald-900 font-bold rounded-full hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 text-xs sm:text-sm md:text-base"
                  >
                    Shop Now
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5">
                      <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                    </svg>
                  </Link>
                  <button
                    onClick={openAuthModal}
                    className="inline-flex items-center justify-center gap-2 py-2.5 sm:py-3 px-5 sm:px-6 md:px-8 bg-emerald-800/50 backdrop-blur-sm text-white font-semibold rounded-full border-2 border-white/30 hover:bg-emerald-800 hover:border-white/50 transition-all duration-200 text-xs sm:text-sm md:text-base"
                  >
                    Sign In for More Deals
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center items-center gap-2 mt-6 sm:mt-8 md:mt-10">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'bg-white w-6 sm:w-8 h-2 sm:h-3'
                  : 'bg-white/50 w-2 sm:w-3 h-2 sm:h-3 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductCarousel

