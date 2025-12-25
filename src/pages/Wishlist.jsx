import { Link } from 'react-router-dom'
import { Home, Heart, ShoppingCart, Trash2 } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import ProductCard from '../components/ProductCard'

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { isAuthenticated, openAuthModal } = useAuth()
  const { showToast } = useToast()

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      openAuthModal()
      return
    }
    addToCart(product, 1)
    showToast(`${product.name} added to cart!`, 'success')
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 transition-colors text-sm sm:text-base group"
        >
          <Home size={18} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-medium">Return to Home</span>
        </Link>
        <div className="max-w-2xl mx-auto text-center py-16">
          <Heart size={64} className="mx-auto text-gray-300 mb-4" />
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Please Sign In</h1>
          <p className="text-gray-600 mb-6">Sign in to view your wishlist</p>
          <button
            onClick={openAuthModal}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Sign In
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 sm:mb-8 transition-colors text-sm sm:text-base group"
      >
        <Home size={18} className="group-hover:-translate-x-0.5 transition-transform" />
        <span className="font-medium">Return to Home</span>
      </Link>

      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
          My Wishlist
        </h1>
        {wishlist.length > 0 && (
          <span className="text-sm sm:text-base text-gray-600">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
          </span>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="max-w-2xl mx-auto text-center py-16">
          <Heart size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Start adding items you love to your wishlist!</p>
          <Link
            to="/products"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
          {wishlist.map((product) => (
            <div key={product.id} className="relative group">
              <ProductCard product={product} />
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:bg-white transition-all text-red-500 hover:scale-110"
                aria-label="Remove from wishlist"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist

