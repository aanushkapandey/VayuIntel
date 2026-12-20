import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Aircraft', path: '/aircraft' },
  { name: 'Squadrons', path: '/squadrons' },
  { name: 'Compare', path: '/compare' },
  { name: 'Legends', path: '/legends' },
  { name: 'History', path: '/history' },
  { name: 'Ask AI', path: '/ask' },
  { name: 'Fact Checker', path: '/fact-checker' },
] as const

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-deep-midnight-navy shadow-lg backdrop-blur-sm'
          : 'bg-deep-midnight-navy'
      }`}
    >
      <div className="container-large mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-air-force-blue to-light-sky-blue rounded-md flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
               <div className="w-10 h-10 bg-air-force-blue rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L15 10L22 15V18L15 15L14 20L17 22H7L10 20L9 15L2 18V15L9 10L12 2Z" />
                </svg>
              </div>
              
            </div>
            <div className="flex flex-col">
              <span className="text-white font-heading font-bold text-xl tracking-wide">
                Vayu<span className="text-saffron">Intel</span>
              </span>
              <span className="text-[8px] uppercase tracking-[0.12em] text-air-force-blue/70 hidden sm:block">
                Aviation Intelligence
              </span>
            </div>
          </Link>

          {/* Navigation - Desktop */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path
              
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 py-2 text-xs font-medium transition-all duration-300 rounded-md ${
                    isActive
                      ? 'text-white bg-white/10'
                      : 'text-air-force-blue/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>

          {/* Right Side - Theme Toggle */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-air-force-blue p-1.5 focus:outline-none focus:ring-2 focus:ring-air-force-blue rounded-md"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-dark-surface border-t border-air-force-blue/20 animate-fade-in">
          <div className="px-4 pt-4 pb-6 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-air-force-blue/10 text-air-force-blue'
                    : 'text-air-force-blue/70 hover:bg-air-force-blue/5 hover:text-white'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
