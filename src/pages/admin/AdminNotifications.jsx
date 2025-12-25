import { Link, useLocation } from 'react-router-dom'
import { Home, Bell, Send, FileText, History, Mail } from 'lucide-react'

const AdminNotifications = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/send')) return 'Send Notification'
    if (location.pathname.includes('/templates')) return 'Email Templates'
    if (location.pathname.includes('/logs')) return 'Notification Logs'
    if (location.pathname.includes('/email')) return 'Email Settings'
    if (location.pathname.includes('/announcements')) return 'Announcements'
    return 'Notification Management'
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
            <Send className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Send Notification</h3>
              <p className="text-sm text-gray-600">Send notifications or announcements to users</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <FileText className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Email Templates</h3>
              <p className="text-sm text-gray-600">Manage message templates for emails</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <History className="text-gray-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Notification Logs</h3>
              <p className="text-sm text-gray-600">View notification history and logs</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Mail className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Email Settings</h3>
              <p className="text-sm text-gray-600">Configure email alerts and SMTP settings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminNotifications

