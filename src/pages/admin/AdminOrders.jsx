import { Link, useLocation } from 'react-router-dom'
import { Home, ShoppingCart, Clock, Package, CheckCircle, XCircle, RefreshCw, Download } from 'lucide-react'

const AdminOrders = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/refunds')) return 'Refund Requests'
    if (location.pathname.includes('/export')) return 'Export Orders'
    return 'Order Management'
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 transition-colors text-sm sm:text-base group"
        >
          <Home size={18} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-medium">Return to Home</span>
        </Link>
      </div>

      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 tracking-tight">
        {getPageTitle()}
      </h1>

      <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <ShoppingCart className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">All Orders</h3>
              <p className="text-sm text-gray-600">View all customer orders</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Clock className="text-yellow-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Pending Orders</h3>
              <p className="text-sm text-gray-600">Orders awaiting processing</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Package className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Update Order Status</h3>
              <p className="text-sm text-gray-600">Change order status: pending → shipped → delivered</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <RefreshCw className="text-orange-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Process Refunds</h3>
              <p className="text-sm text-gray-600">Handle refund requests and process refunds</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Download className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Export Order Data</h3>
              <p className="text-sm text-gray-600">Download orders as CSV, Excel, or PDF</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminOrders

