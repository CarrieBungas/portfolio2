import { Routes, Route, Outlet } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'

import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Projetos from './pages/Projetos'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <Header />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}

function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-7xl font-bold text-blue-600">
        404
      </h1>

      <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
        Página não encontrada.
      </p>

      <a
        href="/"
        className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white"
      >
        Voltar ao início
      </a>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/projetos" element={<Projetos />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}