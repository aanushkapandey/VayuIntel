
import { Link } from 'react-router-dom'

const FOOTER_LINKS = [
  {
    title: 'Explore',
    links: [
      { name: 'Home', path: '/' },
      { name: 'Aircraft', path: '/aircraft' },
      { name: 'Squadrons', path: '/squadrons' },
      { name: 'Compare', path: '/compare' },
    ],
  },
  {
    title: 'Heritage & Valour',
    links: [
      { name: 'Legends', path: '/legends' },
      { name: 'History', path: '/history' },
    ],
  },
  {
    title: 'Aviation Intelligence',
    links: [
      { name: 'Ask VayuIntel AI', path: '/ask' },
      { name: 'Fact Checker', path: '/fact-checker' },
    ],
  },
] as const

export default function Footer() {
  return (
    <footer className="vayu-footer">
      <div className="container-large py-8 lg:py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="flex items-center gap-3 mb-4"
            >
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

              <span className="footer-brand font-heading font-bold text-2xl">
                Vayu
                <span className="footer-accent">
                  Intel
                </span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed">
              From the legends who flew them to the
              machines that rule the skies.
            </p>

            <p className="text-xs mt-3 opacity-80">
              Indian Aviation. Heritage. Intelligence.
            </p>
          </div>

          {/* Navigation */}
          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>

              <h3 className="footer-heading font-heading font-semibold text-lg mb-4">
                {section.title}
              </h3>

              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="footer-link text-sm flex items-center gap-2 transition-colors"
                    >
                      <span>→</span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* Copyright */}
        <div className="border-t border-current/20 pt-4">
          <p className="text-xs text-center opacity-80">
            © {new Date().getFullYear()} VayuIntel.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}
