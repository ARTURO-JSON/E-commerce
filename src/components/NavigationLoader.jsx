import { useNavigation } from '../context/NavigationContext'
import Loader from './Loader'

const NavigationLoader = () => {
  const { isNavigating } = useNavigation()

  if (!isNavigating) return null

  return (
    <div className="fixed inset-0 z-[9999] bg-white/95 backdrop-blur-sm flex items-center justify-center">
      <Loader color="#554cb5" size={100} className="sm:size-[120px]" />
    </div>
  )
}

export default NavigationLoader

