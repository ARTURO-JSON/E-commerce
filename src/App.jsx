import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import PaymentSuccess from './pages/PaymentSuccess'
import Profile from './pages/Profile'
import Dashboard from './pages/Dashboard'
import Wishlist from './pages/Wishlist'
import OrderHistory from './pages/OrderHistory'
import FAQ from './pages/FAQ'
import AdminDashboard from './pages/AdminDashboard'
import AuthModal from './components/AuthModal'
import NavigationLoader from './components/NavigationLoader'
import AdminRouteGuard from './components/AdminRouteGuard'
import UserSidebar from './components/UserSidebar'
import { CartProvider } from './context/CartContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import { NavigationProvider } from './context/NavigationContext'
import { WishlistProvider } from './context/WishlistContext'
import { OrderProvider } from './context/OrderContext'
import { ReviewProvider } from './context/ReviewContext'
import { ProductProvider } from './context/ProductContext'
import { UserProvider } from './context/UserContext'

function AppContent() {
    const { isAuthModalOpen, closeAuthModal, isAuthenticated } = useAuth()
    const location = useLocation()
    const isAdminPage = location.pathname.startsWith('/admin')
    const showSidebar = false

    return (
        <>
            <NavigationLoader />
            {showSidebar && <UserSidebar />}
            <div className={`min-h-screen flex flex-col ${showSidebar ? 'lg:ml-80' : ''}`}>
                <AdminRouteGuard>
                    <Header />
                </AdminRouteGuard>
                <main className="flex-grow">
                    <Routes>
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/admin/*" element={<AdminDashboard />} />
                        <Route path="/" element={<AdminRouteGuard><Home /></AdminRouteGuard>} />
                        <Route path="/products" element={<AdminRouteGuard><Products /></AdminRouteGuard>} />
                        <Route path="/product/:id" element={<AdminRouteGuard><ProductDetail /></AdminRouteGuard>} />
                        <Route path="/cart" element={<AdminRouteGuard><Cart /></AdminRouteGuard>} />
                        <Route path="/checkout" element={<AdminRouteGuard><Checkout /></AdminRouteGuard>} />
                        <Route path="/payment/success" element={<AdminRouteGuard><PaymentSuccess /></AdminRouteGuard>} />
                        <Route path="/profile" element={<AdminRouteGuard><Profile /></AdminRouteGuard>} />
                        <Route path="/dashboard" element={<AdminRouteGuard><Dashboard /></AdminRouteGuard>} />
                        <Route path="/orders" element={<AdminRouteGuard><OrderHistory /></AdminRouteGuard>} />
                        <Route path="/wishlist" element={<AdminRouteGuard><Wishlist /></AdminRouteGuard>} />
                        <Route path="/transactions" element={<AdminRouteGuard><Dashboard /></AdminRouteGuard>} />
                        <Route path="/help" element={<AdminRouteGuard><FAQ /></AdminRouteGuard>} />
                        <Route path="/settings" element={<AdminRouteGuard><Dashboard /></AdminRouteGuard>} />
                    </Routes>
                </main>
                <AdminRouteGuard>
                    <Footer />
                </AdminRouteGuard>
            </div>
            <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />
        </>
    )
}

function App() {
    return (
        <ToastProvider>
            <AuthProvider>
                <ProductProvider>
                    <UserProvider>
                        <CartProvider>
                            <WishlistProvider>
                                <OrderProvider>
                                    <ReviewProvider>
                                        <Router>
                                            <NavigationProvider>
                                                <AppContent />
                                            </NavigationProvider>
                                        </Router>
                                    </ReviewProvider>
                                </OrderProvider>
                            </WishlistProvider>
                        </CartProvider>
                    </UserProvider>
                </ProductProvider>
            </AuthProvider>
        </ToastProvider>
    )
}

export default App

