import { createContext, useContext, useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const NavigationContext = createContext()

export const useNavigation = () => {
  const context = useContext(NavigationContext)
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider')
  }
  return context
}

export const NavigationProvider = ({ children }) => {
  const [isNavigating, setIsNavigating] = useState(true) // Start with true for initial load
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const location = useLocation()

  // Handle initial page load - optimized for 0-0.3s
  useEffect(() => {
    if (isInitialLoad) {
      // Minimal delay for initial load
      const timer = setTimeout(() => {
        setIsNavigating(false)
        setIsInitialLoad(false)
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [isInitialLoad])

  // Handle route changes - optimized for 0-0.3s
  useEffect(() => {
    if (!isInitialLoad) {
      setIsNavigating(true)
      // Very minimal delay for instant feel
      const timer = setTimeout(() => {
        setIsNavigating(false)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [location.pathname, isInitialLoad])

  const startNavigation = () => {
    setIsNavigating(true)
  }

  const stopNavigation = () => {
    setIsNavigating(false)
  }

  return (
    <NavigationContext.Provider value={{ isNavigating, startNavigation, stopNavigation }}>
      {children}
    </NavigationContext.Provider>
  )
}

