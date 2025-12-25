import { Link, useLocation } from 'react-router-dom'
import { Home, Users, User, ShoppingBag, MessageSquare, Flag, Ban } from 'lucide-react'

const AdminCustomers = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/profiles')) return 'Customer Profiles'
    if (location.pathname.includes('/orders')) return 'Customer Order History'
    if (location.pathname.includes('/tickets')) return 'Support Tickets'
    if (location.pathname.includes('/flagged')) return 'Flagged Accounts'
    if (location.pathname.includes('/ban')) return 'Ban Customers'
    return 'Customer Management'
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
            <Users className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">All Customers</h3>
              <p className="text-sm text-gray-600">View all customer accounts</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <User className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Customer Profiles</h3>
              <p className="text-sm text-gray-600">View detailed customer information</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <ShoppingBag className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Order History</h3>
              <p className="text-sm text-gray-600">View customer order history</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <MessageSquare className="text-purple-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Support Tickets</h3>
              <p className="text-sm text-gray-600">Manage customer support tickets</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Flag className="text-orange-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Flagged Accounts</h3>
              <p className="text-sm text-gray-600">View and manage flagged fraudulent accounts</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Ban className="text-red-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Ban Customers</h3>
              <p className="text-sm text-gray-600">Ban or restrict customer accounts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminCustomers

