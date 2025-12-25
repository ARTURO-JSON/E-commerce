import { Link, useNavigate } from 'react-router-dom'
import { Home, Package, Truck, CheckCircle, Clock, XCircle, Eye } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { useAuth } from '../context/AuthContext'

const OrderHistory = () => {
  const { orders } = useOrder()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (!isAuthenticated) {
    navigate('/')
    return null
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="text-green-600" size={20} />
      case 'shipped':
        return <Truck className="text-blue-600" size={20} />
      case 'processing':
        return <Clock className="text-yellow-600" size={20} />
      case 'cancelled':
        return <XCircle className="text-red-600" size={20} />
      default:
        return <Package className="text-gray-600" size={20} />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'shipped':
        return 'bg-blue-100 text-blue-800'
      case 'processing':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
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

      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 tracking-tight">
        Order History
      </h1>

      {orders.length === 0 ? (
        <div className="max-w-2xl mx-auto text-center py-12 sm:py-16">
          <Package size={48} className="mx-auto text-gray-300 mb-3 sm:mb-4" />
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">No orders yet</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Start shopping to see your orders here!</p>
          <Link
            to="/products"
            className="inline-block bg-primary-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-sm sm:text-base"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4 md:space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 truncate">
                      Order #{order.orderNumber}
                    </h3>
                    <span
                      className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Placed on {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  {order.trackingNumber && (
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                      Tracking: <span className="font-semibold">{order.trackingNumber}</span>
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {getStatusIcon(order.status)}
                  <span className="text-base sm:text-lg md:text-xl font-bold text-gray-900">
                    ${order.total?.toFixed(2) || '0.00'}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 sm:pt-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Items:</p>
                    <div className="space-y-1">
                      {order.items?.slice(0, 3).map((item, idx) => (
                        <p key={idx} className="text-xs sm:text-sm text-gray-600 truncate">
                          {item.quantity}x {item.name}
                        </p>
                      ))}
                      {order.items?.length > 3 && (
                        <p className="text-xs sm:text-sm text-gray-500">
                          +{order.items.length - 3} more items
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/order/${order.id}`)}
                    className="flex items-center gap-2 px-3 sm:px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors font-medium text-xs sm:text-sm md:text-base self-start sm:self-auto"
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrderHistory

