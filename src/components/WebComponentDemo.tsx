import { useEffect, useRef, useState } from 'react'

// The JSX type for 'hello-card' is now declared globally in src/types/hello-card.d.ts

export default function WebComponentDemo() {
  const ref = useRef<HTMLElement>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    import('../web-components/hello-card')
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    function onIncrement(e: Event) {
      const detail = (e as CustomEvent<{ count: number }>).detail
      if (detail) setCount(detail.count)
    }
    el.addEventListener('hello:increment', onIncrement as EventListener)
    return () => el.removeEventListener('hello:increment', onIncrement as EventListener)
  }, [ref])

  return (
    <div style={{ marginTop: 16 }}>
      <h3>Custom Web Component</h3>
      <hello-card ref={ref} title="Hello from Web Component" count={count}>
        You can put <strong>slotted</strong> content here.
      </hello-card>
      <div style={{ marginTop: 8 }}>
        Synced count: {count}
      </div>
    </div>
  )
}
