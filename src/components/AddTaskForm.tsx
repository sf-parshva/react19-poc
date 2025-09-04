import { useActionState } from 'react'

type Props = {
  onSubmit: (formData: FormData) => Promise<void> | void
}

type FormState = { status: 'idle' | 'submitting' | 'error' | 'success'; message?: string }

export default function AddTaskForm({ onSubmit }: Props) {
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    async (_prev, formData) => {
      try {
        await onSubmit(formData)
        return { status: 'success', message: 'Task added' }
      } catch (e) {
        return { status: 'error', message: e instanceof Error ? e.message : 'Failed' }
      }
    },
    { status: 'idle' },
  )

  return (
    <form action={formAction} className="inputs">
      <input name="title" placeholder="Add task title" required style={{ flex: 2 }} />
      <input name="description" placeholder="Description" style={{ flex: 3 }} />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Adding…' : 'Add Task'}
      </button>
      {state.status === 'error' && <span style={{ color: '#b00020' }}>{state.message}</span>}
      {state.status === 'success' && <span style={{ color: '#0a7' }}>{state.message}</span>}
    </form>
  )
}


