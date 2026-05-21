import { NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'

const links = [
  { to: '/', label: 'EL MÁS RECIENTE' },
  { to: '/historico', label: 'HISTÓRICO' },
  { to: '/tematicas', label: 'TEMÁTICAS' },
  { to: '/podcasts', label: 'PODCASTS' },
  { to: '/suscripcion', label: 'SUSCRIPCIÓN' },
  { to: '/10-de-10', label: '10 DE 10' },
  { to: '/mp4', label: 'MP4' },
  { to: '/las-pyme-hablan', label: 'LAS PYME HABLAN' },
  { to: '/buzon', label: 'BUZÓN' },
]

export default function Navbar({ onOpenSidebar }) {
  return (
    <nav className="border-b-2 border-[#b4001e] bg-black">
      <div className="w-full overflow-x-auto lg:overflow-x-visible">
        <div className="flex min-w-max lg:min-w-0 lg:w-full">
          {links.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [
                  'flex shrink-0 items-center justify-center whitespace-nowrap px-5 py-6 text-center text-lg font-extrabold uppercase text-white transition-colors duration-200',
                  'lg:flex-1 lg:shrink lg:px-4',
                  index !== links.length - 1 ? 'border-r border-white/10' : '',
                  isActive ? 'bg-[#b4001e]' : 'hover:bg-[#8f0018]',
                ].join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={onOpenSidebar}
            className="flex shrink-0 items-center justify-center gap-2 border-l border-white/10 px-5 py-6 text-lg font-extrabold uppercase text-white transition-colors duration-200 hover:bg-[#8f0018] lg:px-6"
          >
            <Menu size={20} />
            <span>Menú</span>
          </button>
        </div>
      </div>
    </nav>
  )
}