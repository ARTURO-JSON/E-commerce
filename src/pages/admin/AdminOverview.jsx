import { Link } from 'react-router-dom'
import { ShoppingCart, DollarSign, Users, TrendingUp, Package, AlertCircle } from 'lucide-react'
import { useOrder } from '../../context/OrderContext'
import { useProduct } from '../../context/ProductContext'
import { useUserManagement } from '../../context/UserContext'

const AdminOverview = () => {
  const { orders } = useOrder()
  const { products, getTotalProducts, getLowStockProducts, getOutOfStockProducts } = useProduct()
  const { users, getTotalUsers, getActiveUsers } = useUserManagement()

  // Real-time order stats
  const totalOrders = orders.length
  const pendingOrders = orders.filter((o) => o.status === 'processing' || o.status === 'pending').length
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0)
  const shippedOrders = orders.filter((o) => o.status === 'shipped').length
  const completedOrders = orders.filter((o) => o.status === 'completed' || o.status === 'delivered').length
  
  // Real-time product stats
  const totalProducts = getTotalProducts()
  const lowStockProducts = getLowStockProducts().length
  const outOfStockProducts = getOutOfStockProducts().length
  const inStockProducts = totalProducts - outOfStockProducts
  
  // Real-time user stats
  const totalUsers = getTotalUsers()
  const activeUsers = getActiveUsers()
  const inactiveUsers = totalUsers - activeUsers

  // Recent orders (last 5)
  const recentOrders = orders.slice(0, 5).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  // Calculate today's revenue
  const todayRevenue = orders
    .filter((order) => {
      const orderDate = new Date(order.createdAt)
      const today = new Date()
      return orderDate.toDateString() === today.toDateString()
    })
    .reduce((sum, order) => sum + (order.total || 0), 0)

  // Calculate this month's revenue
  const thisMonthRevenue = orders
    .filter((order) => {
      const orderDate = new Date(order.createdAt)
      const now = new Date()
      return orderDate.getMonth() === now.getMonth() && orderDate.getFullYear() === now.getFullYear()
    })
    .reduce((sum, order) => sum + (order.total || 0), 0)

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 tracking-tight">
        Dashboard Overview
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
        {/* Total Orders */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-600">Total Orders</h3>
            <div className="p-1.5 sm:p-2 bg-indigo-50 rounded-lg">
              <ShoppingCart className="text-indigo-600" size={18} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{totalOrders}</p>
          <p className="text-xs text-gray-500 mt-1">All time orders</p>
        </div>

        {/* Total Revenue */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-600">Total Revenue</h3>
            <div className="p-1.5 sm:p-2 bg-green-50 rounded-lg">
              <DollarSign className="text-green-600" size={18} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            ${totalRevenue.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 mt-1">All time revenue</p>
        </div>

        {/* Total Products */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-600">Total Products</h3>
            <div className="p-1.5 sm:p-2 bg-blue-50 rounded-lg">
              <Package className="text-blue-600" size={18} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{totalProducts}</p>
          <p className="text-xs text-gray-500 mt-1">
            {inStockProducts} in stock, {outOfStockProducts} out
          </p>
        </div>

        {/* Total Users */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-600">Total Users</h3>
            <div className="p-1.5 sm:p-2 bg-purple-50 rounded-lg">
              <Users className="text-purple-600" size={18} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{totalUsers}</p>
          <p className="text-xs text-gray-500 mt-1">{activeUsers} active</p>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
        {/* Pending Orders */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-600">Pending Orders</h3>
            <div className="p-1.5 bg-yellow-50 rounded-lg">
              <AlertCircle className="text-yellow-600" size={16} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{pendingOrders}</p>
          <p className="text-xs text-gray-500 mt-1">Requires attention</p>
        </div>

        {/* Today's Revenue */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-600">Today's Revenue</h3>
            <div className="p-1.5 bg-green-50 rounded-lg">
              <TrendingUp className="text-green-600" size={16} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">${todayRevenue.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-1">This month: ${thisMonthRevenue.toFixed(2)}</p>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-600">Low Stock</h3>
            <div className="p-1.5 bg-orange-50 rounded-lg">
              <AlertCircle className="text-orange-600" size={16} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{lowStockProducts}</p>
          <p className="text-xs text-gray-500 mt-1">Products need restocking</p>
        </div>

        {/* Shipped Orders */}
        <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-600">Shipped</h3>
            <div className="p-1.5 bg-blue-50 rounded-lg">
              <Package className="text-blue-600" size={16} />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{shippedOrders}</p>
          <p className="text-xs text-gray-500 mt-1">{completedOrders} completed</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 mb-6 sm:mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            View all →
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No orders yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Order #</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{order.orderNumber}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {order.shippingAddress?.name || 'Guest'}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      ${order.total?.toFixed(2) || '0.00'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        order.status === 'completed' || order.status === 'delivered'
                          ? 'bg-green-100 text-green-800'
                          : order.status === 'shipped'
                          ? 'bg-blue-100 text-blue-800'
                          : order.status === 'processing'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        <Link
          to="/admin/users"
          className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-all hover:border-indigo-200"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 bg-indigo-50 rounded-lg flex-shrink-0">
              <Users className="text-indigo-600" size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">User Management</h3>
              <p className="text-xs sm:text-sm text-gray-600">Manage {totalUsers} users</p>
            </div>
          </div>
        </Link>

        <Link
          to="/admin/products"
          className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-all hover:border-indigo-200"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 bg-indigo-50 rounded-lg flex-shrink-0">
              <Package className="text-indigo-600" size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Product Management</h3>
              <p className="text-xs sm:text-sm text-gray-600">Manage {totalProducts} products</p>
            </div>
          </div>
        </Link>

        <Link
          to="/admin/orders"
          className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6 hover:shadow-md transition-all hover:border-indigo-200"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 bg-yellow-50 rounded-lg flex-shrink-0">
              <ShoppingCart className="text-yellow-600" size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">Order Management</h3>
              <p className="text-xs sm:text-sm text-gray-600">View {totalOrders} orders</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default AdminOverview
