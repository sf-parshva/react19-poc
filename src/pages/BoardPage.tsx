import TaskBoard from '../components/TaskBoard'

export default function BoardPage() {
  return (
    <div>
      <h1>Task Board</h1>
      <p className="muted">Organize and track your tasks.</p>
      <TaskBoard />
    </div>
  )
}
