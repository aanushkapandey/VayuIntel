import { useState } from 'react'

const SUGGESTED_QUESTIONS = [
  'What makes the HAL Tejas unique?',
  'How did the Indian Air Force evolve after independence?',
  'What is the difference between Rafale and Su-30 MKI?',
  'Who was the first Marshal of the Indian Air Force?',
]

const AI_FEATURES = [
  { name: 'Retrieval-Augmented Generation', description: 'Context-aware responses' },
  { name: 'Source-backed answers', description: 'Cited references' },
  { name: 'Aviation knowledge base', description: 'Comprehensive database' },
  { name: 'Intelligent discovery', description: 'Personalized insights' },
]

export default function AIIntelligenceSection() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="bg-midnight-navy text-white py-20 lg:py-32 relative overflow-hidden">
      {/* Decorative grid pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#5D8AA8 1px, transparent 1px), linear-gradient(90deg, #5D8AA8 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-medium mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center mb-12">
          <span className="section-label">02 / AI-Powered Intelligence</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Curiosity has no altitude limit.
          </h2>
          <p className="text-xl text-sky-blue/80 max-w-2xl mx-auto">
            Explore Indian aviation through intelligent, source-backed conversations.
            Discover aircraft, historic events, legendary pilots and aviation programmes.
          </p>
        </div>

        {/* AI Search Interface */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-saffron to-sky-blue rounded-xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300" />
            <div className="relative flex items-center bg-deep-navy border border-sky-blue/30 rounded-xl p-1">
              <svg className="w-5 h-5 ml-4 text-sky-blue/50" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ask anything about Indian aviation..."
                className="flex-grow px-4 py-4 bg-transparent text-white placeholder-sky-blue/40 focus:outline-none"
              />
              <button className="px-6 py-2.5 bg-saffron text-midnight-navy font-semibold rounded-lg hover:bg-orange-600 transition-colors">
                Ask VayuIntel AI
              </button>
            </div>
          </div>

          {/* Suggested Questions */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold text-sky-blue mb-3 uppercase tracking-wider">
              Try asking:
            </h4>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((q, i) => (
                <button
                  key={i}
                  className="px-4 py-2 bg-white/5 border border-sky-blue/20 rounded-lg text-sm text-sky-blue hover:bg-saffron hover:text-midnight-navy hover:border-saffron transition-all duration-300"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Feature Labels */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {AI_FEATURES.map((feature, index) => (
            <div
              key={index}
              className="p-4 bg-white/5 border border-white/10 rounded-xl"
            >
              <div className="w-8 h-8 mb-3 bg-gradient-to-br from-saffron to-sky-blue rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-semibold text-white mb-1">{feature.name}</h4>
              <p className="text-xs text-sky-blue/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
