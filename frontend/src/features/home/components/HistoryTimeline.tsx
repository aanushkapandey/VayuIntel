import { Link } from 'react-router-dom'

interface HistoryEvent {
  id: string
  year: string
  title: string
  description: string
  image?: string
}

const HISTORY_EVENTS: HistoryEvent[] = [
  {
    id: '1932',
    year: '1932',
    title: 'Founding of the IAF',
    description: 'The Indian Air Force was officially established on 8 October 1932 with three royal air force-trained pilots and six Hawker biplanes.',
    image: '/images/history/iaf-founding.jpg',
  },
  {
    id: '1947',
    year: '1947',
    title: 'Partition & Kashmir',
    description: 'IAF helicopters lift troops into Srinagar during the Kashmir conflict, marking its first combat deployment.',
    image: '/images/history/kashmir-1947.jpg',
  },
  {
    id: '1965',
    year: '1965',
    title: 'Indo-Pak War',
    description: 'IAF conducted Operation Trident, striking key installations and gaining air superiority.',
    image: '/images/history/iaf-1965.jpg',
  },
  {
    id: '1971',
    year: '1971',
    title: 'Bangladesh Liberation',
    description: 'IAF achieved complete air superiority and conducted effective ground support operations.',
    image: '/images/history/1971-war.jpg',
  },
  {
    id: '1999',
    year: '1999',
    title: 'Kargil War',
    description: 'IAF conducted Operation Safed Sagar, providing crucial air support during high-altitude operations.',
    image: '/images/history/kargil-1999.jpg',
  },
  {
    id: '2020',
    year: '2020',
    title: 'Rafale Induction',
    description: 'India received its first Rafale multirole fighter aircraft, marking a major modernization milestone.',
    image: '/images/history/rafale-2020.jpg',
  },
]

export default function HistoryTimeline() {
  return (
    <div className="bg-off-white dark:bg-deep-navy">
      <div className="container-medium mx-auto py-16">
        <div className="text-center mb-16">
          <span className="section-label">05 / Through the Decades</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-navy dark:text-off-white mb-4">
            A journey written in the skies.
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            From formation day to modern operations — trace the evolution of Indian air power.
          </p>
        </div>

        <div className="relative border-l-2 border-air-force-blue dark:border-sky-blue ml-4 md:ml-auto">
          {HISTORY_EVENTS.map((event, index) => (
            <div
              key={event.id}
              className={`relative pl-8 md:pl-0 mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'} mb-6 md:mb-0`}>
                <div className={`card p-6 md:p-8 ${index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'}`}>
                  <div className="text-5xl font-heading font-bold text-air-force-blue mb-4">{event.year}</div>
                  <h3 className="text-2xl font-heading font-bold text-midnight-navy dark:text-off-white mb-3">
                    {event.title}
                  </h3>
                  <p className="text-muted-text text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-air-force-blue dark:bg-sky-blue rounded-full border-4 border-off-white dark:border-deep-navy shadow-lg" />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/history" className="btn-outline">
            View Full History
          </Link>
        </div>
      </div>
    </div>
  )
}
