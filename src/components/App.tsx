import './App.css'
import TaskBoard from './components/TaskBoard'
import { ThemeProvider, useTheme } from './components/ThemeProvider'
import AdvancedForm from './components/useFormState'
import CacheDemo from './components/useCache'
import OptimisticComments from './components/useOptimistic'

function AppContent() {
  const [theme, setTheme] = useTheme()

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1>React 19 POC: Task Board</h1>
          <p className="muted">Showcasing Suspense, optimistic updates, transitions, deferred values, actions, and more.</p>
        </div>
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{ padding: '8px 16px', borderRadius: 6 }}
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
      
      <TaskBoard />
      
      <div style={{ marginTop: 32 }}>
        <h2>React 19 Feature Demos</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 16 }}>
          <AdvancedForm />
          <CacheDemo />
          <OptimisticComments />
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
