import { Link } from 'react-router-dom'
import { ShoppingCart, Heart, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'
import { useState } from 'react'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { isAuthenticated, openAuthModal } = useAuth()
  const { showToast } = useToast()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [isHovered, setIsHovered] = useState(false)
  const isLiked = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!isAuthenticated) {
      openAuthModal()
      return
    }
    
    addToCart(product, 1)
    showToast(`${product.name} added to cart!`, 'success')
  }

  const handleLike = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isAuthenticated) {
      openAuthModal()
      return
    }
    if (isLiked) {
      removeFromWishlist(product.id)
      showToast('Removed from wishlist', 'success')
    } else {
      addToWishlist(product)
      showToast('Added to wishlist', 'success')
    }
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-primary-200 hover:shadow-lg transition-all duration-300 ease-out block cursor-pointer touch-manipulation"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
          loading="lazy"
        />
        <div
          className={`absolute top-3 right-3 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          <button
            onClick={handleLike}
            className={`p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-white transition-all ${
              isLiked ? 'text-red-500 scale-110' : 'text-gray-600 hover:scale-110'
            }`}
          >
            <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} strokeWidth={2} />
          </button>
        </div>
        {product.discount && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-2.5 py-1 rounded-md text-xs font-bold shadow-lg">
            -{product.discount}% OFF
          </div>
        )}
        <div
          className={`absolute bottom-0 left-0 right-0 bg-white/98 backdrop-blur-sm p-4 transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'
          }`}
        >
          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white py-2.5 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <ShoppingCart size={18} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
      <div className="p-5 space-y-2.5">
        <h3 className="font-semibold text-gray-900 text-[15px] leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={13}
              className={`transition-colors ${
                i < Math.floor(product.rating)
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-gray-200'
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-0.5">({product.reviews})</span>
        </div>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        {product.freeShipping && (
          <div className="flex items-center gap-1.5 pt-1">
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              ✓ Free Shipping
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}

export default ProductCard

