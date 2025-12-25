import { useEffect, useState } from 'react'

const SplittingText = ({ 
  text, 
  className = '', 
  delay = 0, 
  type = 'chars', // 'chars' or 'words'
  stagger = 0.02
}) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  const splitText = type === 'words' 
    ? text.split(' ') 
    : text.split('')

  return (
    <span className={className}>
      {splitText.map((item, index) => {
        const isSpace = type === 'words' && index < splitText.length - 1
        return (
          <span
            key={index}
            className="inline-block split-text-char"
            style={{
              animationDelay: isVisible 
                ? `${delay + index * stagger}s` 
                : '0s',
            }}
            data-visible={isVisible}
          >
            {item}
            {isSpace && '\u00A0'}
          </span>
        )
      })}
    </span>
  )
}

export default SplittingText
