import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory-white">
      <div className="text-center max-w-md px-4">
        <h1 className="text-8xl font-heading font-bold text-midnight-navy mb-4">
          404
        </h1>
        <h2 className="text-3xl font-heading font-bold text-midnight-navy mb-4">
          Page Not Found
        </h2>
        <p className="text-slate-600 mb-8">
          The page you're looking for doesn't exist or has been moved. Please check the URL or navigate to a different page.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-air-force-blue text-white rounded-lg hover:bg-sky-blue transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
