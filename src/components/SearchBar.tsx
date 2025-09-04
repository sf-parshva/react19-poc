import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import type { Task } from '../types'

type Props = {
  tasks: Task[]
  onResults: (filtered: Task[]) => void
  onFocus?: (focused: boolean) => void
  searchFocused?: boolean
}

export default function SearchBar({
  tasks,
  onResults,
  onFocus,
  searchFocused = false,
}: Props) {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const inputRef = useRef<HTMLInputElement>(null)
  const prevRef = useRef<string>('')

  const filtered = useMemo(() => {
    const q = deferredQuery.toLowerCase()
    if (!q) return tasks
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q),
    )
  }, [tasks, deferredQuery])

  useEffect(() => {
    if (searchFocused) {
      inputRef.current?.focus()
    }
  }, [searchFocused])

  useEffect(() => {
    const key = JSON.stringify(filtered.map((t) => t.id + t.status + t.title))
    if (prevRef.current !== key) {
      prevRef.current = key
      onResults(filtered)
    }
  }, [filtered, onResults])

  return (
    <input
      ref={inputRef}
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      onFocus={() => onFocus?.(true)}
      onBlur={() => onFocus?.(false)}
      placeholder="Search tasks… (Ctrl+K)"
      style={{ width: '100%', marginBottom: 12 }}
    />
  )
}
