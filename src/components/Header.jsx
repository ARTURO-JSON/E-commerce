import { useState, useRef, useEffect } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { ShoppingCart } from "lucide-react"
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useNavigation } from '../context/NavigationContext'
import AnimatedSignInButton from './AnimatedSignInButton'

// Profile Dropdown
const ProfileDropDown = ({ class: className }) => {
  const [state, setState] = useState(false)
  const profileRef = useRef()
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const { startNavigation } = useNavigation()

  const navigation = [
    { title: "Dashboard", path: "/dashboard" },
    { title: "Settings", path: "/profile" },
    { title: "Log out", path: "#", isLogout: true },
  ]

  const handleNavigation = (item) => {
    if (item.isLogout) {
      logout()
      navigate('/')
      setState(false)
    } else {
      startNavigation()
      navigate(item.path)
      setState(false)
    }
  }

  useEffect(() => {
    const handleDropDown = (e) => {
      if (!profileRef.current.contains(e.target)) setState(false)
    }
    document.addEventListener('click', handleDropDown)
    return () => document.removeEventListener('click', handleDropDown)
  }, [])

  if (!isAuthenticated) {
    return null
  }

  const userAvatar = user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=0ea5e9&color=fff`

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center space-x-4">
        <button 
          ref={profileRef} 
          className="w-10 h-10 outline-none rounded-full ring-offset-2 ring-gray-200 ring-2 lg:focus:ring-indigo-600"
          onClick={() => setState(!state)}
        >
          <img
            src={userAvatar}
            className="w-full h-full rounded-full"
            alt={user?.name || 'User'}
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=0ea5e9&color=fff`
            }}
          />
        </button>
        <div className="lg:hidden">
          <span className="block">{user?.name || 'User'}</span>
          <span className="block text-sm text-gray-500">{user?.email || ''}</span>
        </div>
      </div>
      <ul className={`bg-white top-12 right-0 mt-5 space-y-5 lg:absolute lg:border lg:rounded-md lg:text-sm lg:w-52 lg:shadow-md lg:space-y-0 lg:mt-0 ${state ? '' : 'lg:hidden'}`}>
        {navigation.map((item, idx) => (
          <li key={idx}>
            <button
              onClick={() => handleNavigation(item)}
              className="block text-gray-600 lg:hover:bg-gray-50 lg:p-2.5 w-full text-left"
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const Header = () => {
  const [menuState, setMenuState] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, openAuthModal } = useAuth()
  const { getCartItemCount } = useCart()
  const { startNavigation } = useNavigation()

  const navigation = [
    { title: "Electronics", path: "/products?category=electronics" },
    { title: "Clothing", path: "/products?category=clothing" },
    { title: "Home", path: "/products?category=home" },
    { title: "Sports", path: "/products?category=sports" },
    { title: "Shoes", path: "/products?category=shoes" },
    { title: "Accessories", path: "/products?category=accessories" },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      startNavigation()
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setMenuState(false)
    }
  }

  return (
    <>
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="flex items-center space-x-8 py-3 px-4 max-w-screen-xl mx-auto md:px-8">
          <div className="flex-none lg:flex-initial">
            <Link to="/" onClick={() => startNavigation()} className="flex items-center space-x-2 sm:space-x-3">
              <img 
                src="/images/ecart.jpeg" 
                alt="eMat" 
                className="h-8 sm:h-10 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              <div className="text-xl sm:text-2xl font-bold text-primary-600 tracking-tight">eMat</div>
            </Link>
          </div>
          <div className="flex-1 flex items-center justify-between">
            <div className={`bg-white absolute z-20 w-full top-16 left-0 p-4 border-b lg:static lg:block lg:border-none ${menuState ? '' : 'hidden'}`}>
              <ul className="mt-12 space-y-5 lg:flex lg:space-x-6 lg:space-y-0 lg:mt-0">
                {navigation.map((item, idx) => (
                  <li key={idx} className="text-gray-600 hover:text-gray-900">
                    <Link 
                      to={item.path}
                      onClick={() => {
                        startNavigation()
                        setMenuState(false)
                      }}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              {isAuthenticated ? (
                <ProfileDropDown 
                  class="mt-5 pt-5 border-t lg:hidden"
                />
              ) : (
                <div className="mt-5 pt-5 border-t lg:hidden">
                  <AnimatedSignInButton onClick={openAuthModal}>
                    Signin/Signup
                  </AnimatedSignInButton>
                </div>
              )}
            </div>
            <div className="flex-1 flex items-center justify-end space-x-2 sm:space-x-6">
              <form onSubmit={handleSearch} className="flex items-center space-x-2 border rounded-md p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-none text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  className="w-full outline-none appearance-none placeholder-gray-500 text-gray-500 sm:w-auto"
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
              {isAuthenticated && (
                <Link
                  to="/cart"
                  onClick={() => {
                    startNavigation()
                    setMenuState(false)
                  }}
                  className="relative flex items-center space-x-2 text-gray-800 hover:text-gray-900"
                >
                  <ShoppingCart size={24} />
                  {getCartItemCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {getCartItemCount()}
                    </span>
                  )}
                  <span className="hidden sm:block text-sm">Cart</span>
                </Link>
              )}
              {isAuthenticated ? (
                <ProfileDropDown class="hidden lg:block" />
              ) : (
                <div className="hidden lg:block">
                  <AnimatedSignInButton onClick={openAuthModal}>
                    Signin/Signup
                  </AnimatedSignInButton>
                </div>
              )}
              <button 
                className="outline-none text-gray-400 block lg:hidden"
                onClick={() => setMenuState(!menuState)}
              >
                {menuState ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Header
