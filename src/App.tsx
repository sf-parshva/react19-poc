import './App.css'
import TaskBoard from './components/TaskBoard'

function App() {
  return (
    <div style={{ padding: 16 }}>
      <h1>React 19 POC: Task Board</h1>
      <p>Showcasing Suspense data fetching, optimistic updates, and transitions.</p>
      <TaskBoard />
    </div>
  )
}

export default App
