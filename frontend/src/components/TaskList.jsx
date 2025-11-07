export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map(t => (
        <li key={t.id} style={{ display: 'flex', gap: 12, alignItems: 'center', borderBottom: '1px solid #ddd', padding: '8px 0' }}>
          <input type="checkbox" checked={t.completed} onChange={() => onToggle(t)} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600 }}>{t.title}</div>
            {t.description && <div style={{ fontSize: 12, color: '#555' }}>{t.description}</div>}
            {t.dueDate && <div style={{ fontSize: 12 }}>Due: {t.dueDate}</div>}
          </div>
          <button onClick={() => onEdit(t)}>Edit</button>
          <button onClick={() => onDelete(t.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
