import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8080' })

export function setBasicAuth(username, password) {
  if (!username || !password) {
    delete api.defaults.headers.common['Authorization']
    localStorage.removeItem('basicAuth')
    return
  }
  const token = btoa(`${username}:${password}`)
  api.defaults.headers.common['Authorization'] = `Basic ${token}`
  localStorage.setItem('basicAuth', token)
}

// Restore from storage
const saved = localStorage.getItem('basicAuth')
if (saved) api.defaults.headers.common['Authorization'] = `Basic ${saved}`

export default api
