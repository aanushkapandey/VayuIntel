import { Link } from 'react-router-dom'

interface Aircraft {
  id: string
  name: string
  category: string
  origin: string
  image: string
  description: string
  year?: string
}

const FEATURED_AIRCRAFT: Aircraft[] = [
  {
    id: 'tejas',
    name: 'HAL Tejas',
    category: 'Light Combat Aircraft',
    origin: 'India',
    image: '/images/aircraft/tejas.jpg',
    description: "India's first indigenous multi-role light combat aircraft. Developed by DRDO and manufactured by HAL.",
    year: 'First Flight: 2000',
  },
  {
    id: 'su-30mki',
    name: 'Su-30 MKI',
    category: 'Air Superiority Fighter',
    origin: 'Russia',
    image: '/images/aircraft/su30mki.jpg',
    description: 'Advanced air superiority fighter with thrust vectoring and supermaneuverability.',
    year: 'In Service: 2000',
  },
  {
    id: 'rafale',
    name: 'Rafale',
    category: 'Multi-Role Fighter',
    origin: 'France',
    image: '/images/aircraft/rafale.jpg',
    description: 'French twin-engine delta-wing multirole fighter aircraft with nuclear strike capability.',
    year: 'Inducted: 2020',
  },
  {
    id: 'marut',
    name: 'HF-24 Marut',
    category: 'Strike Fighter',
    origin: 'India',
    image: '/images/aircraft/marut.jpg',
    description: "India's first indigenous jet aircraft and combat aircraft. A pioneering achievement.",
    year: 'First Flight: 1961',
  },
]

export default function FeaturedAircraft() {
  return (
    <div className="bg-off-white dark:bg-deep-navy">
      <div className="container-medium mx-auto py-16">
        <div className="text-center mb-12">
          <span className="section-label">01 / Explore the Fleet</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-navy dark:text-off-white mb-4">
            Engineering the extraordinary.
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            Discover the iconic machines that have shaped Indian air power
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_AIRCRAFT.map((aircraft, index) => (
            <Link
              key={aircraft.id}
              to={`/aircraft/${aircraft.id}`}
              className="card group cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={aircraft.image}
                  alt={aircraft.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-saffron text-midnight-navy text-xs font-bold uppercase tracking-wider rounded mb-2">
                    {aircraft.category}
                  </span>
                  <p className="text-white/90 text-sm flex items-center">
                    {aircraft.origin}
                    <span className="mx-2 text-sky-blue">•</span>
                    {aircraft.year}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-midnight-navy dark:text-off-white mb-2 group-hover:text-saffron transition-colors">
                  {aircraft.name}
                </h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  {aircraft.description}
                </p>
                <div className="mt-4 flex items-center text-air-force-blue text-sm font-semibold group-hover:translate-x-2 transition-transform">
                  Explore <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/aircraft" className="btn-outline">
            Explore the Entire Fleet
          </Link>
        </div>
      </div>
    </div>
  )
}
