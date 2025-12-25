import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const AdminRouteGuard = ({ children }) => {
  const { isAuthenticated, isAdmin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const userIsAdmin = isAdmin()

  useEffect(() => {
    // If user is authenticated and is an admin, redirect them to admin dashboard
    if (isAuthenticated && userIsAdmin) {
      // Only redirect if not already on an admin route
      if (!location.pathname.startsWith('/admin')) {
        navigate('/admin', { replace: true })
      }
    }
  }, [isAuthenticated, userIsAdmin, navigate, location.pathname])

  // If user is admin, don't render the frontend content
  if (isAuthenticated && userIsAdmin) {
    return null
  }

  return children
}

export default AdminRouteGuard

