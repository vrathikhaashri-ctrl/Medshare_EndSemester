import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)
const USERS_KEY = 'medshare_users'
const CURRENT_USER_KEY = 'medshare_user'

const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users))
const getCurrentUser = () => JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null')
const saveCurrentUser = (user) => localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
const removeCurrentUser = () => localStorage.removeItem(CURRENT_USER_KEY)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = getCurrentUser()
    if (stored) setUser(stored)
    setLoading(false)
  }, [])

  const login = async (email, password, role = 'donor') => {
    if (!email || !password || !role) {
      throw new Error('Please enter email, password and role')
    }

    const users = getUsers()
    const existing = users.find(u => u.email === email && u.role === role)
    let currentUser

    if (existing) {
      currentUser = { ...existing, password }
      saveUsers(users.map(u => (u.id === existing.id ? currentUser : u)))
    } else {
      currentUser = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0].replace(/[^\w]+/g, ' ').trim() || 'MedShare Member',
        email,
        password,
        role,
        phone: '',
        organization: role === 'ngo' ? 'Community NGO' : role === 'pharmacy' ? 'MedPharma' : '',
        city: '',
        area: '',
        availability: role === 'volunteer',
        createdAt: new Date().toISOString(),
      }
      saveUsers([...users, currentUser])
    }

    saveCurrentUser(currentUser)
    setUser(currentUser)
    toast.success(`Welcome back, ${currentUser.name}!`)
    return currentUser
  }

  const register = async (formData) => {
    const {
      email,
      password,
      name,
      role,
      phone = '',
      organization = '',
      city = '',
      area = '',
      availability = false,
    } = formData

    if (!email || !password || !name || !role) {
      throw new Error('Please fill in all required fields')
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters')
    }

    const users = getUsers()
    if (users.find(u => u.email === email && u.role === role)) {
      throw new Error('An account with this email and role already exists')
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      role,
      phone,
      organization: ['ngo', 'pharmacy'].includes(role) ? organization : '',
      city,
      area,
      availability: role === 'volunteer' ? availability : false,
      createdAt: new Date().toISOString(),
    }

    saveUsers([...users, newUser])
    saveCurrentUser(newUser)
    setUser(newUser)
    toast.success('Account created successfully!')
    return newUser
  }

  const logout = () => {
    removeCurrentUser()
    setUser(null)
    toast.success('Logged out successfully')
  }

  const updateUser = (updated) => {
    setUser(updated)
    saveCurrentUser(updated)
    const users = getUsers()
    if (users.some(u => u.id === updated.id)) {
      saveUsers(users.map(u => (u.id === updated.id ? updated : u)))
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
