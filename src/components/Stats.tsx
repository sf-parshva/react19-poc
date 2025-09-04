import { useMemo } from 'react'
import type { Task } from '../types'

type Props = {
  tasks: Task[]
}

export default function Stats({ tasks }: Props) {
  const stats = useMemo(() => {
    const total = tasks.length
    const byStatus = tasks.reduce((acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1
      return acc
    }, {} as Record<Task['status'], number>)

    const completionRate = total > 0 ? Math.round((byStatus.done / total) * 100) : 0

    return { total, byStatus, completionRate }
  }, [tasks])

  return (
    <div style={{ 
      display: 'flex', 
      gap: 16, 
      padding: '12px 16px', 
      background: 'rgba(255,255,255,0.05)', 
      borderRadius: 8,
      marginBottom: 16
    }}>
      <div>
        <strong>Total:</strong> {stats.total}
      </div>
      <div>
        <strong>Todo:</strong> {stats.byStatus.todo || 0}
      </div>
      <div>
        <strong>In Progress:</strong> {stats.byStatus['in-progress'] || 0}
      </div>
      <div>
        <strong>Done:</strong> {stats.byStatus.done || 0}
      </div>
      <div>
        <strong>Completion:</strong> {stats.completionRate}%
      </div>
    </div>
  )
}
