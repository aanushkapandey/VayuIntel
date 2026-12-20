import SafeImage from '../../components/common/SafeImage'
import { useState } from 'react'

export default function AirshowsEventsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')

  const types = ['all', 'airshow', 'ceremony', 'exercise', 'anniversary']

  const events = [
    { id: 'iaf-day', name: 'Indian Air Force Day', type: 'anniversary', date: '8 October', location: 'Various Bases', description: 'Celebrated on 8 October each year, marking the founding of the IAF in 1932' },
    { id: 'vayu-shakti', name: 'Vayu Shakti', type: 'exercise', date: 'February 2024', location: 'Pokhran', description: 'Demonstration of IAF\'s airpower capabilities with precision strikes' },
    { id: 'aero-india', name: 'Aero India', type: 'airshow', date: 'February 2025', location: 'Bengaluru', description: 'Biennial international airshow and aerospace exhibition' },
    { id: 'suryakiran', name: 'Suryakiran Display', type: 'airshow', date: 'Various Dates', location: 'Across India', description: 'IAF\'s aerobatic team performing at airshows across India' },
    { id: 'ind-indo', name: 'Ind-Indo Pair', type: 'exercise', date: 'Annual', location: 'France', description: 'Bilateral air exercise between IAF and French Air Force' },
    { id: 'tushar', name: 'Tushar Display', type: 'ceremony', date: 'Republic Day', location: 'New Delhi', description: 'Parade and aerial display during Republic Day celebrations' },
  ]

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) || event.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || event.type === selectedType
    return matchesSearch && matchesType
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-air-force-blue to-midnight-navy py-24">
        <div className="container-medium mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Airshows & Events
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Upcoming events, airshows, and IAF ceremonies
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
              placeholder="Search events..."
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
          {filteredEvents.map((event) => (
            <div key={event.id} className="card">
              <div className="relative h-40 overflow-hidden">
                <SafeImage
                  src={`/images/events/${event.id}.jpg`}
                  alt={event.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-saffron text-white px-3 py-1 rounded-full text-sm font-medium">
                    {event.type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-midnight-navy mb-2">
                  {event.name}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-slate-600 mb-3">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {event.date}
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {event.location}
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-silver rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-midnight-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-heading font-bold text-midnight-navy mb-2">
              No events found
            </h3>
            <p className="text-slate-600">Try adjusting your search or type filter</p>
          </div>
        )}
      </div>
    </div>
  )
}
