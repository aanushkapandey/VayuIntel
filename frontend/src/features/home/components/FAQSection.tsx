import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Is VayuIntel affiliated with the Indian Air Force?',
    answer: 'No, VayuIntel is an independent educational and research platform dedicated to Indian aviation heritage. It is not affiliated with or endorsed by the Indian Air Force or the Government of India.',
  },
  {
    question: 'How accurate is the information on this platform?',
    answer: 'We source our information from official IAF publications, historical records, and verified aviation sources. Our AI features will provide cited references when implemented.',
  },
  {
    question: 'When will AI features be fully implemented?',
    answer: 'AI integration with RAG is planned for Phase 2. Currently, we provide comprehensive educational content. The AI section provides a preview of upcoming intelligent discovery capabilities.',
  },
  {
    question: 'Can I contribute to VayuIntel?',
    answer: 'We welcome contributions from aviation enthusiasts, historians, and experts. Please contact us through the website for collaboration opportunities.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="bg-off-white dark:bg-deep-navy py-20 lg:py-32">
      <div className="container-medium mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-navy dark:text-off-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto">
            Common questions about VayuIntel and Indian military aviation
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className="border border-slate-200 dark:border-dark-border rounded-xl overflow-hidden bg-white dark:bg-dark-card"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <span className="font-semibold text-midnight-navy dark:text-off-white">{item.question}</span>
                <svg
                  className={`w-5 h-5 text-air-force-blue dark:text-sky-blue transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 pt-2">
                  <p className="text-muted-text dark:text-slate-400 leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
