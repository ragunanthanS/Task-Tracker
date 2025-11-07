import { useState } from 'react'
import api from '../api'

export default function Register() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/api/auth/register', { username, password })
      setMsg('Registered! You can now login.')
    } catch (e) {
      setMsg('Username already taken')
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: '2rem auto' }}>
      <h2>Register</h2>
      <div>
        <label>Username</label><br />
        <input value={username} onChange={e => setUsername(e.target.value)} required />
      </div>
      <div>
        <label>Password</label><br />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      </div>
      <button type="submit">Create Account</button>
      {msg && <p>{msg}</p>}
    </form>
  )
}
