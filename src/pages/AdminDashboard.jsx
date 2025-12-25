import { useEffect } from 'react'
import { useNavigate, useLocation, Routes, Route } from 'react-router-dom'
import { Home } from 'lucide-react'
import AdminSidebar from '../components/AdminSidebar'
import { useAuth } from '../context/AuthContext'
import { useOrder } from '../context/OrderContext'
import AdminOverview from './admin/AdminOverview'
import AdminUsers from './admin/AdminUsers'
import AdminProducts from './admin/AdminProducts'
import AdminOrders from './admin/AdminOrders'
import AdminInventory from './admin/AdminInventory'
import AdminCustomers from './admin/AdminCustomers'
import AdminPayments from './admin/AdminPayments'
import AdminNotifications from './admin/AdminNotifications'
import AdminReports from './admin/AdminReports'
import AdminContent from './admin/AdminContent'
import AdminMedia from './admin/AdminMedia'
import AdminSupport from './admin/AdminSupport'
import AdminSecurity from './admin/AdminSecurity'
import AdminSettings from './admin/AdminSettings'

const AdminDashboard = () => {
  const { isAuthenticated, isAdmin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!isAuthenticated || !isAdmin()) {
      navigate('/')
    }
  }, [isAuthenticated, isAdmin, navigate])

  useEffect(() => {
    // Hide header and footer when on admin pages
    const header = document.querySelector('header')
    const footer = document.querySelector('footer')
    if (header) header.style.display = 'none'
    if (footer) footer.style.display = 'none'

    return () => {
      if (header) header.style.display = ''
      if (footer) footer.style.display = ''
    }
  }, [location])

  if (!isAuthenticated || !isAdmin()) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 sm:ml-80 w-full">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">

          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/analytics" element={<AdminOverview />} />
            <Route path="/activity" element={<AdminOverview />} />
            <Route path="/users/*" element={<AdminUsers />} />
            <Route path="/products/*" element={<AdminProducts />} />
            <Route path="/orders/*" element={<AdminOrders />} />
            <Route path="/inventory/*" element={<AdminInventory />} />
            <Route path="/customers/*" element={<AdminCustomers />} />
            <Route path="/payments/*" element={<AdminPayments />} />
            <Route path="/notifications/*" element={<AdminNotifications />} />
            <Route path="/reports/*" element={<AdminReports />} />
            <Route path="/content/*" element={<AdminContent />} />
            <Route path="/media/*" element={<AdminMedia />} />
            <Route path="/support/*" element={<AdminSupport />} />
            <Route path="/security/*" element={<AdminSecurity />} />
            <Route path="/settings/*" element={<AdminSettings />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
