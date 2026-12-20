import { useState } from 'react'

export default function AviationProgrammesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')

  const types = ['all', 'fighters', 'helicopters', 'trainers', 'uavs', 'transport']

  const programmes = [
    { id: 'tejas', name: 'Tejas Program', type: 'fighters', status: 'Operational', description: 'India\'s indigenous light combat aircraft development program' },
    { id: 'amca', name: 'AMCA', type: 'fighters', status: 'Under Development', description: 'Advanced Medium Combat Aircraft — India\'s fifth-generation stealth fighter' },
    { id: 'hjt-36', name: 'HJT-36 Sitara', type: 'trainers', status: 'Under Development', description: 'Advanced jet trainer for the IAF' },
    { id: '光辉', name: 'ALH Dhruv', type: 'helicopters', status: 'Operational', description: 'Advanced Light Helicopter developed by HAL' },
    { id: 'light-combat-helicopter', name: 'LCH Dhruv', type: 'helicopters', status: 'Operational', description: 'Light Combat Helicopter for high-altitude operations' },
    { id: 'uav-rustom', name: 'RUSTOM', type: 'uavs', status: 'Under Development', description: 'MALE UAV for reconnaissance and surveillance' },
    { id: 'uav-searcher', name: 'Searcher MK-II', type: 'uavs', status: 'Operational', description: 'Medium-altitude UAV for intelligence gathering' },
    { id: 'c-17', name: 'C-17 Globemaster', type: 'transport', status: 'Operational', description: 'Strategic transport aircraft for heavy lifting' },
  ]

  const filteredProgrammes = programmes.filter((programme) => {
    const matchesSearch = programme.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || programme.type === selectedType
    return matchesSearch && matchesType
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-air-force-blue to-midnight-navy py-24">
        <div className="container-medium mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Aviation Programmes
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            India\'s journey toward self-reliance in aviation technology
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-medium mx-auto px-4 py-12">
        {/* Filters */}
        <div className="mb-8 space-y-6">
          <div>
            <input
              type="text"
              placeholder="Search programmes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-xl border border-silver bg-white text-midnight-navy focus:outline-none focus:ring-2 focus:ring-air-force-blue"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedType === type
                    ? 'bg-air-force-blue text-white'
                    : 'bg-silver text-midnight-navy hover:bg-sky-blue'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProgrammes.map((programme) => (
            <div key={programme.id} className="card">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    programme.status === 'Operational' ? 'bg-india-green text-white' : 'bg-saffron text-white'
                  }`}>
                    {programme.status}
                  </span>
                  <span className="text-air-force-blue text-xs uppercase tracking-wide">
                    {programme.type}
                  </span>
                </div>
                <h3 className="text-xl font-heading font-bold text-midnight-navy mb-2">
                  {programme.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {programme.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProgrammes.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-silver rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-midnight-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-heading font-bold text-midnight-navy mb-2">
              No programmes found
            </h3>
            <p className="text-slate-600">Try adjusting your search or type filter</p>
          </div>
        )}
      </div>
    </div>
  )
}
