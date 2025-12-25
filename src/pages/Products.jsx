import { useState, useMemo } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useProduct } from '../context/ProductContext'
import { Filter, Grid, List, Home, X } from 'lucide-react'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const { products } = useProduct()
  const category = searchParams.get('category')
  const searchQuery = searchParams.get('search')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState([0, 500])
  const [viewMode, setViewMode] = useState('grid')

  const clearFilters = () => {
    navigate('/products')
    setPriceRange([0, 500])
    setSortBy('featured')
  }

  const filteredProducts = useMemo(() => {
    let filtered = products

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
    }

    // Filter by category
    if (category) {
      filtered = filtered.filter((p) => p.category === category)
    }

    // Filter by price range
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Sort products
    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return sorted
  }, [category, searchQuery, sortBy, priceRange])

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      {/* Return to Home Link */}
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 sm:mb-8 transition-colors text-sm sm:text-base group"
      >
        <Home size={18} className="group-hover:-translate-x-0.5 transition-transform" />
        <span className="font-medium">Return to Home</span>
      </Link>
      
      {/* Header */}
      <div className="mb-6 sm:mb-8 lg:mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-3">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : category
              ? category.charAt(0).toUpperCase() + category.slice(1)
              : 'All Products'}
          </h1>
          {(searchQuery || category) && (
            <button
              onClick={clearFilters}
              className="flex items-center space-x-1.5 text-sm text-gray-600 hover:text-gray-900 px-3 sm:px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all font-medium self-start sm:self-auto"
            >
              <X size={16} />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
        <p className="text-sm sm:text-base text-gray-600">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-72 xl:w-80 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 sm:p-6 sticky top-24">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-5 sm:mb-6 flex items-center space-x-2">
              <Filter size={20} className="text-primary-600" />
              <span>Filters</span>
            </h2>

            {/* Price Range */}
            <div className="mb-6 sm:mb-8">
              <label className="block text-sm font-semibold text-gray-900 mb-4">
                Price Range
              </label>
              <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-base font-semibold text-gray-900">${priceRange[0]} - ${priceRange[1]}</span>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-gray-600">Min</label>
                    <span className="text-xs font-semibold text-primary-600">${priceRange[0]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    step="10"
                    value={priceRange[0]}
                    onChange={(e) => {
                      const newMin = parseInt(e.target.value)
                      if (newMin <= priceRange[1]) {
                        setPriceRange([newMin, priceRange[1]])
                      }
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                    style={{
                      background: `linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ${(priceRange[0] / 500) * 100}%, #e5e7eb ${(priceRange[0] / 500) * 100}%, #e5e7eb 100%)`
                    }}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-gray-600">Max</label>
                    <span className="text-xs font-semibold text-primary-600">${priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    step="10"
                    value={priceRange[1]}
                    onChange={(e) => {
                      const newMax = parseInt(e.target.value)
                      if (newMax >= priceRange[0]) {
                        setPriceRange([priceRange[0], newMax])
                      }
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                    style={{
                      background: `linear-gradient(to right, #e5e7eb 0%, #e5e7eb ${(priceRange[0] / 500) * 100}%, #0ea5e9 ${(priceRange[0] / 500) * 100}%, #0ea5e9 ${(priceRange[1] / 500) * 100}%, #e5e7eb ${(priceRange[1] / 500) * 100}%, #e5e7eb 100%)`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="mb-6 sm:mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Categories
              </h3>
              <ul className="space-y-1.5">
                {[
                  { key: 'electronics', label: 'Electronics' },
                  { key: 'clothing', label: 'Clothing' },
                  { key: 'home', label: 'Home & Garden' },
                  { key: 'sports', label: 'Sports' },
                  { key: 'shoes', label: 'Shoes' },
                  { key: 'accessories', label: 'Accessories' }
                ].map((cat) => (
                  <li key={cat.key}>
                    <Link
                      to={`/products?category=${cat.key}`}
                      className={`text-sm block py-2 px-3 rounded-lg transition-all duration-200 ${
                        category === cat.key
                          ? 'text-primary-600 font-semibold bg-primary-50 border border-primary-200'
                          : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                      }`}
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 mb-6 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                aria-label="Grid view"
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                aria-label="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>

          {/* Products */}
          {filteredProducts.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6'
                  : 'space-y-4 sm:space-y-5'
              }
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 sm:p-16 text-center">
              <p className="text-gray-700 text-lg sm:text-xl font-semibold mb-2">No products found</p>
              <p className="text-gray-500 text-sm sm:text-base">
                Try adjusting your filters to see more results
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Products

