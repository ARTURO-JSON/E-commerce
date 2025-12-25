import { Link, useLocation } from 'react-router-dom'
import { Home, Shield, FileText, Key, AlertTriangle } from 'lucide-react'

const AdminSecurity = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/audit')) return 'Audit Logs'
    if (location.pathname.includes('/tokens')) return 'Access Tokens'
    if (location.pathname.includes('/api-keys')) return 'API Keys'
    if (location.pathname.includes('/alerts')) return 'Suspicious Activity'
    return 'Security & Audit Logging'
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
            <FileText className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Audit Logs</h3>
              <p className="text-sm text-gray-600">View all admin actions (add, edit, delete)</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Key className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Access Tokens</h3>
              <p className="text-sm text-gray-600">Manage access tokens and authentication</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Shield className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">API Keys</h3>
              <p className="text-sm text-gray-600">Manage API keys and integrations</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <AlertTriangle className="text-red-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Suspicious Activity</h3>
              <p className="text-sm text-gray-600">View alerts for suspicious activities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSecurity

