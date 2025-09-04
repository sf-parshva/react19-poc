import type { Task } from '../types'

type Props = { task: Task; onClose: () => void }

export default function TaskDetails({ task, onClose }: Props) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="modal"
      >
        <h2>{task.title}</h2>
        <p>Status: {task.status}</p>
        <p>{task.description || 'No description'}</p>
        <button onClick={onClose} style={{ marginTop: 12 }}>Close</button>
      </div>
    </div>
  )
}


