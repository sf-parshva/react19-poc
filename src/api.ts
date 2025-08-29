import type { Task, Id } from './types'

let inMemoryTasks: Task[] = [
  { id: crypto.randomUUID(), title: 'Set up project', description: 'Vite + TS + ESLint', status: 'done' },
  { id: crypto.randomUUID(), title: 'Design data model', description: 'Task entity & board', status: 'in-progress' },
  { id: crypto.randomUUID(), title: 'Build TaskBoard UI', description: 'Columns, DnD later', status: 'todo' },
]

const latency = () => 600 + Math.random() * 600

export async function fetchTasks(): Promise<Task[]> {
  await new Promise((r) => setTimeout(r, latency()))
  // simulate network
  return JSON.parse(JSON.stringify(inMemoryTasks))
}

export async function createTask(input: Pick<Task, 'title' | 'description'>): Promise<Task> {
  await new Promise((r) => setTimeout(r, latency()))
  const task: Task = { id: crypto.randomUUID(), status: 'todo', ...input }
  inMemoryTasks = [task, ...inMemoryTasks]
  return task
}

export async function updateTaskStatus(id: Id, status: Task['status']): Promise<Task> {
  await new Promise((r) => setTimeout(r, latency()))
  const idx = inMemoryTasks.findIndex((t) => t.id === id)
  if (idx === -1) throw new Error('Task not found')
  inMemoryTasks[idx] = { ...inMemoryTasks[idx], status }
  return inMemoryTasks[idx]
}

export async function deleteTask(id: Id): Promise<void> {
  await new Promise((r) => setTimeout(r, latency()))
  inMemoryTasks = inMemoryTasks.filter((t) => t.id !== id)
}

