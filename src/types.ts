export type Id = string

export type Task = {
  id: Id
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'done'
}

export type BoardColumn = {
  key: Task['status']
  title: string
}

export const COLUMNS: BoardColumn[] = [
  { key: 'todo', title: 'To Do' },
  { key: 'in-progress', title: 'In Progress' },
  { key: 'done', title: 'Done' },
]

