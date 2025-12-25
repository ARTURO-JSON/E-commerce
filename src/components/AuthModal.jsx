import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useUserManagement } from '../context/UserContext'

const AuthModal = ({ isOpen, onClose }) => {
    const { login, register, user } = useAuth()
    const { addUser } = useUserManagement()
    const navigate = useNavigate()
    const [mode, setMode] = useState('login') // 'login', 'signup', 'forgot'
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        rememberMe: false
    })

    // Load saved email if remember me was checked
    useEffect(() => {
        if (isOpen && mode === 'login') {
            const savedEmail = localStorage.getItem('savedEmail')
            const rememberMe = localStorage.getItem('rememberMe')
            if (savedEmail && rememberMe === 'true') {
                setFormData(prev => ({
                    ...prev,
                    email: savedEmail,
                    rememberMe: true
                }))
            }
        }
    }, [isOpen, mode])

    if (!isOpen) return null

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (mode === 'login') {
            // Handle login
            const result = await login(formData.email, formData.password)
            if (result.success) {
                // Store remember me preference
                if (formData.rememberMe) {
                    localStorage.setItem('rememberMe', 'true')
                    localStorage.setItem('savedEmail', formData.email)
                } else {
                    localStorage.removeItem('rememberMe')
                    localStorage.removeItem('savedEmail')
                }
                // Redirect based on user role
                if (user?.role === 'admin') {
                    navigate('/admin')
                } else {
                    navigate('/')
                }
            } else {
                alert(result.error || 'Login failed')
            }
        } else if (mode === 'signup') {
            // Handle signup
            if (formData.password !== formData.confirmPassword) {
                alert('Passwords do not match!')
                return
            }
            if (formData.password.length < 6) {
                alert('Password must be at least 6 characters long!')
                return
            }
            const result = await register(formData.email, formData.name, formData.password)
            if (result.success) {
                // Add user to admin dashboard
                const newUser = result.user
                if (newUser) {
                    // Use backend user ID if available, otherwise UserContext will generate one
                    addUser({
                        id: newUser.id, // Use backend ID
                        name: newUser.name || formData.name,
                        email: newUser.email || formData.email,
                        role: newUser.role || 'user',
                        status: 'active',
                    })
                }
                
                // Redirect based on user role
                if (newUser?.role === 'admin') {
                    navigate('/admin')
                } else {
                    navigate('/')
                }
            } else {
                alert(result.error || 'Registration failed')
            }
        } else if (mode === 'forgot') {
            // Handle forgot password
            if (!formData.email) {
                alert('Please enter your email address!')
                return
            }
            // TODO: Implement password reset API
            alert('Password reset link sent to your email!')
            setMode('login')
        }
    }

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
        setFormData({
            ...formData,
            [e.target.name]: value
        })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Blurred Background Overlay */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 animate-scale-in">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                        {mode === 'login' && 'Welcome Back'}
                        {mode === 'signup' && 'Create Account'}
                        {mode === 'forgot' && 'Reset Password'}
                    </h2>
                    <p className="text-gray-600">
                        {mode === 'login' && 'Sign in to your account to continue'}
                        {mode === 'signup' && 'Sign up to get started'}
                        {mode === 'forgot' && 'Enter your email to reset your password'}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Field (Signup only) */}
                    {mode === 'signup' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="John Doe"
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    )}

                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="you@example.com"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Password Field (Login & Signup) */}
                    {(mode === 'login' || mode === 'signup') && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Confirm Password Field (Signup only) */}
                    {mode === 'signup' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Remember Me & Forgot Password (Login only) */}
                    {mode === 'login' && (
                        <div className="flex items-center justify-between">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                />
                                <span className="text-sm text-gray-600">Remember me</span>
                            </label>
                            <button
                                type="button"
                                onClick={() => setMode('forgot')}
                                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                    >
                        {mode === 'login' && 'Sign In'}
                        {mode === 'signup' && 'Create Account'}
                        {mode === 'forgot' && 'Send Reset Link'}
                    </button>
                </form>

                {/* Social Login Divider */}
                {(mode === 'login' || mode === 'signup') && (
                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Or continue with</span>
                            </div>
                        </div>

                        {/* Social Login Buttons */}
                        <div className="mt-4 flex items-center justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    // In a real app, this would trigger Google OAuth
                                    console.log('Google sign in clicked')
                                    // Simulate Google login
                                    login({
                                        email: 'user@gmail.com',
                                        name: 'Google User'
                                    })
                                    onClose()
                                }}
                                className="flex items-center justify-center w-12 h-12 bg-white border border-gray-300 rounded-lg hover:shadow-md transition-all"
                                title="Continue with Google"
                            >
                                <svg className="w-6 h-6" viewBox="0 0 24 24">
                                    <path
                                        fill="#4285F4"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    />
                                    <path
                                        fill="#EA4335"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    // In a real app, this would trigger Facebook OAuth
                                    console.log('Facebook sign in clicked')
                                    // Simulate Facebook login
                                    login({
                                        email: 'user@facebook.com',
                                        name: 'Facebook User'
                                    })
                                    onClose()
                                }}
                                className="flex items-center justify-center w-12 h-12 bg-[#1877F2] rounded-lg hover:bg-[#166FE5] hover:shadow-md transition-all"
                                title="Continue with Facebook"
                            >
                                <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    // In a real app, this would trigger Apple OAuth
                                    console.log('Apple sign in clicked')
                                    // Simulate Apple login
                                    login({
                                        email: 'user@icloud.com',
                                        name: 'Apple User'
                                    })
                                    onClose()
                                }}
                                className="flex items-center justify-center w-12 h-12 bg-gray-800 rounded-lg hover:bg-gray-900 hover:shadow-md transition-all"
                                title="Continue with Apple"
                            >
                                <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
                                    <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}

                {/* Admin Demo Login Button */}
                {mode === 'login' && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={() => {
                                // Demo admin login
                                login({
                                    email: 'admin@emat.com',
                                    name: 'Admin User',
                                    role: 'admin'
                                })
                                navigate('/admin')
                                onClose()
                            }}
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                            🔐 Admin Demo Login
                        </button>
                        <p className="text-xs text-gray-500 text-center mt-2">
                            Quick access to admin dashboard
                        </p>
                    </div>
                )}

                {/* Footer Links */}
                <div className="mt-6 text-center space-y-2">
                    {mode === 'login' && (
                        <>
                            <p className="text-sm text-gray-600">
                                Don't have an account?{' '}
                                <button
                                    onClick={() => setMode('signup')}
                                    className="text-primary-600 hover:text-primary-700 font-semibold"
                                >
                                    Sign Up
                                </button>
                            </p>
                        </>
                    )}
                    {mode === 'signup' && (
                        <>
                            <p className="text-sm text-gray-600">
                                Already have an account?{' '}
                                <button
                                    onClick={() => setMode('login')}
                                    className="text-primary-600 hover:text-primary-700 font-semibold"
                                >
                                    Sign In
                                </button>
                            </p>
                        </>
                    )}
                    {mode === 'forgot' && (
                        <>
                            <p className="text-sm text-gray-600">
                                Remember your password?{' '}
                                <button
                                    onClick={() => setMode('login')}
                                    className="text-primary-600 hover:text-primary-700 font-semibold"
                                >
                                    Back to Login
                                </button>
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default AuthModal

