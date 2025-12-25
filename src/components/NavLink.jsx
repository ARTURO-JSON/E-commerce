import { Link, useNavigate } from 'react-router-dom'
import { useNavigation } from '../context/NavigationContext'

const NavLink = ({ to, children, className, onClick, ...props }) => {
  const { startNavigation } = useNavigation()
  const navigate = useNavigate()

  const handleClick = (e) => {
    if (onClick) {
      onClick(e)
    }
    
    // Only trigger navigation loader if it's a different route
    if (to && !e.defaultPrevented) {
      startNavigation()
    }
  }

  // If it's a programmatic navigation, use navigate
  if (props.replace || props.state) {
    return (
      <Link
        to={to}
        className={className}
        onClick={handleClick}
        {...props}
      >
        {children}
      </Link>
    )
  }

  return (
    <Link
      to={to}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  )
}

export default NavLink

