import { lazy, startTransition, Suspense, useEffect, useOptimistic, useState, useTransition } from 'react'
import type React from 'react'
import { createTask, deleteTask, fetchTasks, updateTask, updateTaskStatus } from '../api'
import type { Task, Id } from '../types'
import { COLUMNS } from '../types'
import AddTaskForm from './AddTaskForm'
import SearchBar from './SearchBar'
import ErrorBoundary from './ErrorBoundary'
import TaskCard from './TaskCard'
import KeyboardShortcuts from './KeyboardShortcuts'
import Stats from './Stats'

const TaskDetails = lazy(() => import('./TaskDetails'))

function Column({
  title,
  onDrop,
  onDragOver,
  children,
}: {
  title: string
  onDrop: () => void
  onDragOver: React.DragEventHandler<HTMLDivElement>
  children: React.ReactNode
}) {
  return (
    <div className="column" onDrop={onDrop} onDragOver={onDragOver}>
      <h3>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{children}</div>
    </div>
  )
}

function TaskBoardInner() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [optimisticTasks, setOptimisticTasks] = useOptimistic<Task[]>(tasks)
  const [draggingId, setDraggingId] = useState<Id | null>(null)
  const [filtered, setFiltered] = useState<Task[] | null>(null)
  const [selected, setSelected] = useState<Task | null>(null)
  const [isPending] = useTransition()
  const [searchFocused, setSearchFocused] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  fetchTasks()
    .then((data) => {
      setTasks(data)
      startTransition(() => {
        setOptimisticTasks(() => data)
      })
    })
    .finally(() => setLoading(false))
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [])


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
    })

    try {
      const created = await createTask({ title, description })
      startTransition(() => {
        setOptimisticTasks((tasks) => [created, ...tasks.filter((t) => t.id !== tempTask.id)])
      })
      setTasks((tasks) => [created, ...tasks])
    } catch {
      console.error('Failed to create task')
      startTransition(() => {
        setOptimisticTasks((tasks) => tasks.filter((t) => t.id !== tempTask.id))
      })
    }
  }

  async function handleAdvance(id: Id) {
    const nextStatus: Record<Task['status'], Task['status']> = {
      todo: 'in-progress',
      'in-progress': 'done',
      done: 'done',
    }
    const current = optimisticTasks.find((t) => t.id === id)
    if (!current) return
    const updated: Task = { ...current, status: nextStatus[current.status] }

    startTransition(() => {
      setOptimisticTasks((tasks) => tasks.map((t) => (t.id === id ? updated : t)))
    })

    try {
      await updateTaskStatus(id, updated.status)
      setTasks((tasks) => tasks.map((t) => (t.id === id ? updated : t)))
    } catch {
      console.error('Failed to update task status')
    }
  }

  async function handleUpdate(id: Id, updates: Partial<Task>) {
    const current = optimisticTasks.find((t) => t.id === id)
    if (!current) return
    const updated: Task = { ...current, ...updates }


    startTransition(() => {
      setOptimisticTasks((tasks) => tasks.map((t) => (t.id === id ? updated : t)))
    })

    try {
      await updateTask(id, updates)

      setTasks((tasks) => tasks.map((t) => (t.id === id ? updated : t)))

      startTransition(() => {
        setOptimisticTasks((tasks) => tasks.map((t) => (t.id === id ? updated : t)))
      })
    } catch {
      console.error('Failed to update task')
    }
  }

  async function handleDelete(id: Id) {
    const prev = optimisticTasks
    startTransition(() => {
      setOptimisticTasks((tasks) => tasks.filter((t) => t.id !== id))
    })

    try {
      await deleteTask(id)
      setTasks((tasks) => tasks.filter((t) => t.id !== id))
    } catch {
      startTransition(() => setOptimisticTasks(prev))
    }
  }

  function handleDragStart(id: Id) {
    setDraggingId(id)
  }

  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
  }

  async function handleDrop(targetStatus: Task['status']) {
    if (!draggingId) return
    const current = optimisticTasks.find((t) => t.id === draggingId)
    if (!current || current.status === targetStatus) return
    const updated: Task = { ...current, status: targetStatus }
    startTransition(() => {
      setOptimisticTasks((tasks) => tasks.map((t) => (t.id === draggingId ? updated : t)))
    })

    try {
      await updateTaskStatus(draggingId, targetStatus)
      setTasks((tasks) => tasks.map((t) => (t.id === draggingId ? updated : t)))
    } catch {
      console.error('Failed to drop task')
    } finally {
      setDraggingId(null)
    }
  }

  const tasksToRender = filtered ?? optimisticTasks

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 8 }}>Loading tasks…</div>
  }

  return (
    <ErrorBoundary>
      <KeyboardShortcuts
        onAddTask={() => document.querySelector<HTMLInputElement>('input[name="title"]')?.focus()}
        onSearch={() => setSearchFocused(true)}
        onEscape={() => setSelected(null)}
      />
      <Stats tasks={optimisticTasks} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <SearchBar tasks={optimisticTasks} onResults={setFiltered} onFocus={setSearchFocused} searchFocused={searchFocused} />
        <AddTaskForm onSubmit={handleCreate} />
        {isPending && <div style={{ textAlign: 'center', padding: 8 }}>Updating...</div>}
        <div className="board">
          {COLUMNS.map((col) => (
            <Column key={col.key} title={col.title} onDrop={() => void handleDrop(col.key)} onDragOver={handleDragOver}>
              {tasksToRender
                .filter((t) => t.status === col.key)
                .map((task) => (
                  <div key={task.id} onDoubleClick={() => setSelected(task)}>
                    <TaskCard
                     key={task.id + '-' + task.status} // forces rerender when status changes
                      task={task}
                      onAdvance={handleAdvance}
                      onDelete={handleDelete}
                      onDragStart={handleDragStart}
                      onUpdate={handleUpdate}
                    />
                  </div>
                ))}
            </Column>
          ))}
        </div>
        <Suspense fallback={<div>Opening…</div>}>
          {selected && <TaskDetails task={selected} onClose={() => setSelected(null)} />}
        </Suspense>
      </div>
    </ErrorBoundary>
  )
}

export default function TaskBoard() {
  return <TaskBoardInner />
}
