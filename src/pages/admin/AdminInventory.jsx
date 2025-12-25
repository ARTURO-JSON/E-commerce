import { Link, useLocation } from 'react-router-dom'
import { Home, Database, AlertTriangle, TrendingUp, Edit, Eye } from 'lucide-react'

const AdminInventory = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/alerts')) return 'Low Stock Alerts'
    if (location.pathname.includes('/movements')) return 'Stock Movements'
    if (location.pathname.includes('/update')) return 'Update Stock'
    if (location.pathname.includes('/track')) return 'Track Inventory'
    return 'Inventory Management'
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
            <Database className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Stock Levels</h3>
              <p className="text-sm text-gray-600">View current stock levels for all products</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <AlertTriangle className="text-red-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Low Stock Alerts</h3>
              <p className="text-sm text-gray-600">Products running low on stock - automatic alerts</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Edit className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Update Stock</h3>
              <p className="text-sm text-gray-600">Manually update stock levels</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <TrendingUp className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Stock Movements</h3>
              <p className="text-sm text-gray-600">Track incoming and outgoing inventory</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Eye className="text-purple-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Track Inventory</h3>
              <p className="text-sm text-gray-600">Monitor inventory changes and auto-updates after purchase</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminInventory

