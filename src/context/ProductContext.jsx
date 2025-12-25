import { createContext, useContext, useState, useEffect } from 'react'
import { products as initialProducts } from '../data/products'

const ProductContext = createContext()

export const useProduct = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider')
  }
  return context
}

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('products')
    if (savedProducts) {
      return JSON.parse(savedProducts)
    }
    return initialProducts
  })

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products))
  }, [products])

  const addProduct = (productData) => {
    const newProduct = {
      id: Date.now(),
      ...productData,
      rating: productData.rating || 0,
      reviews: productData.reviews || 0,
      inStock: productData.stock > 0,
      createdAt: new Date().toISOString(),
    }
    setProducts((prevProducts) => [newProduct, ...prevProducts])
    return newProduct
  }

  const updateProduct = (productId, updatedData) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === productId
          ? { ...product, ...updatedData, inStock: (updatedData.stock || product.stock) > 0 }
          : product
      )
    )
  }

  const deleteProduct = (productId) => {
    setProducts((prevProducts) => prevProducts.filter((product) => product.id !== productId))
  }

  const getProductById = (productId) => {
    return products.find((product) => product.id === productId)
  }

  const getProductsByCategory = (category) => {
    return products.filter((product) => product.category === category)
  }

  const getTotalProducts = () => products.length
  const getLowStockProducts = () => products.filter((p) => (p.stock || 0) < 10)
  const getOutOfStockProducts = () => products.filter((p) => (p.stock || 0) === 0)

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
        getProductsByCategory,
        getTotalProducts,
        getLowStockProducts,
        getOutOfStockProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  )
}

