import { useState } from 'react'
import { setBasicAuth } from '../api'

export default function useAuth() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('basicAuth')
    return token ? { token } : null
  })
  const login = (username, password) => {
    setBasicAuth(username, password)
    setUser({ username })
  }
  const logout = () => {
    setBasicAuth(null, null)
    setUser(null)
  }
  return { user, login, logout }
}
