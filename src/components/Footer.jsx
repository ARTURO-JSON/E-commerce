import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Footer = () => {
  const { isAuthenticated } = useAuth()

  const categories = [
    { title: "Electronics", path: "/products?category=electronics" },
    { title: "Clothing", path: "/products?category=clothing" },
    { title: "Home", path: "/products?category=home" },
    { title: "Sports", path: "/products?category=sports" },
    { title: "Shoes", path: "/products?category=shoes" },
    { title: "Accessories", path: "/products?category=accessories" },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-5">
              <img 
                src="/images/ecart.jpeg" 
                alt="eMat" 
                className="h-8 sm:h-10 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              <h3 className="text-white text-xl sm:text-2xl font-bold tracking-tight hover:text-primary-400 transition-colors">eMat</h3>
            </Link>
            <p className="text-sm sm:text-base text-gray-400 mb-5 sm:mb-6 leading-relaxed max-w-sm">
              Your one-stop shop for all your needs. Quality products at unbeatable prices with fast shipping and excellent customer service.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" aria-label="Facebook" className="hover:text-primary-400 transition-colors p-2 hover:bg-gray-800 rounded-lg">
                <Facebook size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-primary-400 transition-colors p-2 hover:bg-gray-800 rounded-lg">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-primary-400 transition-colors p-2 hover:bg-gray-800 rounded-lg">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-primary-400 transition-colors p-2 hover:bg-gray-800 rounded-lg">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Shop by Category */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-base sm:text-lg">Shop by Category</h4>
            <ul className="space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category.path}>
                  <Link to={category.path} className="hover:text-primary-400 transition-colors inline-block">
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-base sm:text-lg">Quick Links</h4>
            <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base mb-6">
              <li>
                <Link to="/" className="hover:text-primary-400 transition-colors inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-primary-400 transition-colors inline-block">
                  All Products
                </Link>
              </li>
              {isAuthenticated && (
                <>
                  <li>
                    <Link to="/cart" className="hover:text-primary-400 transition-colors inline-block">
                      Shopping Cart
                    </Link>
                  </li>
                  <li>
                    <Link to="/wishlist" className="hover:text-primary-400 transition-colors inline-block">
                      Wishlist
                    </Link>
                  </li>
                  <li>
                    <Link to="/orders" className="hover:text-primary-400 transition-colors inline-block">
                      Order History
                    </Link>
                  </li>
                </>
              )}
            </ul>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-base sm:text-lg mt-6">Customer Service</h4>
            <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base">
              <li>
                <Link to="/help" className="hover:text-primary-400 transition-colors inline-block">
                  Help & FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-5 text-base sm:text-lg">Contact Us</h4>
            <ul className="space-y-3 sm:space-y-3.5 text-sm sm:text-base mb-6">
              <li className="flex items-center space-x-2.5">
                <Mail size={16} className="text-primary-400 flex-shrink-0" />
                <a href="mailto:support@emat.com" className="hover:text-primary-400 transition-colors">
                  support@emat.com
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone size={16} className="text-primary-400 flex-shrink-0" />
                <a href="tel:18003628" className="hover:text-primary-400 transition-colors">
                  1-800-eMat
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <h5 className="text-white font-semibold mb-3 text-sm sm:text-base">Newsletter</h5>
              <p className="text-xs sm:text-sm text-gray-400 mb-3">
                Subscribe to get special offers and updates
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const email = e.target.email.value
                  if (email) {
                    // Save to localStorage (in real app, send to backend)
                    const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]')
                    if (!subscribers.includes(email)) {
                      subscribers.push(email)
                      localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers))
                      alert('Thank you for subscribing!')
                      e.target.reset()
                    } else {
                      alert('You are already subscribed!')
                    }
                  }
                }}
                className="flex gap-0"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  required
                  className="px-3 sm:px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm sm:text-base flex-1 placeholder:text-gray-500"
                />
                <button
                  type="submit"
                  className="px-4 sm:px-5 py-2.5 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 transition-colors text-sm sm:text-base font-medium"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 sm:mt-12 pt-8 sm:pt-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} eMat. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link to="/help" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <Link to="/help" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/help" className="hover:text-primary-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

