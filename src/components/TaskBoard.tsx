import { memo, startTransition, Suspense, use, useOptimistic, useState } from 'react'
import { createTask, deleteTask, fetchTasks, updateTaskStatus } from '../api'
import type { Task, Id } from '../types'
import { COLUMNS } from '../types'

function fetchTasksResource() {
  let status: 'pending' | 'success' | 'error' = 'pending'
  let result: Task[] | Error
  const suspender = fetchTasks()
    .then((tasks) => {
      status = 'success'
      result = tasks
    })
    .catch((e) => {
      status = 'error'
      result = e as Error
    })
  return {
    read(): Task[] {
      if (status === 'pending') throw suspender
      if (status === 'error') throw result
      return result as Task[]
    },
  }
}

const tasksResource = fetchTasksResource()

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ flex: 1, minWidth: 280 }}>
      <h3>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{children}</div>
    </div>
  )
}

const TaskCard = memo(function TaskCard({ task, onAdvance, onDelete }: {
  task: Task
  onAdvance: (id: Id) => void
  onDelete: (id: Id) => void
}) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, background: 'white' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>{task.title}</strong>
        <small>{task.status}</small>
      </div>
      <p style={{ margin: '8px 0 12px 0' }}>{task.description}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        {task.status !== 'done' && (
          <button onClick={() => onAdvance(task.id)}>Move Forward</button>
        )}
        <button onClick={() => onDelete(task.id)} style={{ color: '#b00020' }}>Delete</button>
      </div>
    </div>
  )
})

function TaskBoardInner() {
  const initialTasks = tasksResource.read()
  const [optimisticTasks, setOptimisticTasks] = useOptimistic<Task[]>(initialTasks)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleCreate(formData: FormData) {
    const title = String(formData.get('title') || '').trim()
    const description = String(formData.get('description') || '').trim()
    if (!title) return

    const tempTask: Task = {
      id: `temp-${crypto.randomUUID()}`,
      title,
      description,
      status: 'todo',
    }

    startTransition(() => {
      setOptimisticTasks((tasks) => [tempTask, ...tasks])
      setIsSubmitting(true)
    })

    try {
      const created = await createTask({ title, description })
      startTransition(() => {
        setOptimisticTasks((tasks) => [created, ...tasks.filter((t) => t.id !== tempTask.id)])
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleAdvance(id: Id) {
    const nextStatus: Record<Task['status'], Task['status']> = {
      'todo': 'in-progress',
      'in-progress': 'done',
      'done': 'done',
    }
    const current = optimisticTasks.find((t) => t.id === id)
    if (!current) return
    const updated: Task = { ...current, status: nextStatus[current.status] }

    startTransition(() => {
      setOptimisticTasks((tasks) => tasks.map((t) => (t.id === id ? updated : t)))
    })
    await updateTaskStatus(id, updated.status)
  }

  async function handleDelete(id: Id) {
    const prev = optimisticTasks
    startTransition(() => {
      setOptimisticTasks((tasks) => tasks.filter((t) => t.id !== id))
    })
    try {
      await deleteTask(id)
    } catch {
      startTransition(() => setOptimisticTasks(prev))
    }
  }

  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      <div style={{ flexBasis: '100%', marginBottom: 16 }}>
        <AddTaskForm onSubmit={handleCreate} pending={isSubmitting} />
      </div>
      {COLUMNS.map((col) => (
        <Column key={col.key} title={col.title}>
          {optimisticTasks.filter((t) => t.status === col.key).map((task) => (
            <TaskCard key={task.id} task={task} onAdvance={handleAdvance} onDelete={handleDelete} />
          ))}
        </Column>
      ))}
    </div>
  )
}

function AddTaskForm({ onSubmit, pending }: { onSubmit: (fd: FormData) => void | Promise<void>; pending: boolean }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        void onSubmit(fd)
        setTitle('')
        setDescription('')
      }}
      style={{ display: 'flex', gap: 8, width: '100%' }}
    >
      <input name="title" placeholder="Add task title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ flex: 2 }} />
      <input name="description" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} style={{ flex: 3 }} />
      <button type="submit" disabled={pending}>
        {pending ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  )
}

export default function TaskBoard() {
  return (
    <Suspense fallback={<div>Loading tasks…</div>}>
      <TaskBoardInner />
    </Suspense>
  )
}


