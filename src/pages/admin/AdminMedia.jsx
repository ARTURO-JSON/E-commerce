import { Link, useLocation } from 'react-router-dom'
import { Home, Image, Upload, Folder, Layers } from 'lucide-react'

const AdminMedia = () => {
  const location = useLocation()

  const getPageTitle = () => {
    if (location.pathname.includes('/upload')) return 'Upload Files'
    if (location.pathname.includes('/organize')) return 'Organize Media'
    if (location.pathname.includes('/bulk')) return 'Bulk Upload'
    return 'File & Media Management'
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 transition-colors text-sm sm:text-base group"
        >
          <Home size={18} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-medium">Return to Home</span>
        </Link>
      </div>

      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 tracking-tight">
        {getPageTitle()}
      </h1>

      <div className="bg-white rounded-lg sm:rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 md:p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Image className="text-indigo-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Media Library</h3>
              <p className="text-sm text-gray-600">View media library with images and documents</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Upload className="text-blue-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Upload Files</h3>
              <p className="text-sm text-gray-600">Upload images, documents, and media files</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Folder className="text-green-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Organize Media</h3>
              <p className="text-sm text-gray-600">Delete and organize media files</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <Layers className="text-purple-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Bulk Upload</h3>
              <p className="text-sm text-gray-600">Upload multiple files at once</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminMedia

