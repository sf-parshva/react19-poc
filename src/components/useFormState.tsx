import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'

type FormState = {
  message: string
  errors?: Record<string, string[]>
}


const initialState: FormState = {
  message: '',
}

function SubmitButton() {
  const { pending } = useFormStatus()
  
  return (
    <button type="submit" disabled={pending} style={{ background: pending ? '#6b7280' : '#3b82f6' }}>
      {pending ? 'Submitting...' : 'Submit with Form State'}
    </button>
  )
}

export default function AdvancedForm() {
  const [state, formAction] = useActionState<FormState, FormData>(
    async (prevState, formData) => {
      const title = formData.get('title') as string
      const description = formData.get('description') as string
      
      const errors: Record<string, string[]> = {}
      
      if (!title?.trim()) {
        errors.title = ['Title is required']
      }
      
      if (title?.length > 100) {
        errors.title = [...(errors.title || []), 'Title must be less than 100 characters']
      }
      
      if (description?.length > 500) {
        errors.description = ['Description must be less than 500 characters']
      }
      
      if (Object.keys(errors).length > 0) {
        return {
          message: 'Please fix the errors below',
          errors,
        }
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      return {
        message: `Task "${title}" created successfully!`,
      }
    },
    initialState
  )

  return (
    <div style={{ marginTop: 16, padding: 16, border: '1px solid #e2e8f0', borderRadius: 8 }}>
      <h3>Advanced Form with useActionState</h3>
      <form action={formAction}>
        <div style={{ marginBottom: 12 }}>
          <input 
            name="title" 
            placeholder="Task title" 
            style={{ width: '100%', marginBottom: 4 }}
          />
          {state.errors?.title && (
            <div style={{ color: '#b00020', fontSize: '0.875rem' }}>
              {state.errors.title.join(', ')}
            </div>
          )}
        </div>
        
        <div style={{ marginBottom: 12 }}>
          <textarea 
            name="description" 
            placeholder="Description" 
            style={{ width: '100%', minHeight: 80 }}
          />
          {state.errors?.description && (
            <div style={{ color: '#b00020', fontSize: '0.875rem' }}>
              {state.errors.description.join(', ')}
            </div>
          )}
        </div>
        
        <SubmitButton />
        
        {state.message && (
          <div style={{ 
            marginTop: 8, 
            padding: 8, 
            borderRadius: 4,
            background: state.errors ? '#fde7e9' : '#d1fae5',
            color: state.errors ? '#b00020' : '#065f46'
          }}>
            {state.message}
          </div>
        )}
      </form>
    </div>
  )
}
