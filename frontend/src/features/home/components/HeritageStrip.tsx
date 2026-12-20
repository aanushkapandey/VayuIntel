export default function HeritageStrip() {
  const HERITAGE_ITEMS = [
    { id: 'legacy', title: 'A Legacy Begins', subtitle: '1932', icon: 'history' },
    { id: 'fleet', title: 'Engineering Excellence', subtitle: 'Aircraft', icon: 'fighter' },
    { id: 'legends', title: 'Stories of Valour', subtitle: 'Legends', icon: 'person' },
    { id: 'ai', title: 'Intelligent Discovery', subtitle: 'AI', icon: 'spark' },
  ]

  return (
    <div className="bg-midnight-navy text-white py-12 lg:py-16 border-t border-sky-blue/10 border-b border-sky-blue/10">
      <div className="container-large mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 items-center">
          {HERITAGE_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-12 h-12 mb-4 rounded-full bg-gradient-to-br from-air-force-blue to-sky-blue flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-saffron/20">
                <span className="text-white font-heading font-bold text-xl">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-saffron transition-colors">
                {item.title}
              </h3>
              <span className="text-sky-blue text-xs uppercase tracking-[0.2em]">
                {item.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
