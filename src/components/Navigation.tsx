import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="bg-emerald-950 text-white">
      <nav
        aria-label="Основная навигация"
        className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 sm:px-8"
      >
        <NavLink
          to="/"
          end
          className="inline-flex min-h-11 items-center rounded-lg px-4 py-2 font-semibold text-emerald-50 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-[current=page]:bg-white aria-[current=page]:text-emerald-950"
        >
          Каталог
        </NavLink>
        <NavLink
          to="/favorites"
          className="inline-flex min-h-11 items-center rounded-lg px-4 py-2 font-semibold text-emerald-50 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-[current=page]:bg-white aria-[current=page]:text-emerald-950"
        >
          <span className="inline-flex items-center gap-2" aria-live="polite" aria-atomic="true">
            Избранное
            <span className="min-w-6 rounded-full bg-emerald-100 px-2 text-center text-sm text-emerald-950">
              {favoriteCount}
            </span>
          </span>
        </NavLink>
      </nav>
    </header>
  )
}
