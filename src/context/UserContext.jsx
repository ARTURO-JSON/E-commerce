import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUserManagement = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUserManagement must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('adminUsers')
    if (savedUsers) {
      return JSON.parse(savedUsers)
    }
    // Initialize with some demo users
    return [
      {
        id: 1,
        name: 'Admin User',
        email: 'admin@emat.com',
        role: 'admin',
        status: 'active',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      },
    ]
  })

  useEffect(() => {
    localStorage.setItem('adminUsers', JSON.stringify(users))
  }, [users])

  const addUser = (userData) => {
    // Check if user already exists by email or id
    const existingUser = users.find(
      (u) => u.email === userData.email || (userData.id && u.id === userData.id)
    )
    
    if (existingUser) {
      // Update existing user instead of creating duplicate
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === existingUser.id
            ? { ...user, ...userData, status: userData.status || user.status }
            : user
        )
      )
      return { ...existingUser, ...userData, status: userData.status || existingUser.status }
    }
    
    const newUser = {
      id: userData.id || Date.now(), // Use provided ID or generate one
      ...userData,
      status: userData.status || 'active',
      createdAt: userData.createdAt || new Date().toISOString(),
      lastLogin: userData.lastLogin || null,
    }
    setUsers((prevUsers) => [newUser, ...prevUsers])
    return newUser
  }

  const updateUser = (userId, updatedData) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId ? { ...user, ...updatedData } : user
      )
    )
  }

  const deleteUser = (userId) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId))
  }

  const getUserById = (userId) => {
    return users.find((user) => user.id === userId)
  }

  const getUsersByRole = (role) => {
    return users.filter((user) => user.role === role)
  }

  const getTotalUsers = () => users.length
  const getActiveUsers = () => users.filter((u) => u.status === 'active').length
  const getAdminUsers = () => users.filter((u) => u.role === 'admin').length

  return (
    <UserContext.Provider
      value={{
        users,
        addUser,
        updateUser,
        deleteUser,
        getUserById,
        getUsersByRole,
        getTotalUsers,
        getActiveUsers,
        getAdminUsers,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

