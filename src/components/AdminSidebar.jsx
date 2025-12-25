import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { X, Menu as MenuIcon, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ConfirmationDialog from './ConfirmationDialog'

// NavLink component
const NavLink = ({ ...props }) => {
  const { children, href = '', className = '', active = '' } = props
  const [pathname, setPathname] = useState('/')
  const location = useLocation()

  const isActive = pathname === href || pathname.startsWith(href + '/')
  const activeClass = isActive ? active : ''

  useEffect(() => {
    setPathname(location.pathname)
  }, [location.pathname])

  return (
    <Link to={href} {...props} className={`${activeClass} ${className}`}>
      {children}
    </Link>
  )
}

// Title component
const Title = ({ children }) => (
  <h3 className="pb-3 px-4 font-medium text-gray-800 md:px-8">{children}</h3>
)

// Sections List
const SectionsList = ({ items, onLinkClick }) => (
  <div className="text-gray-600 px-4 md:px-8">
    <ul>
      {items?.map((item, idx) => (
        <li key={idx}>
          <NavLink
            href={item?.href}
            active="text-gray-900 border-indigo-600"
            className="block w-full py-2 px-4 border-l hover:border-indigo-600 hover:text-gray-900 duration-150"
            onClick={onLinkClick}
          >
            {item?.name}
          </NavLink>
        </li>
      ))}
    </ul>
  </div>
)

// Search Box component
const SearchBox = ({ ...props }) => (
  <div className="relative w-full">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-5 h-5 text-gray-400 absolute left-3 inset-y-0 my-auto"
    >
      <path
        fillRule="evenodd"
        d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
        clipRule="evenodd"
      />
    </svg>
    <input
      {...props}
      type="text"
      className="w-full pl-12 pr-3 py-2 bg-white text-sm text-gray-500 bg-transparent outline-none border ring-blue-600 focus:ring-2 shadow-sm rounded-lg duration-200"
    />
  </div>
)

const AdminSidebar = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, user } = useAuth()

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const handleLinkClick = () => {
    if (window.innerWidth < 640) {
      setIsMobileMenuOpen(false)
    }
  }

  const handleLogout = () => {
    setShowLogoutDialog(true)
  }

  const confirmLogout = () => {
    logout()
    navigate('/')
    setShowLogoutDialog(false)
  }

  const adminSections = {
    dashboard: [{ name: 'Dashboard', href: '/admin' }],
    userManagement: [
      { name: 'Monitor Users', href: '/admin/users' },
      { name: 'Remove Users', href: '/admin/users/remove' },
    ],
    products: [
      { name: 'Add Products', href: '/admin/products/new' },
      { name: 'All Products', href: '/admin/products' },
    ],
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg border border-gray-200 sm:hidden"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 sm:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`fixed z-40 top-0 left-0 w-full h-full border-r bg-white flex flex-col sm:w-80 transition-transform duration-200 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full sm:translate-x-0'
        }`}
      >
        <div className="flex-shrink-0">
          <div className="sticky top-0 space-y-8 bg-white">
            <div className="h-20 flex items-center justify-between px-4 border-b md:px-8">
              <Link to="/admin" className="flex-none" onClick={handleLinkClick}>
                <div className="text-xl sm:text-2xl font-bold text-indigo-600">Admin Panel</div>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="sm:hidden p-1 text-gray-500 hover:text-gray-700"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="px-4 md:px-8">
              <SearchBox
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto pb-32">
          <div className="text-[0.9rem] space-y-6 py-6">
            <div>
              <Title>Dashboard</Title>
              <SectionsList items={adminSections.dashboard} onLinkClick={handleLinkClick} />
            </div>
            <div>
              <Title>User Management</Title>
              <SectionsList items={adminSections.userManagement} onLinkClick={handleLinkClick} />
            </div>
            <div>
              <Title>Product Management</Title>
              <SectionsList items={adminSections.products} onLinkClick={handleLinkClick} />
            </div>
          </div>
        </div>
        
        {/* User Info and Logout - Sticky at bottom */}
        <div className="flex-shrink-0 border-t bg-white px-4 py-4 md:px-8">
          {user && (
            <div className="mb-3">
              <p className="text-sm font-medium text-gray-900">{user.name || user.email}</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </nav>
      <ConfirmationDialog
        isOpen={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
        onConfirm={confirmLogout}
        title="Logout"
        message="Are you sure you want to logout from the admin panel?"
        confirmText="Logout"
        cancelText="Cancel"
      />
    </>
  )
}

export default AdminSidebar
