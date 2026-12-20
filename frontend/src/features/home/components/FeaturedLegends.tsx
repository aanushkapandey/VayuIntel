import { Link } from 'react-router-dom'

interface Legend {
  id: string
  name: string
  rank: string
  image: string
  description: string
  year?: string
}

const FEATURED_LEGENDS: Legend[] = [
  {
    id: 'arjan-singh',
    name: 'Marshal of the IAF Arjan Singh',
    rank: 'First Marshal of the Indian Air Force',
    image: '/images/legends/arjan-singh.jpg',
    description: 'Only officer to be conferred the rank of Marshal of the Indian Air Force. Led the IAF during the 1965 war.',
    year: '1919–2017',
  },
  {
    id: 'nirmal-jit-singh-sekhon',
    name: 'Flying Officer Nirmal Jit Singh Sekhon',
    rank: 'Param Vir Chakra',
    image: '/images/legends/nirmal-jit-singh-sekhon.jpg',
    description: 'Posthumous recipient of the Param Vir Chakra — India\'s highest military decoration for gallantry.',
    year: '1947–1971',
  },
  {
    id: 'ab-devayya',
    name: 'Squadron Leader Ajjamada Boppayya Devayya',
    rank: 'Maha Vir Chakra',
    image: '/images/legends/ab-devayya.jpg',
    description: 'Heroic fighter pilot who displayed exceptional courage during the 1965 war.',
    year: '1930–1965',
  },
  {
    id: 'subroto-mukerjee',
    name: 'Air Marshal Subroto Mukerjee',
    rank: 'First Indian Chief of the Air Staff',
    image: '/images/legends/subroto-mukerjee.jpg',
    description: 'Visionary leader who laid the foundation for modern IAF and served as its first Indian CAS.',
    year: '1911–1960',
  },
]

export default function FeaturedLegends() {
  return (
    <div className="bg-off-white dark:bg-deep-navy">
      <div className="container-medium mx-auto py-16">
        <div className="text-center mb-12">
          <span className="section-label">03 / The People Behind the Legacy</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-navy dark:text-off-white mb-4">
            Courage beyond the clouds.
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            Discover the extraordinary individuals whose courage, leadership and dedication shaped Indian aviation history.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURED_LEGENDS.map((legend, index) => (
            <Link
              key={legend.id}
              to={`/legends/${legend.id}`}
              className="card group cursor-pointer flex flex-col md:flex-row overflow-hidden"
            >
              <div className="relative md:w-2/5 h-64 md:h-auto overflow-hidden">
                <img
                  src={legend.image}
                  alt={legend.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              </div>
              <div className="p-6 md:w-3/5 flex flex-col justify-center">
                <h3 className="text-xl md:text-2xl font-heading font-bold text-midnight-navy dark:text-off-white mb-1">
                  {legend.name}
                </h3>
                <p className="text-air-force-blue font-medium mb-2 dark:text-sky-blue">{legend.rank}</p>
                <div className="text-sm text-muted-text mb-3">{legend.year}</div>
                <p className="text-muted-text text-sm leading-relaxed mb-4 flex-grow">
                  {legend.description}
                </p>
                <div className="flex items-center text-air-force-blue text-sm font-semibold group-hover:text-saffron transition-colors">
                  Read Their Story <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/legends" className="btn-outline">
            Explore All Legends
          </Link>
        </div>
      </div>
    </div>
  )
}
