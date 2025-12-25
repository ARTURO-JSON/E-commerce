import { Link, useLocation } from 'react-router-dom'
import { Home, MessageSquare, Mail, UserCheck, Flag, MessageCircle } from 'lucide-react'

const AdminSupport = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/open')) return 'Open Tickets'
    if (location.pathname.includes('/assigned')) return 'Assigned Tickets'
    if (location.pathname.includes('/priorities')) return 'Ticket Priorities'
    if (location.pathname.includes('/respond')) return 'Respond to Tickets'
    return 'Support / Ticketing System'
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
            <MessageSquare className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">All Tickets</h3>
              <p className="text-sm text-gray-600">View all customer support tickets</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Mail className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Open Tickets</h3>
              <p className="text-sm text-gray-600">View tickets that need attention</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <UserCheck className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Assigned Tickets</h3>
              <p className="text-sm text-gray-600">Assign tickets to staff members</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Flag className="text-orange-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Ticket Priorities</h3>
              <p className="text-sm text-gray-600">Prioritize or label tickets</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <MessageCircle className="text-purple-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Respond to Tickets</h3>
              <p className="text-sm text-gray-600">Respond to tickets and close or reopen them</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSupport

