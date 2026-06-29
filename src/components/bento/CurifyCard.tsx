'use client'

interface CurifyCardProps {
  link?: string
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export default function CurifyCard({ onMouseEnter, onMouseLeave }: CurifyCardProps) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="h-full bg-gradient-to-br from-blue-500/70 to-blue-600/80 backdrop-blur-lg border border-white/60 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-black/20 overflow-hidden relative grayscale opacity-60 cursor-default"
      style={{
        backgroundImage: `url('/assets/curify.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Glass reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-20 rounded-3xl pointer-events-none"></div>
    </div>
  )
}