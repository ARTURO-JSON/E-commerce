import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, Minus, Plus, Home } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'
import { useProduct } from '../context/ProductContext'
import ProductReviews from '../components/ProductReviews'

const ProductDetail = () => {
  const { id } = useParams()
  const { getProductById, products } = useProduct()
  const product = getProductById(parseInt(id))
  const { addToCart } = useCart()
  const { isAuthenticated, openAuthModal } = useAuth()
  const { showToast } = useToast()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const isLiked = product ? isInWishlist(product.id) : false

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 transition-colors justify-center"
        >
          <Home size={20} />
          <span className="font-medium">Return to Home</span>
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h1>
        <Link to="/products" className="text-primary-600 hover:underline">
          Back to Products
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      openAuthModal()
      return
    }
    
    addToCart(product, quantity)
    showToast(`${quantity} x ${product.name} added to cart!`, 'success')
  }

  const relatedProducts = product
    ? products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 4)
    : []

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      {/* Return to Home Link */}
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-4 sm:mb-6 transition-colors text-sm sm:text-base group"
      >
        <Home size={18} className="group-hover:-translate-x-0.5 transition-transform" />
        <span className="font-medium">Return to Home</span>
      </Link>
      
      {/* Breadcrumb */}
      <nav className="text-xs sm:text-sm text-gray-600 mb-6 sm:mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary-600 transition-colors">Products</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-16">
        {/* Product Images */}
        <div>
          <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden mb-4 sm:mb-6 shadow-sm border border-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 tracking-tight leading-tight">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={`transition-colors ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm sm:text-base text-gray-600">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4 mb-3">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl sm:text-2xl text-gray-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>
            {product.freeShipping && (
              <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm sm:text-base bg-emerald-50 px-3 py-1.5 rounded-lg w-fit">
                <Truck size={16} />
                <span>Free Shipping</span>
              </div>
            )}
          </div>

          {/* Stock Availability */}
          {product.stock !== undefined && (
            <div className="mb-4 sm:mb-6">
              {product.inStock && product.stock > 0 ? (
                <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm sm:text-base bg-emerald-50 px-3 py-1.5 rounded-lg w-fit">
                  <span>✓ In Stock</span>
                  {product.stock < 10 && (
                    <span className="text-orange-600">({product.stock} left)</span>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600 font-medium text-sm sm:text-base bg-red-50 px-3 py-1.5 rounded-lg w-fit">
                  <span>✗ Out of Stock</span>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          <p className="text-gray-700 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">{product.description}</p>

          {/* Specifications */}
          {product.specifications && (
            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Specifications</h3>
              <div className="bg-gray-50 rounded-xl p-4 sm:p-5">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="border-b border-gray-200 pb-2 last:border-0">
                      <dt className="text-sm font-medium text-gray-600 mb-1">{key}</dt>
                      <dd className="text-sm font-semibold text-gray-900">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mb-6 sm:mb-8">
            <label className="block text-sm sm:text-base font-semibold text-gray-900 mb-3">
              Quantity
            </label>
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-primary-300 transition-all"
                aria-label="Decrease quantity"
              >
                <Minus size={18} />
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 sm:w-24 text-center border border-gray-200 rounded-xl py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 font-semibold text-gray-900"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-primary-300 transition-all"
                aria-label="Increase quantity"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3.5 sm:py-4 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base"
            >
              <ShoppingCart size={20} />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={() => {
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
              }}
              className={`px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl font-semibold border-2 transition-all flex items-center justify-center ${
                isLiked
                  ? 'border-red-500 text-red-500 bg-red-50 hover:bg-red-100 shadow-sm'
                  : 'border-gray-200 text-gray-700 hover:border-primary-600 hover:text-primary-600 hover:bg-primary-50'
              }`}
              aria-label={isLiked ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} strokeWidth={2} />
            </button>
          </div>

          {/* Features */}
          <div className="border-t border-gray-200 pt-6 sm:pt-8 space-y-4 sm:space-y-5">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="p-2 bg-primary-50 rounded-lg">
                <Truck className="text-primary-600" size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Free Shipping</h4>
                <p className="text-xs sm:text-sm text-gray-600">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="p-2 bg-primary-50 rounded-lg">
                <RotateCcw className="text-primary-600" size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Easy Returns</h4>
                <p className="text-xs sm:text-sm text-gray-600">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Shield className="text-primary-600 mt-1" size={20} />
              <div>
                <h4 className="font-semibold text-gray-900">Secure Payment</h4>
                <p className="text-sm text-gray-600">100% secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <ProductReviews productId={product.id} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/product/${relatedProduct.id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="aspect-square bg-gray-100 overflow-hidden">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {relatedProduct.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                      ${relatedProduct.price.toFixed(2)}
                    </span>
                    <div className="flex items-center">
                      <Star
                        size={14}
                        className="fill-yellow-400 text-yellow-400"
                      />
                      <span className="text-xs text-gray-600 ml-1">
                        {relatedProduct.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default ProductDetail


