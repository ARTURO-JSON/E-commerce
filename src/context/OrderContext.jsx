import { createContext, useContext, useState, useEffect } from 'react'

const OrderContext = createContext()

export const useOrder = () => {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider')
  }
  return context
}

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const savedOrders = localStorage.getItem('orders')
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [orders])

  const createOrder = (orderData) => {
    const newOrder = {
      id: Date.now().toString(),
      orderNumber: `ORD-${Date.now()}`,
      ...orderData,
      status: 'processing',
      createdAt: new Date().toISOString(),
      trackingNumber: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    }
    setOrders((prevOrders) => [newOrder, ...prevOrders])
    return newOrder
  }

  const updateOrderStatus = (orderId, status) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    )
  }

  const getOrderById = (orderId) => {
    return orders.find((order) => order.id === orderId)
  }

  const getOrdersByStatus = (status) => {
    return orders.filter((order) => order.status === status)
  }

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        updateOrderStatus,
        getOrderById,
        getOrdersByStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

