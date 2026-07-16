'use client'

interface VanpeltVenturesCardProps {
  link: string
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export default function VanpeltVenturesCard({ link, onMouseEnter, onMouseLeave }: VanpeltVenturesCardProps) {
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
        src="/assets/vanpeltVentures.png"
        alt="Vanpelt Ventures"
        className="relative z-10 w-24 h-24 flex-shrink-0 object-cover rounded-2xl"
      />

      {/* Name + tagline */}
      <div className="relative z-10">
        <p className="text-2xl font-bold tracking-wide text-gray-900">Vanpelt Ventures</p>
        <p className="text-sm text-gray-500 mt-1">Software & video agency</p>
      </div>
    </a>
  )
}
