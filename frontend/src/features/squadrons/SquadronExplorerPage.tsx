
import { useState } from 'react'

interface Squadron {
  id: string
  number: string
  unitType: 'Squadron' | 'Helicopter Unit'
  name: string
  category: string
  image: string
  aircraft: string
  established: string
  highlight: string
  description: string
  achievements: string[]
  milestones: {
    year: string
    event: string
  }[]
  source: string
}

const squadrons: Squadron[] = [
  {
    id: 'golden-arrows',
    number: '17',
    unitType: 'Squadron',
    name: 'Golden Arrows',
    category: 'Fighters',
    image: '/images/squadrons/golden-arrows.jpg',
    aircraft: 'Dassault Rafale',
    established: '1951',
    highlight: 'Operation Safed Sagar',
    description:
      'Raised on 1 October 1951, the Golden Arrows have a distinguished history in Indian military aviation. During the Kargil War of 1999, under the command of Wing Commander B. S. Dhanoa, the squadron contributed to Operation Safed Sagar through reconnaissance and strike missions. It was re-established in 2019 ahead of the induction of the Rafale.',
    achievements: [
      'Participated in the Goa Liberation campaign.',
      'Distinguished service during the 1971 war.',
      'Participated in Operation Safed Sagar in 1999.',
      'First IAF squadron selected to induct the Rafale.'
    ],
    milestones: [
      { year: '1951', event: 'Squadron established' },
      { year: '1975', event: 'Transitioned to MiG-21M' },
      { year: '1988', event: 'Presented with Colours' },
      { year: '1999', event: 'Operation Safed Sagar' },
      { year: '2019', event: 'Squadron re-established' },
      { year: '2020', event: 'Rafale induction' }
    ],
    source:
      'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1584651'
  },

  {
    id: 'siachen-pioneers',
    number: '114',
    unitType: 'Helicopter Unit',
    name: 'Siachen Pioneers',
    category: 'Helicopters',
    image: '/images/squadrons/siachen-pioneers.jpg',
    aircraft: 'HAL Chetak / Cheetah (historical)',
    established: '1964',
    highlight: 'Operation Meghdoot',
    description:
      'The Siachen Pioneers represent one of the most demanding chapters of Indian military aviation. The unit has supported personnel deployed in the Siachen Glacier region through high-altitude flying, logistical support and rescue operations in extreme Himalayan conditions.',
    achievements: [
      'First helicopter landing on the Siachen Glacier in 1978.',
      'Long-standing support for Operation Meghdoot.',
      'Awarded the President’s Standard in 1996.',
      'Received the Chief of Air Staff Unit Citation in 2004.',
      'Earned 62 gallantry and presidential awards by 2014.'
    ],
    milestones: [
      { year: '1964', event: 'Unit established' },
      { year: '1978', event: 'Historic Siachen helicopter landing' },
      { year: '1984', event: 'Operation Meghdoot begins' },
      { year: '1996', event: 'President’s Standard' },
      { year: '2004', event: 'Unit Citation' }
    ],
    source:
      'https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=104790'
  },

  {
    id: 'flying-bullets',
    number: '18',
    unitType: 'Squadron',
    name: 'Flying Bullets',
    category: 'Fighters',
    image: '/images/squadrons/flying-bullets.jpg',
    aircraft: 'HAL Tejas',
    established: '1965',
    highlight: 'Legacy of Nirmal Jit Singh Sekhon',
    description:
      'The Flying Bullets were raised in April 1965 with Gnat aircraft. The squadron is particularly remembered for Flying Officer Nirmal Jit Singh Sekhon, who received the Param Vir Chakra posthumously for his extraordinary courage during the 1971 war. The squadron entered a new chapter with the induction of the indigenous Tejas in 2020.',
    achievements: [
      'Distinguished service during the 1971 war.',
      'Home squadron of Param Vir Chakra awardee Nirmal Jit Singh Sekhon.',
      'Received the President’s Standard in 2015.',
      'Second IAF squadron to induct the Tejas.'
    ],
    milestones: [
      { year: '1965', event: 'Squadron raised with Gnats' },
      { year: '1971', event: 'Sekhon’s extraordinary act of valour' },
      { year: '2015', event: 'President’s Standard' },
      { year: '2020', event: 'Tejas induction' }
    ],
    source:
      'https://www.presidentofindia.gov.in/files/sp281115.pdf'
  },

  {
    id: 'flying-daggers',
    number: '45',
    unitType: 'Squadron',
    name: 'Flying Daggers',
    category: 'Fighters',
    image: '/images/squadrons/flying-daggers.jpg',
    aircraft: 'HAL Tejas',
    established: '1959–60',
    highlight: 'Pioneers of indigenous fighter aviation',
    description:
      'The Flying Daggers have operated several generations of fighter aircraft, including the Vampire, Gnat and MiG-21. In July 2016, the squadron made aviation history by becoming the first IAF squadron to induct the indigenous Light Combat Aircraft Tejas.',
    achievements: [
      'Participated in the 1965 war.',
      'Operated multiple generations of fighter aircraft.',
      'First squadron to induct HAL Tejas in 2016.',
      'Represents a milestone in indigenous aviation development.'
    ],
    milestones: [
      { year: '1959–60', event: 'Early squadron formation' },
      { year: '1965', event: 'Wartime service' },
      { year: '2002', event: 'Squadron number-plated' },
      { year: '2016', event: 'Re-established with Tejas' }
    ],
    source:
      'https://www.media.bharat-rakshak.com/indianairforce/database/units/list.php?qunit=45+Sqn'
  },

  {
    id: 'tigers',
    number: '1',
    unitType: 'Squadron',
    name: 'The Tigers',
    category: 'Fighters',
    image: '/images/squadrons/tigers.jpg',
    aircraft: 'Mirage 2000',
    established: '1933',
    highlight: 'The first IAF squadron',
    description:
      'No. 1 Squadron represents the beginning of Indian Air Force flying squadron history. Established on 1 April 1933 with Westland Wapiti aircraft, its evolution reflects the transformation of Indian military aviation from its earliest years to the modern jet era.',
    achievements: [
      'First flying squadron of the Indian Air Force.',
      'Service during the Second World War.',
      'Decades of Indian military aviation heritage.'
    ],
    milestones: [
      { year: '1933', event: 'First IAF squadron established' },
      { year: '1939–45', event: 'Second World War era' },
      { year: '1980s', event: 'Mirage 2000 era' }
    ],
    source:
      'https://www.bharat-rakshak.com/indianairforce/'
  },

  {
    id: 'nubra-warriors',
    number: '129',
    unitType: 'Helicopter Unit',
    name: 'Nubra Warriors',
    category: 'Helicopters',
    image: '/images/squadrons/nubra-warriors.jpg',
    aircraft: 'Mil Mi-17',
    established: '1987',
    highlight: 'Helicopter aviation heritage',
    description:
      'The Nubra Warriors have contributed to military airlift, logistical support and helicopter operations. Their documented operational history includes service associated with Operation Pawan, Operation Meghdoot and the Kargil conflict.',
    achievements: [
      'Participation in Operation Pawan.',
      'Support for Operation Meghdoot.',
      'Participation in Operation Safed Sagar.'
    ],
    milestones: [
      { year: '1987', event: 'Helicopter unit raised' },
      { year: '1987', event: 'Operation Pawan' },
      { year: '1999', event: 'Kargil conflict' }
    ],
    source:
      'https://en.wikipedia.org/wiki/No._129_Helicopter_Unit,_IAF'
  },

  {
    id: 'sky-lords',
    number: '81',
    unitType: 'Squadron',
    name: 'Sky Lords',
    category: 'Transport',
    image: '/images/squadrons/sky-lords.jpg',
    aircraft: 'C-17 Globemaster III',
    established: '2013',
    highlight: 'Strategic airlift',
    description:
      'The Sky Lords represent the heavy transport capability of the Indian Air Force. Operating the C-17 Globemaster III, the squadron contributes to long-distance military transport, humanitarian assistance and disaster relief.',
    achievements: [
      'Heavy strategic airlift capability.',
      'Long-distance transportation of personnel and equipment.',
      'Humanitarian assistance and disaster relief support.'
    ],
    milestones: [
      { year: '2013', event: 'Squadron established' },
      { year: '2013', event: 'C-17 service begins' }
    ],
    source:
      'https://en.wikipedia.org/wiki/No._81_Squadron_IAF'
  },

  {
    id: 'sabre-slayers',
    number: '22',
    unitType: 'Squadron',
    name: 'Sabre Slayers',
    category: 'Fighters',
    image: '/images/squadrons/sabre-slayers.jpg',
    aircraft: 'Gnat / MiG-27 (historical)',
    established: '1966',
    highlight: 'Battle Honours of 1971',
    description:
      'Originally known as the Swifts, No. 22 Squadron earned the name Sabre Slayers through its distinguished performance during the 1971 conflict. Its history represents an important chapter in the evolution of Indian fighter aviation.',
    achievements: [
      'Distinguished aerial combat record in 1971.',
      'Awarded Battle Honour.',
      'Received the President’s Standard in 2015.'
    ],
    milestones: [
      { year: '1966', event: 'Squadron established' },
      { year: '1971', event: 'Earned the Sabre Slayers identity' },
      { year: '2015', event: 'President’s Standard' }
    ],
    source:
      'https://www.presidentofindia.gov.in/files/sp281115.pdf'
  }
]

