import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { NAV } from '../../content/site'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { Emblem } from '../ui/Emblem'

export function SiteHeader() {
  const { pathname } = useLocation()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  // The menu is scoped to the route it was opened on. Navigating (including
  // with the back button) therefore closes it without an effect that writes
  // state after render.
  const [menu, setMenu] = useState<{ open: boolean; path: string }>({ open: false, path: pathname })
  const open = menu.open && menu.path === pathname
  const setOpen = (next: boolean) => setMenu({ open: next, path: pathname })

  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu((current) => ({ ...current, open: false }))
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    const frame = window.requestAnimationFrame(() => firstLinkRef.current?.focus())
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.cancelAnimationFrame(frame)
    }
  }, [open])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] transition-colors duration-150 ${
      isActive ? 'text-gold-300' : 'text-ivory-50/75 hover:text-ivory-50'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-950/95 backdrop-blur supports-[backdrop-filter]:bg-navy-950/85">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-5 sm:gap-6 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3 text-left" aria-label="SAFAC home">
          <Emblem size={42} />
          <span className="min-w-0 leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-[0.08em] text-ivory-50">SAFAC</span>
            <span className="block truncate text-[11px] text-ivory-50/60">St. Anthony of Padua · Buea Town</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <NavLink key={item.key} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-px bg-gold-400" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/membership"
            className="hidden whitespace-nowrap rounded-full bg-gold-500 px-5 py-2.5 text-sm font-medium text-navy-950 transition-colors duration-150 hover:bg-gold-400 sm:inline-flex"
          >
            Join the Choir
          </Link>
          <button
            ref={toggleRef}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ivory-50 hover:bg-white/10 xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-navy-950 motion-safe:animate-[menu-in_180ms_ease-out] xl:hidden"
        >
          <ul className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
            {NAV.map((item, index) => (
              <li key={item.key}>
                <NavLink
                  ref={index === 0 ? firstLinkRef : undefined}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex w-full items-center justify-between border-b border-white/5 py-3.5 font-serif text-2xl ${
                      isActive ? 'text-gold-300' : 'text-ivory-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-5">
              <Link
                to="/membership"
                onClick={() => setOpen(false)}
                className="block w-full rounded-full bg-gold-500 px-5 py-3 text-center text-sm font-medium text-navy-950"
              >
                Join the Choir
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
