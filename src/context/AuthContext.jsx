import { useEffect, useMemo, useState } from 'react'
import { getCurrentUser, loginUser, logoutUser, registerUser } from '../api/auth'
import { AuthContext } from './auth-context'
import { clearAuthToken, getAuthToken, setAuthToken } from '../utils/authStorage'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(getAuthToken()))
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    async function initializeAuth() {
      const token = getAuthToken()

      if (!token) {
        setAuthReady(true)
        return
      }

      try {
        const profile = await getCurrentUser()
        setUser(profile)
        setIsAuthenticated(true)
      } catch {
        clearAuthToken()
        setUser(null)
        setIsAuthenticated(false)
      } finally {
        setAuthReady(true)
      }
    }

    initializeAuth()
  }, [])

  async function signup(payload) {
    const response = await registerUser(payload)

    if (!response.token) {
      throw new Error('Account created but token not returned. Please login manually.')
    }

    setAuthToken(response.token)
    setIsAuthenticated(true)

    if (response.user) {
      setUser(response.user)
      return response.user
    }

    const profile = await getCurrentUser()
    setUser(profile)
    return profile
  }

  async function login(payload) {
    const response = await loginUser(payload)

    if (!response.token) {
      throw new Error('Login succeeded but token not returned.')
    }

    setAuthToken(response.token)
    setIsAuthenticated(true)

    if (response.user) {
      setUser(response.user)
      return response.user
    }

    const profile = await getCurrentUser()
    setUser(profile)
    return profile
  }

  async function refreshUser() {
    const profile = await getCurrentUser()
    setUser(profile)
    return profile
  }

  async function logout() {
    try {
      await logoutUser()
    } catch {
      // ignore API logout errors and clear local session
    }

    clearAuthToken()
    setUser(null)
    setIsAuthenticated(false)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      authReady,
      signup,
      login,
      logout,
      refreshUser,
    }),
    [user, isAuthenticated, authReady],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
