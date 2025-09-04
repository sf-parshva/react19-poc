import { use, useMemo, useState } from 'react'

function expensiveComputation(input: number): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(input * input + Math.random() * 100)
    }, 1000)
  })
}

const computationCache = new Map<number, Promise<number>>()

function getCachedComputation(input: number): Promise<number> {
  if (!computationCache.has(input)) {
    computationCache.set(input, expensiveComputation(input))
  }
  return computationCache.get(input)!
}

export default function CacheDemo() {
  const [input, setInput] = useState(5)
  const [showResult, setShowResult] = useState(false)

  const promise = useMemo(() => getCachedComputation(input), [input])
  
  const result = showResult ? (use(promise) as number) : null

  return (
    <div style={{ marginTop: 16, padding: 16, border: '1px solid #e2e8f0', borderRadius: 8 }}>
      <h3>useCache-like Demo</h3>
      <p>Computes an expensive operation and caches results per input.</p>

      <div style={{ marginBottom: 12 }}>
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(Number(e.target.value))}
          placeholder="Enter a number"
          style={{ marginRight: 8 }}
        />
        <button onClick={() => setShowResult(true)}>Compute</button>
      </div>

      {showResult && (
        <div
          style={{
            padding: 8,
            background: '#f3f4f6',
            borderRadius: 4,
            fontFamily: 'monospace',
          }}
        >
          Result: {result?.toFixed(2)}
        </div>
      )}

      <div style={{ marginTop: 8, fontSize: '0.875rem', color: '#6b7280' }}>
        Cache size: {computationCache.size} entries
      </div>
    </div>
  )
}
