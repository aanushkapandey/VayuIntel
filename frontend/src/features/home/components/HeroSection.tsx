import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-midnight-navy">
      {/* Hero Background - IAF Formation Photo */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero/iaf-formation.jpg"
          alt="Indian Air Force aircraft formation flying in the sky"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Minimal dark overlay to preserve aircraft visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/20 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-large mx-auto px-6 sm:px-8 lg:px-12 pt-24 lg:pt-32 pb-24">
        <div className="max-w-4xl space-y-8 animate-fade-in-up">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full border border-white/30">
            <svg className="w-3 h-3 text-saffron animate-pulse" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L15 9L22 9L17 14L19 21L12 17L5 21L7 14L2 9L9 9L12 2Z" />
            </svg>
            <span className="text-saffron text-xs font-bold uppercase tracking-[0.25em]">
              India's Aviation Heritage
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-8xl font-heading font-bold text-white tracking-tight leading-[1.05] drop-shadow-2xl">
            <span className="block mb-2">Legends in the cockpit.</span>
            <span className="text-sky-blue drop-shadow-lg">Icons in the sky.</span>
          </h1>

          <p className="text-xl md:text-2xl lg:text-2xl text-white max-w-2xl leading-relaxed drop-shadow-xl">
            From the legends who flew them to the machines that rule the skies.
            Explore the stories, technology and legacy of the Indian Air Force.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-8">
            <Link
              to="/aircraft"
              className="w-full sm:w-auto btn-primary"
            >
              Explore Aircraft
            </Link>
            <Link
              to="/legends"
              className="w-full sm:w-auto btn-secondary"
            >
              Meet the Legends
            </Link>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/90 drop-shadow-lg">
            <span>VAYUINTEL / AVIATION ARCHIVE</span>
            <div className="flex items-center gap-2">
              <div className="w-8 h-[1px] bg-white/40" />
              <svg className="w-4 h-4 text-white animate-bounce" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <div className="w-8 h-[1px] bg-white/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
