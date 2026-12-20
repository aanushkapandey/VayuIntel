import { useState } from 'react'

export default function AviationHistoryPage() {
  const [expandedYear, setExpandedYear] = useState<string | null>(null)
  
  const historyCategories = [
    { 
      id: 'formation', 
      title: 'Formation & Early Years', 
      description: 'From Tata Airlines to the birth of an independent air force',
      items: [
        { id: 'pre-1932', title: 'Pre-1932: Early Aviation', description: 'India\'s aviation journey began with the pioneering flights of the Tata family and the establishment of Tata Airlines in 1932.', year: '' },
        { id: '1932', title: '1932: Founding of the IAF', description: 'The Indian Air Force was officially established on 8 October 1932 with three royal air force-trained pilots and six Hawker biplanes.', year: '1932' },
      ]
    },
    { 
      id: 'wwii', 
      title: 'World War II & Independence', 
      description: 'Distinguished service in global conflict and the struggle for independence',
      items: [
        { id: '1942', title: '1942: World War II Service', description: 'IAF squadrons served with distinction in Burma, Iraq, Iran, and Italy during World War II.', year: '1942' },
        { id: '1947', title: '1947: Partition and Kashmir', description: 'IAF helicopters lift troops into Srinagar during the Kashmir conflict, marking its first combat deployment.', year: '1947' },
      ]
    },
    { 
      id: 'post-independence', 
      title: 'Post-Independence Conflicts', 
      description: 'Defending sovereignty through multiple wars and operations',
      items: [
        { id: '1962', title: '1962: Sino-Indian War', description: 'IAF provided critical logistical support and surveillance during the Sino-Indian conflict.', year: '1962' },
        { id: '1965', title: '1965: Indo-Pak War', description: 'IAF conducted Operation Trident, striking key installations and gaining air superiority.', year: '1965' },
        { id: '1971', title: '1971: Bangladesh Liberation War', description: 'IAF achieved complete air superiority and conducted effective ground support operations, leading to the creation of Bangladesh.', year: '1971' },
      ]
    },
    { 
      id: 'modern-operations', 
      title: 'Modern Operations &Peacekeeping', 
      description: 'From humanitarian missions to precision strikes',
      items: [
        { id: '1984', title: '1984: Operation Blue Star', description: 'IAF provided air support during military operations at the Golden Temple in Amritsar.', year: '1984' },
        { id: '1987', title: '1987: Operation Poomalai', description: 'IAF conducted an air drop over Jaffna, Sri Lanka, to support Tamil rebels, demonstrating regional power projection.', year: '1987' },
        { id: '1999', title: '1999: Kargil War', description: 'IAF conducted Operation Safed Sagar, providing crucial air support during high-altitude operations.', year: '1999' },
        { id: '2016', title: '2016: Surgical Strikes Support', description: 'IAF provided critical surveillance and support during India\'s surgical strikes against terrorist launch pads.', year: '2016' },
      ]
    },
    { 
      id: 'modernization', 
      title: 'Modernization & Future', 
      description: 'Rafale induction, Tejas production, and the next generation of air power',
      items: [
        { id: '2020', title: '2020: Rafale Induction', description: 'India received its first Rafale multirole fighter aircraft, marking a major modernization milestone.', year: '2020' },
        { id: '2022', title: '2022: Tejas Mk1A Delivery', description: 'HAL delivered the first Tejas Mk1A variant with advanced avionics and weapons integration.', year: '2022' },
      ]
    },
  ]

  const toggleYear = (year: string) => {
    setExpandedYear(expandedYear === year ? null : year)
  }

  return (
    <div className="min-h-screen bg-deep-midnight-navy">
      {/* Header */}
      <div className="bg-gradient-to-b from-air-force-blue to-midnight-navy py-20">
        <div className="container-medium mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Aviation History
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            From formation day to modern operations — the complete IAF timeline
          </p>
        </div>
      </div>

      {/* Timeline Navigation */}
      <div className="container-medium mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {historyCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setExpandedYear(expandedYear === category.id ? null : category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                expandedYear === category.id
                  ? 'bg-saffron text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Content */}
      <div className="container-medium mx-auto px-4 py-12">
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-1 h-full bg-air-force-blue/30" />

          <div className="space-y-16">
            {historyCategories.map((category, catIndex) => (
              <div key={category.id} className="relative">
                {/* Category Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-heading font-bold text-white mb-2">
                    {category.title}
                  </h2>
                  <p className="text-air-force-blue text-lg">{category.description}</p>
                </div>

                {/* Timeline Items */}
                <div className="space-y-8">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={item.id}
                      className={`relative flex items-center ${
                        itemIndex % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                      }`}
                    >
                      <div className="w-5/12 hidden md:block" />

                      {/* Event Marker */}
                      <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-10">
                        <button
                          onClick={() => toggleYear(item.year)}
                          className="w-8 h-8 md:w-6 md:h-6 bg-saffron rounded-full border-4 border-white shadow-lg flex items-center justify-center transition-transform hover:scale-110"
                        >
                          <span className="text-white font-bold text-sm">{item.year}</span>
                        </button>
                        <div className={`absolute top-9 md:top-7 left-1/2 transform -translate-x-1/2 w-px h-8 md:h-6 bg-air-force-blue ${expandedYear === category.id ? 'opacity-100' : 'opacity-0'}`} />
                      </div>

                      <div className="w-full md:w-5/12">
                        <div
                          className={`card p-6 ${
                            itemIndex % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                          } max-w-full`}
                        >
                          <h3 className="text-2xl font-heading font-bold text-white mb-3">
                            {item.title}
                          </h3>
                          <p className="text-silver text-sm leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Divider between categories */}
                {catIndex < historyCategories.length - 1 && (
                  <div className="my-12 border-t border-white/10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
