import AdvancedForm from '../components/useFormState'
import CacheDemo from '../components/useCache'
import OptimisticComments from '../components/useOptimistic'
import WebComponentDemo from '../components/WebComponentDemo'

export default function DemosPage() {
  return (
    <div>
      <h1>React 19 Feature Demos</h1>
      <p className="muted">Collection of small components showcasing new features.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 16 }}>
        <AdvancedForm />
        <CacheDemo />
        <OptimisticComments />
        <WebComponentDemo />
      </div>
    </div>
  )
}
