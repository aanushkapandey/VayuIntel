import { Link } from 'react-router-dom'

interface Programme {
  id: string
  name: string
  category: string
  image: string
  description: string
  status?: string
  type: 'operational' | 'under-development'
}

const FEATURED_PROGRAMMES: Programme[] = [
  {
    id: 'tejas',
    name: 'HAL Tejas',
    category: 'Light Combat Aircraft',
    image: '/images/programmes/tejas-programme.jpg',
    description: 'India\'s indigenous light combat aircraft development program. Operational since 2015.',
    status: 'Operational',
    type: 'operational',
  },
  {
    id: 'amca',
    name: 'Advanced Medium Combat Aircraft',
    category: '5th Generation Fighter',
    image: '/images/programmes/amca.jpg',
    description: 'India\'s fifth-generation stealth fighter under development. Expected operational by 2032.',
    status: 'Under Development',
    type: 'under-development',
  },
  {
    id: 'hjt-36',
    name: 'HJT-36 Sitara',
    category: 'Advanced Jet Trainer',
    image: '/images/programmes/hjt-36.jpg',
    description: 'Advanced jet trainer for the IAF with supermaneuverability capability.',
    status: 'Under Development',
    type: 'under-development',
  },
  {
    id: 'dhruv',
    name: 'ALH Dhruv',
    category: 'Multi-Purpose Helicopter',
    image: '/images/programmes/dhruv.jpg',
    description: 'Advanced Light Helicopter developed by HAL. Widely used by IAF and other services.',
    status: 'Operational',
    type: 'operational',
  },
]

export default function AviationProgrammes() {
  return (
    <div className="bg-off-white dark:bg-deep-navy">
      <div className="container-medium mx-auto py-16">
        <div className="text-center mb-16">
          <span className="section-label">06 / The Future of Flight</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-navy dark:text-off-white mb-4">
            Designed in India. Built for tomorrow.
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            Discover India\'s journey toward self-reliance in aviation technology and next-generation platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {FEATURED_PROGRAMMES.map((programme, index) => (
            <div key={programme.id} className="card group cursor-pointer flex flex-col md:flex-row overflow-hidden">
              <div className="relative md:w-2/5 h-56 md:h-auto overflow-hidden">
                <img
                  src={programme.image}
                  alt={programme.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    programme.type === 'operational'
                      ? 'bg-green-600 text-white'
                      : 'bg-saffron text-midnight-navy'
                  }`}>
                    {programme.status}
                  </span>
                </div>
              </div>
              <div className="p-6 md:w-3/5 flex flex-col justify-center">
                <span className="text-air-force-blue text-xs font-bold uppercase tracking-wider mb-2">
                  {programme.category}
                </span>
                <h3 className="text-xl md:text-2xl font-heading font-bold text-midnight-navy dark:text-off-white mb-2 group-hover:text-saffron transition-colors">
                  {programme.name}
                </h3>
                <p className="text-muted-text text-sm leading-relaxed">
                  {programme.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/programmes" className="btn-outline">
            Explore All Programmes
          </Link>
        </div>
      </div>
    </div>
  )
}
