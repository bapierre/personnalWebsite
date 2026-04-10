'use client'

interface MarketiStatsCardProps {
  link: string
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export default function MarketiStatsCard({ link, onMouseEnter, onMouseLeave }: MarketiStatsCardProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="h-full bg-white backdrop-blur-lg border border-white/60 rounded-3xl flex flex-row items-center text-gray-900 transition-all duration-500 hover:scale-[1.02] hover:shadow-black/20 hover:border-white/70 group cursor-pointer shadow-2xl shadow-black/20 overflow-hidden relative px-6 gap-5"
    >
      {/* Glass reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-20 rounded-3xl pointer-events-none group-hover:opacity-30 transition-opacity duration-500"></div>

      {/* Logo */}
      <img
        src="/assets/marketistats.png"
        alt="MarketiStats"
        className="relative z-10 w-24 h-24 flex-shrink-0"
      />

      {/* Name + tagline */}
      <div className="relative z-10">
        <p className="text-2xl font-bold tracking-wide text-gray-900">MarketiStats</p>
        <p className="text-sm text-gray-500 mt-1">All-in-one marketing analytics</p>
      </div>
    </a>
  )
}
