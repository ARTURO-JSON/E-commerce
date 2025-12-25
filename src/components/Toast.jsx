import { useEffect } from 'react'
import { CheckCircle, X } from 'lucide-react'

const Toast = ({ message, isVisible, onClose, type = 'success' }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isVisible, onClose])

  if (!isVisible) return null

  return (
    <div className="fixed top-20 right-4 z-50 animate-slide-up">
      <div className={`bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3 min-w-[300px] border-l-4 ${
        type === 'success' ? 'border-green-500' : 'border-red-500'
      }`}>
        <CheckCircle className={`${type === 'success' ? 'text-green-500' : 'text-red-500'}`} size={24} />
        <p className="flex-1 text-gray-900 font-medium">{message}</p>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  )
}

export default Toast

