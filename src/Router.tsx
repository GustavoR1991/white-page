import { Routes, Route } from 'react-router-dom'
import { LoginCard } from './pages/Login'
import { Home } from './pages/Home'

export function Router() {
  return (
    <main className='bg-gray-300 min-h-screen'>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginCard />} />
      </Routes>
    </main>

  )
}