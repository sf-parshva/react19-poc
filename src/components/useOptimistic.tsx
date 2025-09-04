import { useOptimistic, useState, startTransition } from 'react'

type Comment = {
  id: string
  text: string
  author: string
  timestamp: Date
}

export default function OptimisticComments() {
  const [comments, setComments] = useState<Comment[]>([
     { id: crypto.randomUUID(), text: 'Great work!', author: 'Test User 1', timestamp: new Date() },
  { id: crypto.randomUUID(), text: 'Looking good', author: 'Test User 2', timestamp: new Date() },
  ])
  
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (state, newComment: Comment) => [newComment, ...state]
  )

  async function addComment(formData: FormData) {
    const text = formData.get('text') as string
    const author = formData.get('author') as string
    
    if (!text.trim() || !author.trim()) return

    const optimisticComment: Comment = {
      id: `temp-${Date.now()}`,
      text: text.trim(),
      author: author.trim(),
      timestamp: new Date(),
    }

  
    addOptimisticComment(optimisticComment)


    await new Promise(resolve => setTimeout(resolve, 1000))

  
    const realComment: Comment = {
      id: `real-${Date.now()}`,
      text: text.trim(),
      author: author.trim(),
      timestamp: new Date(),
    }

    startTransition(() => {
      setComments(prev => [realComment, ...prev])
    })
  }

  return (
    <div style={{ marginTop: 16, padding: 16, border: '1px solid #e2e8f0', borderRadius: 8 }}>
      <h3>Optimistic Comments</h3>
      <p>Comments appear instantly with optimistic updates, then sync with server.</p>
      
      <form action={addComment} style={{ marginBottom: 16 }}>
        <div style={{ marginBottom: 8 }}>
          <input
            name="author"
            placeholder="Your name"
            required
            style={{ width: '100%', marginBottom: 4 }}
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <textarea
            name="text"
            placeholder="Your comment"
            required
            style={{ width: '100%', minHeight: 60 }}
          />
        </div>
        <button type="submit">Add Comment</button>
      </form>

      <div style={{ maxHeight: 300, overflowY: 'auto' }}>
        {optimisticComments.map((comment) => (
          <div
            key={comment.id}
            style={{
              padding: 8,
              marginBottom: 8,
              background: comment.id.startsWith('temp') ? '#fef3c7' : 'white',
              border: comment.id.startsWith('temp') ? '1px solid #f59e0b' : '1px solid #e2e8f0',
              borderRadius: 4,
            }}
          >
            <div style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
              {comment.author}
              {comment.id.startsWith('temp') && (
                <span style={{ color: '#f59e0b', marginLeft: 8 }}>• Pending</span>
              )}
            </div>
            <div style={{ marginTop: 4 }}>{comment.text}</div>
            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: 4 }}>
              {comment.timestamp.toLocaleTimeString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
