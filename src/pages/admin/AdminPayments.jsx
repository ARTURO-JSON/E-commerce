import { Link, useLocation } from 'react-router-dom'
import { Home, DollarSign, CreditCard, RefreshCw, XCircle, Filter } from 'lucide-react'

const AdminPayments = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/methods')) return 'Payment Methods'
    if (location.pathname.includes('/refunds')) return 'Refunds'
    if (location.pathname.includes('/failed')) return 'Failed Payments'
    if (location.pathname.includes('/filter')) return 'Filter Transactions'
    return 'Payment & Transaction Management'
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
            <DollarSign className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">All Transactions</h3>
              <p className="text-sm text-gray-600">View all payment transactions</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <CreditCard className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Payment Methods</h3>
              <p className="text-sm text-gray-600">Manage payment gateway integrations</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <RefreshCw className="text-orange-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Refunds</h3>
              <p className="text-sm text-gray-600">Process and manage refunds</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <XCircle className="text-red-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Failed Payments</h3>
              <p className="text-sm text-gray-600">View and handle failed payment attempts</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Filter className="text-purple-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Filter Transactions</h3>
              <p className="text-sm text-gray-600">Filter by date, user, status, and payment method</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPayments

