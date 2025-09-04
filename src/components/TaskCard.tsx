import { memo, useId, useState } from 'react'
import type { Task, Id } from '../types'

type Props = {
  task: Task
  onAdvance: (id: Id) => void
  onDelete: (id: Id) => void
  onDragStart: (id: Id) => void
  onUpdate: (id: Id, updates: Partial<Task>) => Promise<void>
}

const TaskCard = memo(function TaskCard({ task, onAdvance, onDelete, onDragStart, onUpdate }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const titleId = useId()
  const descId = useId()

  const statusColors = {
    'todo': '#fbbf24',
    'in-progress': '#3b82f6',
    'done': '#10b981'
  }

  async function handleSave() {
    if (editTitle.trim()) {
      await onUpdate(task.id, { title: editTitle.trim(), description: editDescription.trim() })
      setIsEditing(false)
    }
  }

  function handleCancel() {
    setEditTitle(task.title)
    setEditDescription(task.description)
    setIsEditing(false)
  }

  return (
    <div 
      draggable 
      onDragStart={() => onDragStart(task.id)}
      className="card"
      onDoubleClick={() => setIsEditing(true)}
    >
      <div className="card-title">
        {isEditing ? (
          <input
            id={titleId}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
            style={{ flex: 1, marginRight: 8 }}
          />
        ) : (
          <strong>{task.title}</strong>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span 
            style={{ 
              background: statusColors[task.status], 
              color: 'white', 
              padding: '2px 6px', 
              borderRadius: 4, 
              fontSize: '0.75rem' 
            }}
          >
            {task.status}
          </span>
        </div>
      </div>
      
      {isEditing ? (
        <textarea
          id={descId}
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          placeholder="Description"
          style={{ width: '100%', marginTop: 8, minHeight: 60 }}
        />
      ) : (
        <p style={{ margin: '8px 0 12px 0' }}>{task.description || 'No description'}</p>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        {isEditing ? (
          <>
            <button onClick={handleSave} style={{ background: '#10b981' }}>Save</button>
            <button onClick={handleCancel} style={{ background: '#6b7280' }}>Cancel</button>
          </>
        ) : (
          <>
            {task.status !== 'done' && (
              <button onClick={() => onAdvance(task.id)}>Move Forward</button>
            )}
            <button onClick={() => onDelete(task.id)} className="btn-danger">Delete</button>
          </>
        )}
      </div>
    </div>
  )
})

export default TaskCard
