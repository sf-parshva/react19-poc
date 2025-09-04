import './App.css'
import { Link, Outlet, Route, Routes } from 'react-router-dom'
import BoardPage from './pages/BoardPage'
import DemosPage from './pages/DemosPage'

function Layout() {
  return (
    <div className="container">
      <nav style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <Link to="/">Board</Link>
        <Link to="/demos">Demos</Link>
      </nav>
      <Outlet />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}> 
        <Route index element={<BoardPage />} />
        <Route path="demos" element={<DemosPage />} />
      </Route>
    </Routes>
  )
}

export default App
