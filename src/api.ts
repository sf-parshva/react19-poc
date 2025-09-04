import type { Task, Id } from './types'

const STORAGE_KEY = 'tasks'

function loadTasksFromStorage(): Task[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw) as Task[]
  } catch {
    return []
  }
}

function saveTasksToStorage(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

let inMemoryTasks: Task[] = loadTasksFromStorage()
if (inMemoryTasks.length === 0) {
  inMemoryTasks = [
    {
      id: crypto.randomUUID(),
      title: 'Task 1',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus nec dui et nisl tristique posuere.',
      status: 'done'
    },
    {
      id: crypto.randomUUID(),
      title: 'Design data model',
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      status: 'in-progress'
    },
    {
      id: crypto.randomUUID(),
      title: 'Build TaskBoard UI',
      description: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.',
      status: 'todo'
    },
  ]

  saveTasksToStorage(inMemoryTasks)
}

const latency = () => 600 + Math.random() * 600

export async function fetchTasks(): Promise<Task[]> {
  await new Promise((r) => setTimeout(r, latency()))
  return JSON.parse(JSON.stringify(inMemoryTasks))
}

export async function createTask(input: Pick<Task, 'title' | 'description'>): Promise<Task> {
  await new Promise((r) => setTimeout(r, latency()))
  const task: Task = { id: crypto.randomUUID(), status: 'todo', ...input }
  inMemoryTasks = [task, ...inMemoryTasks]
  saveTasksToStorage(inMemoryTasks)
  return task
}

export async function updateTaskStatus(id: Id, status: Task['status']): Promise<Task> {
  await new Promise((r) => setTimeout(r, latency()))
  const idx = inMemoryTasks.findIndex((t) => t.id === id)
  if (idx === -1) throw new Error('Task not found')
  inMemoryTasks[idx] = { ...inMemoryTasks[idx], status }
  saveTasksToStorage(inMemoryTasks)
  return inMemoryTasks[idx]
}

export async function updateTask(id: Id, updates: Partial<Task>): Promise<Task> {
  await new Promise((r) => setTimeout(r, latency()))
  const idx = inMemoryTasks.findIndex((t) => t.id === id)
  if (idx === -1) throw new Error('Task not found')
  inMemoryTasks[idx] = { ...inMemoryTasks[idx], ...updates }
  saveTasksToStorage(inMemoryTasks)
  return inMemoryTasks[idx]
}

export async function deleteTask(id: Id): Promise<void> {
  await new Promise((r) => setTimeout(r, latency()))
  inMemoryTasks = inMemoryTasks.filter((t) => t.id !== id)
  saveTasksToStorage(inMemoryTasks)
}

