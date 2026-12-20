import { useState } from 'react'

export default function CompareAircraftPage() {
  const [selectedAircraft, setSelectedAircraft] = useState<{ left: string; right: string }>({ left: '', right: '' })

  const aircraft = [
    {
      id: 'tejas',
      name: 'HAL Tejas',
      category: 'Light Combat Aircraft',
      image: '/images/aircraft/tejas.jpg',
      specs: {
        topSpeed: '1,350 km/h',
        range: '3,000 km',
        ceiling: '15,240 m',
        crew: 1,
        length: '13.2 m',
        wingspan: '8.2 m',
        weight: '8,200 kg',
        engine: 'GE F404-GE-IN20',
        thrust: '80 kN',
        armament: '1× 20mm GIAT gun, 4× Astra, 4× ASRAAM',
        role: 'Multi-Role Fighter',
      },
    },
    {
      id: 'su-30mki',
      name: 'Su-30 MKI',
      category: 'Air Superiority Fighter',
      image: '/images/aircraft/su30mki.jpg',
      specs: {
        topSpeed: '2,120 km/h',
        range: '3,000 km',
        ceiling: '18,000 m',
        crew: 2,
        length: '21.94 m',
        wingspan: '14.7 m',
        weight: '17,450 kg',
        engine: 'AL-31FP',
        thrust: '122.5 kN',
        armament: '1× 30mm GSh-30-1, 12× R-77/R-73',
        role: 'Air Superiority Fighter',
      },
    },
    {
      id: 'rafale',
      name: 'Rafale',
      category: 'Multi-Role Fighter',
      image: '/images/aircraft/rafale.jpg',
      specs: {
        topSpeed: '1,910 km/h',
        range: '3,700 km',
        ceiling: '15,240 m',
        crew: 1,
        length: '15.27 m',
        wingspan: '10.9 m',
        weight: '10,000 kg',
        engine: 'Snecma M88',
        thrust: '75 kN',
        armament: '1× 30mm GIAT gun, 14× MICA/RME',
        role: 'Multi-Role Fighter',
      },
    },
    {
      id: 'mirage-2000',
      name: 'Mirage 2000',
      category: 'Multi-Role Fighter',
      image: '/images/aircraft/mirage2000.jpg',
      specs: {
        topSpeed: '2,336 km/h',
        range: '1,600 km',
        ceiling: '15,240 m',
        crew: 1,
        length: '14.36 m',
        wingspan: '9.12 m',
        weight: '7,300 kg',
        engine: 'SNECMA M53',
        thrust: '50 kN',
        armament: '2× 30mm DEFA guns, 9× Matra',
        role: 'Multi-Role Fighter',
      },
    },
    {
      id: 'mig-29',
      name: 'MiG-29',
      category: 'Air Superiority Fighter',
      image: '/images/aircraft/mig29.jpg',
      specs: {
        topSpeed: '2,400 km/h',
        range: '2,100 km',
        ceiling: '18,000 m',
        crew: 1,
        length: '17.32 m',
        wingspan: '11.36 m',
        weight: '9,550 kg',
        engine: 'RYD-30',
        thrust: '88 kN',
        armament: '1× 30mm GSh-30-1, 6× R-73/R-77',
        role: 'Air Superiority Fighter',
      },
    },
  ]

  const compareAircraft = aircraft.filter((a) => selectedAircraft.left === a.id || selectedAircraft.right === a.id)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-air-force-blue to-midnight-navy py-20">
        <div className="container-medium mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
            Compare Aircraft
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Compare specifications and capabilities of Indian Air Force aircraft
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-medium mx-auto px-4 py-12">
        {/* Selection Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="card p-6">
            <h3 className="text-xl font-heading font-bold text-midnight-navy mb-4">
              Select First Aircraft
            </h3>
            <select
              value={selectedAircraft.left}
              onChange={(e) => setSelectedAircraft({ ...selectedAircraft, left: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-silver bg-white text-midnight-navy focus:outline-none focus:ring-2 focus:ring-air-force-blue"
            >
              <option value="">Choose aircraft</option>
              {aircraft.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.category})
                </option>
              ))}
            </select>
          </div>

          <div className="card p-6">
            <h3 className="text-xl font-heading font-bold text-midnight-navy mb-4">
              Select Second Aircraft
            </h3>
            <select
              value={selectedAircraft.right}
              onChange={(e) => setSelectedAircraft({ ...selectedAircraft, right: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-silver bg-white text-midnight-navy focus:outline-none focus:ring-2 focus:ring-air-force-blue"
            >
              <option value="">Choose aircraft</option>
              {aircraft.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison Results */}
        {compareAircraft.length === 2 ? (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              {/* Aircraft 1 */}
              <div className="card p-6 bg-air-force-blue/5">
                <h3 className="text-2xl font-heading font-bold text-midnight-navy mb-2">
                  {compareAircraft[0].name}
                </h3>
                <p className="text-air-force-blue font-medium mb-4">{compareAircraft[0].category}</p>
                {compareAircraft[0].image && (
                  <div className="mb-6">
                    <img
                      src={compareAircraft[0].image}
                      alt={compareAircraft[0].name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}
                <div className="space-y-3">
                  <SpecRow label="Role" value={compareAircraft[0].specs.role} />
                  <SpecRow label="Top Speed" value={compareAircraft[0].specs.topSpeed} />
                  <SpecRow label="Range" value={compareAircraft[0].specs.range} />
                  <SpecRow label="Service Ceiling" value={compareAircraft[0].specs.ceiling} />
                  <SpecRow label="Crew" value={compareAircraft[0].specs.crew.toString()} />
                  <SpecRow label="Length" value={compareAircraft[0].specs.length} />
                  <SpecRow label="Wingspan" value={compareAircraft[0].specs.wingspan} />
                  <SpecRow label="Empty Weight" value={compareAircraft[0].specs.weight} />
                  <SpecRow label="Engine" value={compareAircraft[0].specs.engine} />
                  <SpecRow label="Thrust" value={compareAircraft[0].specs.thrust} />
                  <SpecRow label="Armament" value={compareAircraft[0].specs.armament} />
                </div>
              </div>

              {/* Aircraft 2 */}
              <div className="card p-6 bg-air-force-blue/5">
                <h3 className="text-2xl font-heading font-bold text-midnight-navy mb-2">
                  {compareAircraft[1].name}
                </h3>
                <p className="text-air-force-blue font-medium mb-4">{compareAircraft[1].category}</p>
                {compareAircraft[1].image && (
                  <div className="mb-6">
                    <img
                      src={compareAircraft[1].image}
                      alt={compareAircraft[1].name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}
                <div className="space-y-3">
                  <SpecRow label="Role" value={compareAircraft[1].specs.role} />
                  <SpecRow label="Top Speed" value={compareAircraft[1].specs.topSpeed} />
                  <SpecRow label="Range" value={compareAircraft[1].specs.range} />
                  <SpecRow label="Service Ceiling" value={compareAircraft[1].specs.ceiling} />
                  <SpecRow label="Crew" value={compareAircraft[1].specs.crew.toString()} />
                  <SpecRow label="Length" value={compareAircraft[1].specs.length} />
                  <SpecRow label="Wingspan" value={compareAircraft[1].specs.wingspan} />
                  <SpecRow label="Empty Weight" value={compareAircraft[1].specs.weight} />
                  <SpecRow label="Engine" value={compareAircraft[1].specs.engine} />
                  <SpecRow label="Thrust" value={compareAircraft[1].specs.thrust} />
                  <SpecRow label="Armament" value={compareAircraft[1].specs.armament} />
                </div>
              </div>
            </div>

            {/* Summary Card */}
            <div className="card p-8 bg-gradient-to-r from-air-force-blue to-midnight-navy text-white">
              <h3 className="text-2xl font-heading font-bold mb-4">Comparison Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {compareAircraft[0].specs.topSpeed > compareAircraft[1].specs.topSpeed ? compareAircraft[0].name : compareAircraft[1].name}
                  </div>
                  <div className="text-air-force-blue/80">Faster</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {compareAircraft[0].specs.range > compareAircraft[1].specs.range ? compareAircraft[0].name : compareAircraft[1].name}
                  </div>
                  <div className="text-air-force-blue/80">Longer Range</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">
                    {compareAircraft[0].specs.ceiling > compareAircraft[1].specs.ceiling ? compareAircraft[0].name : compareAircraft[1].name}
                  </div>
                  <div className="text-air-force-blue/80">Higher Ceiling</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-silver rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-midnight-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <h3 className="text-2xl font-heading font-bold text-midnight-navy mb-2">
              Select aircraft to compare
            </h3>
            <p className="text-slate-600 max-w-md mx-auto">
              Choose two aircraft from the dropdowns above to see a detailed comparison of their specifications, capabilities, and operational history.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center border-b border-silver/20 pb-2">
      <span className="text-slate-500 text-sm">{label}</span>
      <span className="text-midnight-navy font-medium">{value}</span>
    </div>
  )
}
