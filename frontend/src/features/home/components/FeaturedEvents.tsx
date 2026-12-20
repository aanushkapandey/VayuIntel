import { Link } from 'react-router-dom'

interface Event {
  id: string
  name: string
  type: string
  image: string
  description: string
  date?: string
  location?: string
}

const FEATURED_EVENTS: Event[] = [
  {
    id: 'iaf-day',
    name: 'Indian Air Force Day',
    type: 'Anniversary',
    image: '/images/events/iaf-day.jpg',
    description: 'Celebrated on 8 October each year, marking the founding of the IAF in 1932.',
    date: '8 October',
    location: 'Various Bases',
  },
  {
    id: 'vayu-shakti',
    name: 'Vayu Shakti',
    type: 'Exercise',
    image: '/images/events/vayu-shakti.jpg',
    description: 'Demonstration of IAF\'s airpower capabilities with precision strikes and integrated operations.',
    date: 'February 2024',
    location: 'Pokhran',
  },
  {
    id: 'aero-india',
    name: 'Aero India',
    type: 'Airshow',
    image: '/images/events/aero-india.jpg',
    description: 'Biennial international airshow and aerospace exhibition hosted in Bengaluru.',
    date: 'February 2025',
    location: 'Bengaluru',
  },
  {
    id: 'suryakiran',
    name: 'Suryakiran Display',
    type: 'Aerobatic Team',
    image: '/images/events/suryakiran.jpg',
    description: 'IAF\'s aerobatic team performing at airshows across India and internationally.',
    date: 'Various Dates',
    location: 'Across India',
  },
]

export default function FeaturedEvents() {
  return (
    <div className="bg-midnight-navy text-white py-16 lg:py-32">
      <div className="container-medium mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <span className="section-label">07 / Experience Aviation</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Where the skies come alive.
          </h2>
          <p className="text-lg text-sky-blue/80 max-w-2xl mx-auto">
            Upcoming events, airshows, and IAF ceremonies that celebrate aviation excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_EVENTS.map((event, index) => (
            <Link
              key={event.id}
              to={`/events/${event.id}`}
              className="card group cursor-pointer bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading={index < 2 ? 'eager' : 'lazy'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-saffron text-midnight-navy px-3 py-1 rounded-full text-sm font-bold">
                    {event.type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-white mb-2">
                  {event.name}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-slate-300 mb-3">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-air-force-blue" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {event.date}
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-2 text-air-force-blue" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {event.location}
                  </span>
                </div>
                <p className="text-slate-300/80 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/events" className="btn-outline">
            View All Events
          </Link>
        </div>
      </div>
    </div>
  )
}
