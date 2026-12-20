import { Link } from 'react-router-dom'

interface Squadron {
  id: string
  name: string
  nickname: string
  image: string
  description: string
  aircraft?: string
}

const FEATURED_SQUADRONS: Squadron[] = [
  {
    id: 'tigers',
    name: 'No. 18 Squadron',
    nickname: 'The Tigers',
    image: '/images/squadrons/tigers.jpg',
    description: 'Operated MiG-21s, MiG-29s, and now Su-30MKIs. A versatile combat unit with distinguished service.',
    aircraft: 'Current: Su-30 MKI',
  },
  {
    id: 'golden-arrows',
    name: 'No. 7 Squadron',
    nickname: 'The Golden Arrows',
    image: '/images/squadrons/golden-arrows.jpg',
    description: 'One of the oldest squadrons with a distinguished combat record in multiple conflicts.',
    aircraft: 'Current: Mirage 2000',
  },
  {
    id: 'flying-daggers',
    name: 'No. 9 Squadron',
    nickname: 'The Flying Daggers',
    image: '/images/squadrons/flying-daggers.jpg',
    description: 'First IAF unit to operate the Rafale multirole fighter aircraft.',
    aircraft: 'Current: Rafale',
  },
]

export default function FeaturedSquadrons() {
  return (
    <div className="bg-steel-blue text-white py-16 lg:py-32">
      <div className="container-medium mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <span className="section-label">04 / Wings of Valour</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            More than machines. A legacy of squadrons.
          </h2>
          <p className="text-lg text-sky-blue/80 max-w-2xl mx-auto">
            Discover the elite flying units that defend Indian skies with pride and distinction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_SQUADRONS.map((squadron, index) => (
            <Link
              key={squadron.id}
              to={`/squadrons/${squadron.id}`}
              className="card group cursor-pointer bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={squadron.image}
                  alt={squadron.nickname}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-saffron text-midnight-navy px-3 py-1 rounded-full text-sm font-bold">
                    {squadron.nickname}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-heading font-bold text-white mb-2">
                  {squadron.name}
                </h3>
                <p className="text-sky-blue text-sm font-semibold mb-2">
                  Aircraft: {squadron.aircraft}
                </p>
                <p className="text-slate-300/80 text-sm leading-relaxed">
                  {squadron.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/squadrons" className="btn-outline">
            Explore All Squadrons
          </Link>
        </div>
      </div>
    </div>
  )
}
