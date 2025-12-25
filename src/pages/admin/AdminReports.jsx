import { Link, useLocation } from 'react-router-dom'
import { Home, BarChart3, TrendingUp, Users, FileText, Download, Calendar } from 'lucide-react'

const AdminReports = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/sales')) return 'Sales Reports'
    if (location.pathname.includes('/inventory')) return 'Inventory Reports'
    if (location.pathname.includes('/users')) return 'User Reports'
    if (location.pathname.includes('/custom')) return 'Custom Reports'
    if (location.pathname.includes('/export')) return 'Export Data'
    if (location.pathname.includes('/schedule')) return 'Schedule Reports'
    return 'Reports & Data Export'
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
            <TrendingUp className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Sales Reports</h3>
              <p className="text-sm text-gray-600">Generate sales reports with charts and analytics</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <BarChart3 className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Inventory Reports</h3>
              <p className="text-sm text-gray-600">Generate inventory reports and stock analysis</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Users className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">User Reports</h3>
              <p className="text-sm text-gray-600">Generate user activity and engagement reports</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <FileText className="text-purple-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Custom Reports</h3>
              <p className="text-sm text-gray-600">Create custom reports with filters and analytics</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Download className="text-orange-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Export Data</h3>
              <p className="text-sm text-gray-600">Download reports as CSV, Excel, or PDF</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Calendar className="text-red-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Schedule Reports</h3>
              <p className="text-sm text-gray-600">Schedule automatic report generation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminReports

