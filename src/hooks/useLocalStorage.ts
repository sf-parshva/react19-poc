import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  return () => window.removeEventListener('storage', callback)
}

function getSnapshot(key: string) {
  return localStorage.getItem(key)
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => getSnapshot(key),
    () => getSnapshot(key)
  )

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(JSON.parse(snapshot || 'null') || initialValue) : value
      localStorage.setItem(key, JSON.stringify(valueToStore))
      window.dispatchEvent(new StorageEvent('storage', { key, newValue: JSON.stringify(valueToStore) }))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  return [snapshot ? JSON.parse(snapshot) : initialValue, setValue] as const
}
