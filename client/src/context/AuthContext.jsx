import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import {
  clearAuth,
  getAuthToken,
  getAuthUser,
  setAuth
} from '../lib/auth.js'
import { loginUser, registerUser } from '../lib/api.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getAuthToken())
  const [user, setUser] = useState(() => getAuthUser())

  useEffect(() => {
    if (!token) return
    try {
      const { exp } = jwtDecode(token)
      if (exp * 1000 < Date.now()) {
        handleLogout()
      }
    } catch (error) {
      handleLogout()
    }
  }, [token])

  const handleLogin = async (credentials) => {
    const { token: jwt, user: userData } = await loginUser(credentials)
    setToken(jwt)
    setUser(userData)
    setAuth(jwt, userData)
    return userData
  }

  const handleRegister = async (payload) => {
    await registerUser(payload)
    return handleLogin({ email: payload.email, password: payload.password })
  }

  const handleLogout = () => {
    setToken(null)
    setUser(null)
    clearAuth()
  }

  const value = useMemo(
    () => ({
      token,
      user,
      login: handleLogin,
      register: handleRegister,
      logout: handleLogout,
      isAuthenticated: Boolean(token)
    }),
    [token, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

