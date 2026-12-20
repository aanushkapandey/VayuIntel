import { useState, useEffect } from 'react'

interface Legend {
  id: string
  name: string
  rank: string
  image: string
  awards: string
  years: string
  bio: string
  contribution: string
}

export default function IafLegendsPage() {
  const [selectedLegend, setSelectedLegend] = useState<Legend | null>(null)

  const legends: Legend[] = [
    {
      id: 'arjan-singh',
      name: 'Marshal of the IAF Arjan Singh',
      rank: 'Marshal of the Indian Air Force',
      image: '/images/legends/arjan-singh.jpg',
      awards: 'Padma Vibhushan, Padma Bhushan, DFC',
      years: '1919–2017',
      bio: 'Only officer to be conferred the rank of Marshal of the Indian Air Force. Led the IAF during the 1965 war with exceptional strategic acumen.',
      contribution: 'First Chief of Air Staff, leadership in 1965 war, first Indian to command an air force in war'
    },
    {
      id: 'nirmal-jit-singh-sekhon',
      name: 'Flying Officer Nirmal Jit Singh Sekhon',
      rank: 'Param Vir Chakra',
      image: '/images/legends/nirmal-jit-singh-sekhon.jpg',
      awards: 'Param Vir Chakra (Posthumous)',
      years: '1947–1971',
      bio: 'Posthumous recipient of the Param Vir Chakra — India\'s highest military decoration for gallantry. Fought valiantly during the 1971 war.',
      contribution: 'Single-handedly engaged enemy aircraft, shooting down one before being martyred'
    },
    {
      id: 'ab-devayya',
      name: 'Squadron Leader Ajjamada Boppayya Devayya',
      rank: 'Maha Vir Chakra',
      image: '/images/legends/arjan-singh.jpg',
      awards: 'Maha Vir Chakra (Posthumous)',
      years: '1930–1965',
      bio: 'Heroic fighter pilot who displayed exceptional courage during the 1965 war, destroying enemy positions despite being critically wounded.',
      contribution: 'Key role inBattle of Asal Uttar, destroyed enemy tanks before being martyred'
    },
    {
      id: 'subroto-mukerjee',
      name: 'Air Marshal Subroto Mukerjee',
      rank: 'First Indian Chief of the Air Staff',
      image: '/images/legends/subroto-mukerjee.jpg',
      awards: 'Padma Bhushan',
      years: '1911–1960',
      bio: 'Visionary leader who laid the foundation for modern IAF and served as its first Indian CAS. A pioneer in Indian military aviation.',
      contribution: 'First Indian Chief of the Air Staff, established IAF as a modern air force'
    },
  ]

  const closeOverlay = () => setSelectedLegend(null)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOverlay()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <div className="bg-off-white dark:bg-dark-surface min-h-screen">
      {/* Compact Header */}
      <div className="bg-deep-midnight-navy text-white py-12 lg:py-16">
        <div className="container-large mx-auto px-6 sm:px-8 lg:px-12">
          <div className="mb-4">
            <span className="text-air-force-blue text-xs font-bold uppercase tracking-[0.2em]">
              THE HALL OF HONOUR
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Courage has a name.
          </h1>
          <p className="text-air-force-blue/80 max-w-2xl">
            Some flew into history. Others changed its course. Discover the extraordinary individuals whose courage defined the Indian Air Force.
          </p>
          <p className="text-xs text-air-force-blue/60 mt-4 font-medium">
            Select a portrait to discover their legacy
          </p>
        </div>
      </div>

      {/* Portrait Gallery */}
      <div className="container-large mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {legends.map((legend) => (
            <button
              key={legend.id}
              onClick={() => setSelectedLegend(legend)}
              className={`relative group text-left focus:outline-none ${
                selectedLegend?.id === legend.id ? 'ring-2 ring-air-force-blue rounded-lg' : ''
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden rounded-lg bg-dark-card">
                <img
                  src={legend.image}
                  alt={legend.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-heading font-bold text-deep-midnight-navy dark:text-off-white">
                  {legend.name}
                </h3>
                <p className="text-air-force-blue font-medium">{legend.rank}</p>
                <p className="text-sm text-air-force-blue/50">{legend.years}</p>
              </div>

              {selectedLegend?.id === legend.id && (
                <div className="absolute top-4 right-4 w-3 h-3 bg-air-force-blue rounded-full ring-4 ring-off-white dark:ring-dark-surface" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Biography Overlay */}
      {selectedLegend && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={closeOverlay}
        >
          <div
            className="bg-off-white dark:bg-dark-card max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeOverlay}
              className="absolute top-4 right-4 p-2 text-air-force-blue hover:bg-air-force-blue/10 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative h-80">
              <img
                src={selectedLegend.image}
                alt={selectedLegend.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2">
                  {selectedLegend.name}
                </h2>
                <p className="text-air-force-blue text-xl font-medium">{selectedLegend.rank}</p>
                <div className="flex items-center gap-4 mt-2 text-white/80 text-sm">
                  <span>{selectedLegend.years}</span>
                  <span className="text-air-force-blue/40">•</span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {selectedLegend.awards}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-air-force-blue mb-2">
                    Contribution
                  </h3>
                  <p className="text-deep-midnight-navy dark:text-off-white leading-relaxed">
                    {selectedLegend.contribution}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-air-force-blue mb-2">
                    Biography
                  </h3>
                  <p className="text-deep-midnight-navy dark:text-off-white leading-relaxed">
                    {selectedLegend.bio}
                  </p>
                </div>

                <div className="bg-air-force-blue/5 rounded-lg p-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-air-force-blue mb-3">
                    Legacy
                  </h4>
                  <p className="text-deep-midnight-navy dark:text-off-white/80 text-sm">
                    Their courage and leadership continue to inspire generations of Indian Air Force personnel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