const categories = [
  'All',
  'Fighters',
  'Helicopters',
  'Transport'
]

export default function SquadronExplorerPage() {

  const [expandedSquadron, setExpandedSquadron] =
    useState<string | null>(null)

  const [search, setSearch] = useState('')

  const [category, setCategory] = useState('All')

  const filteredSquadrons = squadrons.filter((squadron) => {

    const searchableText = [
      squadron.name,
      squadron.number,
      squadron.unitType,
      squadron.aircraft,
      squadron.highlight,
      squadron.description,
      ...squadron.achievements
    ].join(' ').toLowerCase()

    const matchesSearch = searchableText.includes(
      search.toLowerCase().trim()
    )

    const matchesCategory =
      category === 'All' ||
      squadron.category === category

    return matchesSearch && matchesCategory
  })

  const toggleSquadron = (id: string) => {
    setExpandedSquadron((previous) =>
      previous === id ? null : id
    )
  }

  return (
    <div className="bg-theme min-h-screen pt-16">

      {/* Page Header */}

      <header className="bg-deep-midnight-navy text-white py-12">

        <div className="container-large">

          <span className="text-light-sky-blue text-xs font-bold uppercase tracking-[0.2em]">
            The Formations / Indian Air Force
          </span>

          <h1 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-4">
            Different wings. One mission.
          </h1>

          <p className="text-light-sky-blue max-w-3xl leading-relaxed">
            Every squadron carries a name, an identity and
            a legacy. From the heights of Siachen to the
            skies of Kargil, discover the formations
            that shaped India's aviation history.
          </p>

        </div>

      </header>

      {/* Main Content */}

      <main className="container-large py-10">

        <div className="max-w-5xl mx-auto">

          {/* Search and Filters */}

          <div className="flex flex-col md:flex-row gap-4 mb-8">

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by squadron, aircraft or operation..."
              className="flex-1 min-w-0 border border-theme bg-theme-surface text-theme-primary rounded-lg px-4 py-3"
            />

            <div className="w-full md:w-56">

              <select
                aria-label="Filter by unit category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="theme-dropdown"
              >

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === 'All' ? 'All Units' : item}
                  </option>
                ))}

              </select>

            </div>

          </div>

          {/* Registry Heading */}

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-theme-accent text-sm font-bold uppercase tracking-[0.2em]">
              IAF Squadron Registry
            </h2>

            <span className="text-theme-muted text-sm">
              {filteredSquadrons.length} units
            </span>

          </div>

          {/* Squadron List */}

          <div className="space-y-5">

            {filteredSquadrons.map((squadron) => {

              const isExpanded =
                expandedSquadron === squadron.id

              return (

                <article
                  key={squadron.id}
                  className={`card overflow-hidden ${
                    isExpanded
                      ? 'ring-2 ring-air-force-blue'
                      : ''
                  }`}
                >

                  {/* Expandable Squadron Banner */}

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`details-${squadron.id}`}
                    onClick={() => toggleSquadron(squadron.id)}
                    className="w-full flex flex-col sm:flex-row text-left"
                  >

                    {/* Squadron Photograph */}

                    <div className="relative w-full sm:w-64 h-48 sm:h-44 flex-shrink-0 overflow-hidden bg-theme-selected">

                      <div className="absolute inset-0 flex flex-col items-center justify-center text-theme-muted">

                        <span className="text-3xl">
                          ✈
                        </span>

                        <span className="text-xs mt-2">
                          Photograph coming soon
                        </span>

                      </div>

                      <img
                        src={squadron.image}
                        alt={`${squadron.name} aviation photograph`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />

                    </div>

                    {/* Squadron Identity */}

                    <div className="flex-1 p-5 lg:p-6">

                      <span className="text-theme-accent text-xs font-bold uppercase tracking-widest">

                        No. {squadron.number} {squadron.unitType}

                      </span>

                      <h3 className="text-theme-primary text-3xl font-heading font-bold mt-2">

                        {squadron.name}

                      </h3>

                      <p className="text-theme-muted text-sm mt-2">

                        {squadron.aircraft} · Est. {squadron.established}

                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-4">

                        <span className="bg-theme-selected text-theme-accent px-3 py-1 rounded text-xs font-semibold">

                          {squadron.category}

                        </span>

                        <span className="text-theme-saffron text-xs font-semibold">

                          {squadron.highlight}

                        </span>

                      </div>

                    </div>

                    {/* Expansion Arrow */}

                    <div className="flex items-center justify-center p-5">

                      <svg
                        className={`w-6 h-6 text-theme-accent transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >

                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />

                      </svg>

                    </div>

                  </button>

                  {/* Expanded Information */}

                  {isExpanded && (

                    <div
                      id={`details-${squadron.id}`}
                      className="border-t border-theme bg-theme p-6 lg:p-8 animate-fade-in"
                    >

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* History and Achievements */}

                        <div className="lg:col-span-2">

                          <h4 className="text-theme-primary text-2xl font-heading font-bold mb-4">

                            Historical Overview

                          </h4>

                          <p className="text-theme-secondary leading-relaxed mb-8">

                            {squadron.description}

                          </p>

                          <h4 className="text-theme-primary text-2xl font-heading font-bold mb-4">

                            Notable Achievements

                          </h4>

                          <ul className="space-y-4">

                            {squadron.achievements.map((achievement) => (

                              <li
                                key={achievement}
                                className="flex items-start gap-3"
                              >

                                <span className="text-theme-saffron font-bold">
                                  ✓
                                </span>

                                <span className="text-theme-secondary text-sm leading-relaxed">

                                  {achievement}

                                </span>

                              </li>

                            ))}

                          </ul>

                        </div>

                        {/* Squadron Profile */}

                        <aside className="bg-theme-surface border border-theme rounded-lg p-6">

                          <h4 className="text-theme-accent text-xs uppercase tracking-widest font-bold mb-6">

                            Unit Profile

                          </h4>

                          <div className="space-y-5">

                            <div>
                              <p className="text-theme-muted text-xs">
                                Designation
                              </p>

                              <p className="text-theme-primary font-semibold mt-1">
                                No. {squadron.number} {squadron.unitType}
                              </p>
                            </div>

                            <div>
                              <p className="text-theme-muted text-xs">
                                Established
                              </p>

                              <p className="text-theme-primary font-semibold mt-1">
                                {squadron.established}
                              </p>
                            </div>

                            <div>
                              <p className="text-theme-muted text-xs">
                                Associated Aircraft
                              </p>

                              <p className="text-theme-primary font-semibold mt-1">
                                {squadron.aircraft}
                              </p>
                            </div>

                            <div>
                              <p className="text-theme-muted text-xs">
                                Category
                              </p>

                              <p className="text-theme-primary font-semibold mt-1">
                                {squadron.category}
                              </p>
                            </div>

                          </div>

                        </aside>

                      </div>

                      {/* Historical Timeline */}

                      <div className="mt-10 border-t border-theme pt-8">

                        <h4 className="text-theme-primary text-2xl font-heading font-bold mb-6">

                          Journey Through Time

                        </h4>

                        <div className="border-l-2 border-theme ml-3 pl-6 space-y-6">

                          {squadron.milestones.map((milestone, index) => (

                            <div
                              key={`${milestone.year}-${index}`}
                              className="relative"
                            >

                              <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-air-force-blue" />

                              <span className="text-theme-accent font-bold text-sm">

                                {milestone.year}

                              </span>

                              <p className="text-theme-secondary mt-1">

                                {milestone.event}

                              </p>

                            </div>

                          ))}

                        </div>

                      </div>

                      {/* Source */}

                      <div className="mt-8 pt-5 border-t border-theme">

                        <a
                          href={squadron.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-theme-accent text-sm font-semibold hover:underline"
                        >

                          Explore historical reference ↗

                        </a>

                      </div>

                    </div>

                  )}

                </article>

              )

            })}

            {/* Empty Search Result */}

            {filteredSquadrons.length === 0 && (

              <div className="card p-12 text-center">

                <h3 className="text-theme-primary text-2xl font-heading font-bold">

                  No matching squadrons

                </h3>

                <p className="text-theme-muted mt-3">

                  Try another squadron number, name or aircraft.

                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setCategory('All')
                  }}
                  className="btn-outline mt-6"
                >

                  Clear Filters

                </button>

              </div>

            )}

          </div>

        </div>

      </main>

    </div>
  )
}
