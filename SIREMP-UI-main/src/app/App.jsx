import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import Header from '../components/layout/Header'
import Navbar from '../components/layout/Navbar'
import Sidebar from '../components/layout/Sidebar'
import Footer from '../components/layout/Footer'

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Header />
      <Navbar onOpenSidebar={() => setIsSidebarOpen(true)} />

      <div className="mx-auto max-w-7xl px-4 py-6">
        <main>
          <Outlet />
        </main>
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Cerrar menú lateral"
            onClick={() => setIsSidebarOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <aside className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <h2 className="text-lg font-bold text-neutral-900">
                Menú lateral
              </h2>

              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100"
              >
                Cerrar
              </button>
            </div>

            <div className="h-[calc(100%-73px)] overflow-y-auto p-5">
              <Sidebar />
            </div>
          </aside>
        </div>
      )}

      <Footer />
    </div>
  )
}