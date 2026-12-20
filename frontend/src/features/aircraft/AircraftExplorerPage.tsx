import { useState, useEffect } from 'react'

interface Aircraft {
  id: string
  name: string
  category: string
  origin: string
  manufacturer: string
  image: string
  description: string
  categoryLabel: string
}

export default function AircraftExplorerPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedAircraft, setSelectedAircraft] = useState<Aircraft | null>(null)

  const aircraftData: Aircraft[] = [
    {
      id: 'tejas',
      name: 'HAL Tejas',
      category: 'Fighters',
      origin: 'India',
      manufacturer: 'HAL',
      image: '/images/aircraft/tejas.jpg',
      description: 'India’s first indigenous multi-role light combat aircraft. Developed by DRDO and manufactured by HAL. Operational since 2015.',
      categoryLabel: 'Light Combat Aircraft'
    },
    {
      id: 'su-30mki',
      name: 'Su-30 MKI',
      category: 'Fighters',
      origin: 'Russia',
      manufacturer: 'IRSC',
      image: '/images/aircraft/su30mki.jpg',
      description: 'Advanced air superiority fighter with thrust vectoring and supermaneuverability. In service since 2000.',
      categoryLabel: 'Air Superiority Fighter'
    },
    {
      id: 'rafale',
      name: 'Rafale',
      category: 'Fighters',
      origin: 'France',
      manufacturer: 'Dassault Aviation',
      image: '/images/aircraft/rafale.jpg',
      description: 'French twin-engine multirole fighter with nuclear strike capability. Inducted in 2020.',
      categoryLabel: 'Multi-Role Fighter'
    },
    {
      id: 'mirage-2000',
      name: 'Mirage 2000',
      category: 'Fighters',
      origin: 'France',
      manufacturer: 'Dassault Aviation',
      image: '/images/aircraft/mirage2000.jpg',
      description: 'Delta-wing multirole fighter. Key player in Kargil War operations.',
      categoryLabel: 'Multi-Role Fighter'
    },
    {
      id: 'mig-29',
      name: 'MiG-29',
      category: 'Fighters',
      origin: 'Russia',
      manufacturer: 'Mikoyan',
      image: '/images/aircraft/mig29.jpg',
      description: 'Air superiority fighter. Upgraded with Israeli radars.',
      categoryLabel: 'Air Superiority Fighter'
    },
    {
      id: 'mi-17',
      name: 'Mi-17 V5',
      category: 'Helicopters',
      origin: 'Russia',
      manufacturer: 'Mil Moscow',
      image: '/images/aircraft/mi17.jpg',
      description: 'Medium utility helicopter. Workhorse of IAF transport fleet.',
      categoryLabel: 'Utility Helicopter'
    },
    {
      id: 'ch-47',
      name: 'Chinook',
      category: 'Helicopters',
      origin: 'USA',
      manufacturer: 'Boeing',
      image: '/images/aircraft/chinook.jpg',
      description: 'Heavy-lift tandem rotor helicopter. High-altitude capabilities.',
      categoryLabel: 'Heavy Lift Helicopter'
    },
    {
      id: 'apache',
      name: 'Apache',
      category: 'Helicopters',
      origin: 'USA',
      manufacturer: 'Boeing',
      image: '/images/aircraft/apache.jpg',
      description: 'Advanced attack helicopter. Equipped with Hellfire missiles.',
      categoryLabel: 'Attack Helicopter'
    },
    {
      id: 'c-17',
      name: 'C-17 Globemaster',
      category: 'Transport',
      origin: 'USA',
      manufacturer: 'Boeing',
      image: '/images/aircraft/c-17.jpg',
      description: 'Strategic transport aircraft. Can operate from rough airstrips.',
      categoryLabel: 'Strategic Transport'
    },
    {
      id: 'a-330',
      name: 'A330 MRTT',
      category: 'Transport',
      origin: 'Europe',
      manufacturer: 'Airbus',
      image: '/images/aircraft/a330-mrtt.jpg',
      description: 'Multi-role tanker transport. Provides air-to-air refuelling.',
      categoryLabel: 'Tanker/Transport'
    },
  ]

  const categories = ['All', 'Fighters', 'Transport', 'Helicopters']

  const filteredAircraft = aircraftData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const selectedAircraftData = aircraftData.find(a => a.id === selectedAircraft?.id) || aircraftData[0]

  useEffect(() => {
    if (filteredAircraft.length > 0 && !selectedAircraft) {
      setSelectedAircraft(filteredAircraft[0])
    }
  }, [filteredAircraft, selectedAircraft])

  return (
    <div className="bg-off-white dark:bg-dark-surface min-h-screen">
      {/* Compact Header */}
      <div className="bg-deep-midnight-navy text-white py-12 lg:py-16">
        <div className="container-large mx-auto px-6 sm:px-8 lg:px-12">
          <div className="mb-4">
            <span className="text-air-force-blue text-xs font-bold uppercase tracking-[0.2em]">
              THE MACHINES
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Engineering the edge of the sky.
          </h1>
          <p className="text-air-force-blue/80 max-w-2xl">
            From indigenous ingenuity to supersonic engineering, discover the machines that carry India's air power.
          </p>
        </div>
      </div>

      {/* Content Area */}
      <div className="container-large mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel - Search, Filters, Aircraft List */}
          <div className="lg:col-span-4 space-y-6">
            {/* Search */}
            <div>
              <input
                type="text"
                placeholder="Search aircraft..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-air-force-blue/20 bg-white dark:bg-dark-card text-deep-midnight-navy dark:text-off-white focus:outline-none focus:ring-2 focus:ring-air-force-blue"
              />
            </div>

            {/* Category Filters */}
            <div className="mb-6">
  <label
    htmlFor="aircraft-category"
    className="aircraft-label block text-sm font-medium mb-2"
  >
    Aircraft category
  </label>

  <select
    id="aircraft-category"
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
    className="aircraft-dropdown w-full px-4 py-3 rounded-lg cursor-pointer"
  >
    {categories.map((category) => (
      <option key={category} value={category}>
        {category === 'All' ? 'All Aircraft' : category}
      </option>
    ))}
  </select>
</div>

            {/* Aircraft List */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-air-force-blue mb-4">
                FLEET LIST
              </h3>
              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                {filteredAircraft.map((aircraft) => (
                  <button
                    key={aircraft.id}
                    onClick={() => setSelectedAircraft(aircraft)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      selectedAircraft?.id === aircraft.id
                        ? 'bg-air-force-blue/10 border-air-force-blue'
                        : 'bg-white dark:bg-dark-card border-air-force-blue/10 hover:border-air-force-blue/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-deep-midnight-navy dark:text-off-white">
                        {aircraft.name}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-air-force-blue/60">
                        {aircraft.origin}
                      </span>
                    </div>
                    <div className="text-xs text-air-force-blue/50 mt-1">
                      {aircraft.categoryLabel}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Detailed Aircraft View */}
          <div className="lg:col-span-8">
            {selectedAircraftData && (
              <div className="card animate-fade-in-up">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={selectedAircraftData.image}
                    alt={selectedAircraftData.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-air-force-blue text-white text-xs font-bold uppercase tracking-wider rounded mb-2">
                      {selectedAircraftData.categoryLabel}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                      {selectedAircraftData.name}
                    </h2>
                    <div className="flex items-center gap-4 mt-2 text-white/80 text-sm">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {selectedAircraftData.origin}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {selectedAircraftData.manufacturer}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 lg:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-bold text-deep-midnight-navy dark:text-off-white mb-4">
                        Technical Specifications
                      </h3>
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between border-b border-air-force-blue/10 pb-2">
                          <dt className="text-air-force-blue/60">Category</dt>
                          <dd className="font-medium text-deep-midnight-navy dark:text-off-white">
                            {selectedAircraftData.categoryLabel}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-air-force-blue/10 pb-2">
                          <dt className="text-air-force-blue/60">Country</dt>
                          <dd className="font-medium text-deep-midnight-navy dark:text-off-white">
                            {selectedAircraftData.origin}
                          </dd>
                        </div>
                        <div className="flex justify-between border-b border-air-force-blue/10 pb-2">
                          <dt className="text-air-force-blue/60">Manufacturer</dt>
                          <dd className="font-medium text-deep-midnight-navy dark:text-off-white">
                            {selectedAircraftData.manufacturer}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-deep-midnight-navy dark:text-off-white mb-4">
                        Description
                      </h3>
                      <p className="text-deep-midnight-navy dark:text-off-white leading-relaxed">
                        {selectedAircraftData.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 lg:px-8 pb-6 lg:pb-8">
                  <button className="px-6 py-3 bg-air-force-blue text-white font-medium rounded-lg hover:bg-sky-blue transition-colors">
                    Compare Aircraft
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
