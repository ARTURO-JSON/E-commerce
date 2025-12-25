import { Link, useLocation } from 'react-router-dom'
import { Home, Settings, Palette, CreditCard, Truck, Receipt, Mail, Link as LinkIcon, Globe } from 'lucide-react'

const AdminSettings = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/general')) return 'General Settings'
    if (location.pathname.includes('/branding')) return 'Branding'
    if (location.pathname.includes('/payment')) return 'Payment Settings'
    if (location.pathname.includes('/shipping')) return 'Shipping Settings'
    if (location.pathname.includes('/tax')) return 'Tax Rules'
    if (location.pathname.includes('/email')) return 'Email SMTP'
    if (location.pathname.includes('/integrations')) return 'Integrations'
    if (location.pathname.includes('/preferences')) return 'System Preferences'
    return 'Settings & Configurations'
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
            <Settings className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">General Settings</h3>
              <p className="text-sm text-gray-600">Configure basic system settings</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Palette className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Branding</h3>
              <p className="text-sm text-gray-600">Configure site branding (logo, colors)</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <CreditCard className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Payment Settings</h3>
              <p className="text-sm text-gray-600">Manage payment methods and gateways</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Truck className="text-purple-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Shipping Settings</h3>
              <p className="text-sm text-gray-600">Configure shipping rules and options</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Receipt className="text-orange-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Tax Rules</h3>
              <p className="text-sm text-gray-600">Set tax rules and rates</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Mail className="text-red-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Email SMTP</h3>
              <p className="text-sm text-gray-600">Modify email SMTP settings</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <LinkIcon className="text-pink-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Integrations</h3>
              <p className="text-sm text-gray-600">Manage integrations (APIs, webhooks)</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Globe className="text-teal-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">System Preferences</h3>
              <p className="text-sm text-gray-600">Change timezone, currency, and system preferences</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSettings

