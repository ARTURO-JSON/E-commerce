import { useState, useEffect, useRef } from 'react'

const LazySection = ({ 
  children, 
  className = '', 
  threshold = 0.1,
  rootMargin = '50px',
  fallback = null 
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            // Once visible, mark as loaded so it stays rendered
            setHasLoaded(true)
            // Disconnect observer after first load to improve performance
            observer.disconnect()
          }
        })
      },
      {
        threshold,
        rootMargin,
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
      observer.disconnect()
    }
  }, [threshold, rootMargin])

  return (
    <div 
      ref={sectionRef} 
      className={`${className} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} transition-all duration-700 ease-out`}
    >
      {hasLoaded ? children : fallback}
    </div>
  )
}

export default LazySection

