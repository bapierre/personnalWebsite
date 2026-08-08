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
      rel="noopener"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="h-full border border-white/20 rounded-3xl flex items-end text-white transition-all duration-500 hover:scale-[1.02] hover:border-white/40 hover:shadow-black/30 group cursor-pointer shadow-2xl shadow-black/20 overflow-hidden relative"
      style={{
        backgroundImage: "url('/assets/vanpeltventures-hero.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dark overlay for text legibility, matching the site's cinematic hero */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 group-hover:from-black/70 transition-colors duration-500"></div>

      {/* Name + tagline */}
      <div className="relative z-10 p-5">
        <p className="font-serif text-2xl font-bold tracking-wide text-[#F2EDE3]">
          Vanpelt Ventures<span className="text-orange-600">.</span>
        </p>
        <p className="text-sm text-white/70 mt-0.5">Software & video agency</p>
      </div>
    </a>
  )
}
