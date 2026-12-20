import { useState } from 'react'
import { CheckCircle, XCircle, AlertTriangle, Search, FileText, Globe } from 'lucide-react'

export default function FactCheckerPage() {
  const [claim, setClaim] = useState('')
  const [category, setCategory] = useState('aircraft')
  const [status, setStatus] = useState<'idle' | 'checking' | 'completed'>('idle')
  const [result, setResult] = useState<{
    isFact: boolean
    rating: 'true' | 'partially-true' | 'false' | 'unknown'
    confidence: number
    explanation: string
    sources: { title: string; url: string; type: 'official' | 'news' | 'research' }[]
    keyPoints: string[]
  } | null>(null)

  const checkFact = () => {
    if (!claim.trim()) return

    setStatus('checking')
    setResult(null)

    // Simulate fact-checking (placeholder - no actual fact-checking in Phase 1)
    setTimeout(() => {
      setStatus('completed')
      setResult({
        isFact: true,
        rating: 'partially-true',
        confidence: 75,
        explanation: "The claim contains some factual elements but lacks specific details. IAF does operate various fighter aircraft, but the exact numbers and capabilities would require verification from official sources. The IAF has been modernizing its fleet with the addition of Rafale aircraft and ongoing Tejas Mk1A production.",
        sources: [
          { title: 'Indian Air Force Official Website', url: 'https://indianairforce.nic.in', type: 'official' },
          { title: 'Ministry of Defence', url: 'https://mod.gov.in', type: 'official' },
          { title: 'Defence Research and Development Organisation', url: 'https://drdo.gov.in', type: 'research' },
        ],
        keyPoints: [
          "IAF operates multiple fighter aircraft types including Rafale, Su-30MKI, Tejas",
          "Fleet modernization is ongoing with new acquisitions and upgrades",
          "Exact aircraft numbers are subject to official disclosure",
          "Tejas Mk1A represents indigenous development milestone"
        ]
      })
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-ivory-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-india-green to-emerald-700 py-16">
        <div className="container-large mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Defence Fact Checker
          </h1>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Evidence-based verification of aviation claims
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-large mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Input Section */}
          <div className="card p-8 mb-8 bg-white">
            <div className="flex items-center gap-3 mb-6">
              <Search className="w-6 h-6 text-air-force-blue" />
              <h2 className="text-2xl font-heading font-bold text-midnight-navy">
                Verify Aviation Claims
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Select Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-silver bg-white text-midnight-navy focus:outline-none focus:ring-2 focus:ring-india-green"
                >
                  <option value="aircraft">Aircraft & Equipment</option>
                  <option value="squadron">Squadrons & Units</option>
                  <option value="history">Historical Events</option>
                  <option value="operations">Military Operations</option>
                  <option value="personnel">Personnel & Leadership</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Enter Claim to Verify
                </label>
                <textarea
                  value={claim}
                  onChange={(e) => setClaim(e.target.value)}
                  placeholder="Example: The IAF operates 300+ fighter aircraft and is currently receiving Rafale fighters..."
                  className="w-full px-6 py-4 rounded-xl border border-silver bg-white text-midnight-navy focus:outline-none focus:ring-2 focus:ring-india-green min-h-[120px]"
                />
              </div>
              <div className="flex gap-4">
                <button
                  onClick={checkFact}
                  disabled={!claim.trim() || status === 'checking'}
                  className="flex-grow px-6 py-4 bg-india-green text-white rounded-xl hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-lg flex items-center justify-center gap-2"
                >
                  {status === 'checking' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Verify Claim
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          {status === 'completed' && result && (
            <div className="animate-fade-in">
              <div className={`card p-8 mb-8 ${
                result.rating === 'true' ? 'border-india-green' :
                result.rating === 'false' ? 'border-red-500' :
                'border-air-force-blue'
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${
                    result.rating === 'true' ? 'bg-india-green text-white' :
                    result.rating === 'false' ? 'bg-red-500 text-white' :
                    'bg-air-force-blue text-white'
                  }`}>
                    {result.rating === 'true' && <CheckCircle className="w-8 h-8" />}
                    {result.rating === 'false' && <XCircle className="w-8 h-8" />}
                    {result.rating === 'partially-true' && <AlertTriangle className="w-8 h-8" />}
                    {result.rating === 'unknown' && <FileText className="w-8 h-8" />}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-heading font-bold text-midnight-navy">
                        {result.rating === 'true' ? 'Fact Verified' :
                         result.rating === 'false' ? 'Claim False' :
                         result.rating === 'partially-true' ? 'Partially Accurate' :
                         'Cannot Verify'}
                      </h3>
                      <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                        result.rating === 'true' ? 'bg-india-green text-white' :
                        result.rating === 'false' ? 'bg-red-500 text-white' :
                        'bg-air-force-blue text-white'
                      }`}>
                        {result.confidence}% Confidence
                      </span>
                    </div>
                    <p className="text-slate-600">
                      {result.isFact ? 'This claim has been verified against official sources.' :
                       "This claim couldn't be verified with available sources."}
                    </p>
                  </div>
                </div>

                <div className="mt-6 bg-silver/50 rounded-lg p-6">
                  <h4 className="font-medium text-midnight-navy mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Analysis:
                  </h4>
                  <p className="text-slate-700 leading-relaxed">{result.explanation}</p>
                </div>

                {result.keyPoints.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-medium text-midnight-navy mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Key Points:
                    </h4>
                    <ul className="space-y-2">
                      {result.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 mr-3 text-air-force-blue flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.sources.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-medium text-midnight-navy mb-3 flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Sources:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {result.sources.map((source, index) => (
                        <a 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          key={index}
                          className="block p-4 rounded-lg border border-silver hover:border-air-force-blue transition-colors bg-white"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            {source.type === 'official' && (
                              <CheckCircle className="w-4 h-4 text-india-green" />
                            )}
                            {source.type === 'news' && (
                              <FileText className="w-4 h-4 text-air-force-blue" />
                            )}
                            <span className="font-medium text-midnight-navy">{source.title}</span>
                          </div>
                          <span className="text-xs text-slate-500 truncate">{source.url}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Empty State */}
          {status === 'idle' && (
            <div className="text-center py-12 bg-white rounded-xl">
              <div className="w-24 h-24 bg-silver rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-midnight-navy" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-midnight-navy mb-2">
                Enter a claim to verify
              </h3>
              <p className="text-slate-600 max-w-md mx-auto">
                Use this tool to verify aviation-related claims and get sourced answers from verified references. Select a category and enter the claim you want to verify.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
