import { useEffect, useState } from 'react'
import api from './api'
import useAuth from './hooks/useAuth'
import Login from './components/Login'
import Register from './components/Register'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

export default function App() {
  const { user, login, logout } = useAuth()
  const [tasks, setTasks] = useState([])
  const [editing, setEditing] = useState(null)

  const fetchTasks = async () => {
    const { data } = await api.get('/api/tasks')
    setTasks(data)
  }

  useEffect(() => { if (user) fetchTasks() }, [user])

  const createTask = async (payload) => {
    const { data } = await api.post('/api/tasks', payload)
    setTasks(prev => [...prev, data])
  }

  const toggleTask = async (t) => {
    const { data } = await api.put(`/api/tasks/${t.id}`, { completed: !t.completed })
    setTasks(prev => prev.map(x => x.id === t.id ? data : x))
  }

  const deleteTask = async (id) => {
    await api.delete(`/api/tasks/${id}`)
    setTasks(prev => prev.filter(x => x.id !== id))
  }

  const saveEdit = async () => {
    const { data } = await api.put(`/api/tasks/${editing.id}`, editing)
    setTasks(prev => prev.map(x => x.id === data.id ? data : x))
    setEditing(null)
  }

  if (!user) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, padding: 24 }}>
        <Login onLogin={login} />
        <Register />
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Your Tasks</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <TaskForm onCreate={createTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} onEdit={setEditing} />

      {editing && (
        <div style={{ border: '1px solid #ddd', padding: 12, marginTop: 16 }}>
          <h3>Edit Task</h3>
          <div>
            <label>Title</label><br />
            <input value={editing.title} onChange={e => setEditing({ ...editing, title: e.target.value })} />
          </div>
          <div>
            <label>Description</label><br />
            <input value={editing.description || ''} onChange={e => setEditing({ ...editing, description: e.target.value })} />
          </div>
          <div>
            <label>Due Date</label><br />
            <input type="date" value={editing.dueDate || ''} onChange={e => setEditing({ ...editing, dueDate: e.target.value })} />
          </div>
          <div>
            <label>
              <input type="checkbox" checked={editing.completed} onChange={e => setEditing({ ...editing, completed: e.target.checked })} /> Completed
            </label>
          </div>
          <button onClick={saveEdit}>Save</button>
          <button onClick={() => setEditing(null)}>Cancel</button>
        </div>
      )}
    </div>
  )
}
