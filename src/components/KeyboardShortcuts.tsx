import { useInsertionEffect } from 'react'

type Props = {
  onAddTask: () => void
  onSearch: () => void
  onEscape: () => void
}

export default function KeyboardShortcuts({ onAddTask, onSearch, onEscape }: Props) {
  useInsertionEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'n':
            e.preventDefault()
            onAddTask()
            break
          case 'k':
            e.preventDefault()
            onSearch()
            break
        }
      } else if (e.key === 'Escape') {
        onEscape()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onAddTask, onSearch, onEscape])

  return null
}
