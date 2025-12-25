import { useEffect, useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { CheckCircle, Home, Package } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { verifyPayment } from '../services/paymentService'

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { clearCart } = useCart()
  const [isVerifying, setIsVerifying] = useState(true)
  const [paymentStatus, setPaymentStatus] = useState(null)
  
  const sessionId = searchParams.get('session_id')
  const reference = searchParams.get('reference')
  const provider = searchParams.get('provider') || 'stripe'

  useEffect(() => {
    const verify = async () => {
      try {
        const paymentId = sessionId || reference
        if (paymentId) {
          const result = await verifyPayment(paymentId, provider)
          setPaymentStatus(result)
          if (result.status === 'success' || result.status === 'paid') {
            // Clear cart after successful payment
            clearCart()
          }
        } else {
          setPaymentStatus({ status: 'success' }) // Assume success if no ID
          clearCart()
        }
      } catch (error) {
        console.error('Payment verification error:', error)
        setPaymentStatus({ status: 'error', message: error.message })
      } finally {
        setIsVerifying(false)
      }
    }

    verify()
  }, [sessionId, reference, provider, clearCart])

  if (isVerifying) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Verifying Payment...</h2>
          <p className="text-gray-600">Please wait while we confirm your payment.</p>
        </div>
      </div>
    )
  }

  const isSuccess = paymentStatus?.status === 'success' || paymentStatus?.status === 'paid'

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        {isSuccess ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
            <p className="text-gray-600 mb-8">
              Thank you for your purchase. Your order has been confirmed and you will receive an email confirmation shortly.
            </p>
            
            {paymentStatus?.orderId && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">Order ID</p>
                <p className="text-lg font-semibold text-gray-900">{paymentStatus.orderId}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                <Home size={20} />
                <span>Return to Home</span>
              </Link>
              <Link
                to="/orders"
                className="inline-flex items-center justify-center space-x-2 bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                <Package size={20} />
                <span>View Orders</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Payment Failed</h1>
            <p className="text-gray-600 mb-8">
              {paymentStatus?.message || 'There was an issue processing your payment. Please try again.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/checkout"
                className="inline-flex items-center justify-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                <span>Try Again</span>
              </Link>
              <Link
                to="/cart"
                className="inline-flex items-center justify-center space-x-2 bg-gray-100 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                <span>Back to Cart</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PaymentSuccess

