import { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    ShoppingBag,
    Heart,
    Package,
    Star,
    ArrowRight,
    ShoppingCart,
    User,
    Settings,
    TrendingUp,
    Sparkles,
    CheckCircle,
    Gift
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useOrder } from '../context/OrderContext'
import { useWishlist } from '../context/WishlistContext'
import { useProduct } from '../context/ProductContext'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

const UserDashboard = () => {
    const { isAuthenticated, user } = useAuth()
    const { orders } = useOrder()
    const { wishlist } = useWishlist()
    const { products } = useProduct()
    const { getCartItemCount } = useCart()
    const navigate = useNavigate()

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/')
        }
    }, [isAuthenticated, navigate])

    // Filter orders by current user
    const userOrders = useMemo(() => {
        if (!user?.email) return []
        return orders.filter(order =>
            order.shippingInfo?.email?.toLowerCase() === user.email.toLowerCase() ||
            order.userEmail?.toLowerCase() === user.email.toLowerCase()
        )
    }, [orders, user])

    // Get featured products
    const featuredProducts = useMemo(() => {
        return products.filter(p => p.featured).slice(0, 8)
    }, [products])

    // Get recommended products (products not in orders)
    const recommendedProducts = useMemo(() => {
        const orderedProductIds = new Set()
        userOrders.forEach(order => {
            order.items?.forEach(item => {
                if (item.id) orderedProductIds.add(item.id)
            })
        })

        return products
            .filter(product => !orderedProductIds.has(product.id))
            .slice(0, 4)
    }, [products, userOrders])

    const isNewUser = userOrders.length === 0 && wishlist.length === 0

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl shadow-lg p-8 mb-8 text-white">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Sparkles className="text-yellow-300" size={24} />
                                <span className="text-primary-100 text-sm font-medium">Welcome to eMat</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-bold mb-2">
                                Welcome{user?.name ? `, ${user.name}` : ''}!
                            </h1>
                            <p className="text-primary-100 text-lg">
                                {isNewUser
                                    ? "Start exploring our amazing products and exclusive deals"
                                    : "Discover our latest products and continue your shopping journey"
                                }
                            </p>
                        </div>
                        {isNewUser && (
                            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                                <Gift className="text-yellow-300" size={20} />
                                <span className="font-semibold">New Member Bonus!</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <Link
                        to="/cart"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <ShoppingCart className="text-primary-600" size={24} />
                            {getCartItemCount() > 0 && (
                                <span className="bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {getCartItemCount()}
                                </span>
                            )}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{getCartItemCount()}</h3>
                        <p className="text-sm text-gray-600">Items in Cart</p>
                    </Link>

                    <Link
                        to="/orders"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <Package className="text-blue-600" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{userOrders.length}</h3>
                        <p className="text-sm text-gray-600">Total Orders</p>
                    </Link>

                    <Link
                        to="/wishlist"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <Heart className="text-red-600" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{wishlist.length}</h3>
                        <p className="text-sm text-gray-600">Wishlist Items</p>
                    </Link>

                    <Link
                        to="/profile"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <User className="text-green-600" size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">Profile</h3>
                        <p className="text-sm text-gray-600">Manage Account</p>
                    </Link>
                </div>

                {/* Getting Started Guide for New Users */}
                {isNewUser && (
                    <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingUp className="text-primary-600" size={20} />
                            <h2 className="text-xl font-bold text-gray-900">Getting Started</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex items-start gap-3 p-4 bg-primary-50 rounded-lg">
                                <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                                    1
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Browse Products</h3>
                                    <p className="text-sm text-gray-600 mb-2">Explore our wide range of products</p>
                                    <Link to="/products" className="text-primary-600 text-sm font-medium hover:underline">
                                        Shop Now →
                                    </Link>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                                    2
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Add to Cart</h3>
                                    <p className="text-sm text-gray-600 mb-2">Save your favorite items</p>
                                    <Link to="/products" className="text-blue-600 text-sm font-medium hover:underline">
                                        Browse →
                                    </Link>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                                <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                                    3
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Checkout</h3>
                                    <p className="text-sm text-gray-600 mb-2">Complete your purchase securely</p>
                                    <Link to="/cart" className="text-green-600 text-sm font-medium hover:underline">
                                        View Cart →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <Link
                        to="/products"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200 group"
                    >
                        <ShoppingBag className="text-primary-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
                        <h3 className="font-semibold text-gray-900 mb-1">Shop Products</h3>
                        <p className="text-sm text-gray-600">Browse our catalog</p>
                    </Link>

                    <Link
                        to="/wishlist"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200 group"
                    >
                        <Heart className="text-red-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
                        <h3 className="font-semibold text-gray-900 mb-1">My Wishlist</h3>
                        <p className="text-sm text-gray-600">Saved items</p>
                    </Link>

                    <Link
                        to="/orders"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200 group"
                    >
                        <Package className="text-blue-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
                        <h3 className="font-semibold text-gray-900 mb-1">My Orders</h3>
                        <p className="text-sm text-gray-600">Track your orders</p>
                    </Link>

                    <Link
                        to="/profile"
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all border border-gray-100 hover:border-primary-200 group"
                    >
                        <Settings className="text-gray-600 mb-3 group-hover:scale-110 transition-transform" size={28} />
                        <h3 className="font-semibold text-gray-900 mb-1">Settings</h3>
                        <p className="text-sm text-gray-600">Manage account</p>
                    </Link>
                </div>

                {/* Featured Products */}
                {featuredProducts.length > 0 && (
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">Featured Products</h2>
                                <p className="text-gray-600">Handpicked items just for you</p>
                            </div>
                            <Link
                                to="/products"
                                className="text-primary-600 font-semibold hover:text-primary-700 flex items-center gap-2 group"
                            >
                                <span>View All</span>
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Recommended Products */}
                {recommendedProducts.length > 0 && (
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">Recommended for You</h2>
                                <p className="text-gray-600">Based on your preferences</p>
                            </div>
                            <Link
                                to="/products"
                                className="text-primary-600 font-semibold hover:text-primary-700 flex items-center gap-2 group"
                            >
                                <span>View All</span>
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {recommendedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Recent Orders (if any) */}
                {userOrders.length > 0 && (
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-1">Recent Orders</h2>
                                <p className="text-sm text-gray-600">Your latest purchases</p>
                            </div>
                            <Link
                                to="/orders"
                                className="text-primary-600 font-semibold hover:text-primary-700 flex items-center gap-2 group text-sm"
                            >
                                <span>View All</span>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {userOrders.slice(0, 3).map((order) => (
                                <Link
                                    key={order.id}
                                    to={`/orders/${order.id}`}
                                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-sm transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary-100 rounded-lg p-3">
                                            <Package className="text-primary-600" size={20} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">
                                                Order #{order.orderNumber || order.id.slice(-8)}
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                {new Date(order.createdAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">${(order.total || 0).toFixed(2)}</p>
                                        <span className={`text-xs px-2 py-1 rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {order.status?.charAt(0).toUpperCase() + order.status?.slice(1) || 'Processing'}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default UserDashboard

