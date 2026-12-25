
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../constants'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <nav
      className="
        navbar
        fixed top-0 left-1/2 z-50
        w-full
        -translate-x-1/2
        px-4 sm:px-6 lg:px-8
        py-3 sm:py-4
        opacity-0
      "
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <img
            src="/images/diamond.png"
            alt="logo"
            className="w-8 sm:w-10"
          />

          <p className="font-modern-negra text-xl sm:text-2xl lg:text-3xl leading-none text-white whitespace-nowrap">
            Saksham Bansal
          </p>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center md:gap-1 lg:gap-3 xl:gap-6">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="
                  cursor-pointer whitespace-nowrap
                  rounded-full
                  font-modern-negra
                  md:text-sm lg:text-base xl:text-lg
                  text-white
                  md:px-2.5 lg:px-4 py-2
                  transition-all duration-300
                  hover:bg-white/10
                  hover:text-gray-200
                  hover:backdrop-blur-md
                "
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="
            md:hidden
            flex h-10 w-10 shrink-0 items-center justify-center
            rounded-full border border-white/15 bg-white/10
            text-white transition-colors hover:bg-white/20
          "
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <ul
          className="
            md:hidden
            absolute top-full left-0 right-0 mt-2
            flex flex-col gap-1
            rounded-3xl border border-white/10
            bg-black/90 p-3
            backdrop-blur-2xl
            shadow-2xl
          "
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="
                  block w-full rounded-2xl
                  px-4 py-3
                  font-modern-negra text-lg tracking-wide text-white/90
                  transition-colors hover:bg-white/10 hover:text-white
                "
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar