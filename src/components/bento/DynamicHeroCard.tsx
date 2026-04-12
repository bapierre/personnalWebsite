'use client'

import { HoverTarget } from '@/hooks/useHoverState'

interface DynamicHeroCardProps {
  currentHover: HoverTarget
}

export default function DynamicHeroCard({ currentHover }: DynamicHeroCardProps) {
  // Default hero content (when no hover)
  const defaultContent = {
    title: "Hey I'm Baptiste Pierre aka Vanpelt",
    subtitle: "Software engineer, starting entrepreneur and digital nomad in the making",
    location: "🇧🇪 Belgium",
    status: "Currently employed",
    description: "I'm 28 and on a mission to turn my ideas into a life of freedom. After five years working in corporate IT, I decided to take the leap and become a full-time entrepreneur. I'm building projects that will allow me to live and work anywhere in the world — and I'd love to have you join me for the ride.",
    backgroundImage: undefined,
    backgroundColor: "from-white/80 via-gray-50/75 to-gray-100/70"
  }

  // Curify-specific content
  const curifyContent = {
    title: "Curify - The 1st IT recruitment platform that doesn't scam",
    subtitle: "100% paycheck. 0% bullsh*t",
    location: "🇧🇪 Belgium",
    status: "Live",
    description: "Curify is a platform made by freelancers to revolutionize the way IT recruitment happens in Belgium and make freelancers and compamies lose billions every year for close to no added value",
    backgroundImage: "url('/assets/curify.png')",
    backgroundColor: "from-blue-500/70 to-blue-600/80"
  }
  // Refinedware-specific content
  const refinedwareContent = {
    title: "Refinedware - A small sized IT consulting with high software standards",
    subtitle: "The art of digital simplicity",
    location: "🌍 Worlwide",
    status: "Live",
    description: "Refinedware is the mother company with which a couple of friends and I aim to deliver qualitative IT solutions whether it comes from market research ideas or ordered projects fot a client",
    backgroundImage: "url('/assets/refinedware.png')",
    backgroundColor: "from-blue-500/70 to-blue-600/80"
  }

  // ContextBoard Studio-specific content
  const contextboardContent = {
    title: "ContextBoard Studio - Free online storyboard maker",
    subtitle: "For YouTubers, filmmakers, and video creators",
    location: "🌍 Worldwide",
    status: "Live",
    description: "ContextBoard Studio is a web-based storyboard and script editor that lets creators compose panels using a 3D scene builder, drag-and-drop assets, and AI-powered shot suggestions. Export print-ready PDFs. Free plan available, Pro from $9/month.",
    backgroundImage: undefined,
    backgroundColor: "from-slate-700/80 to-gray-900/90"
  }

  // MarketiStats-specific content
  const marketistatsContent = {
    title: "MarketiStats - Handle All Your Marketing In One Place",
    subtitle: "All-in-one analytics dashboard for SaaS founders",
    location: "🌍 Worldwide",
    status: "Live",
    description: "MarketiStats aggregates data from social media, SEO audits, outreach campaigns, affiliate links, and paid ads into a single unified dashboard with AI-powered insights — so you stop switching between 10 tools and start making better decisions.",
    backgroundImage: undefined,
    backgroundColor: "from-violet-500/70 to-purple-600/80"
  }

  // TravelMaxing-specific content
  const nomadMaxingContent = {
    title: "TravelMaxing - Plan smarter multi-destination trips",
    subtitle: "Weather insights, visa requirements, cost-of-living data & a nomad community",
    location: "🌍 Worldwide",
    status: "Live",
    description: "TravelMaxing is a web-based travel planning platform built for digital nomads and long-term travelers. Explore 195+ countries on an interactive 3D globe, compare cost of living across 330+ cities, check visa requirements by passport, and connect with other travelers on the road.",
    backgroundImage: "url('/assets/travelmaxxing.png')",
    backgroundColor: "from-orange-500/70 to-orange-600/80"
  }

  // Coming soon-specific content
  const MRRContent = {
    title: "Currently employed and looking to grow other income streams",
    subtitle: "The beginning of a freedom driven tale",
    location: "🌍 Worlwide",
    status: "Currently building",
    description: "As a starter entrepreneur my sole source of income is my current salary and my investments which I won't count. I'm currently looking to grow other income streams to quit my 9-5 once and for all !",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-emerald-500/80 to-green-400/85 backdrop-blur-lg"
  }

  // Coming soon-specific content
  const travelContent = {
    title: "Let's meetup !",
    subtitle: "I'd love to meet other builders and film content for our socials !",
    location: "🌍 Worlwide",
    status: "Always available",
    description: "I've set the goal for myself to meet as many entrepreneurs as possible during my escape to Asia so if you're around let's meet ! And if you're cool with it let's make it into videos for our social medias !",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-purple-500/75 to-indigo-500/80 backdrop-blur-lg",
    embedUrl: "https://travelmaxing.app/embed/6955146d4d65a440b891c00a?key=fde1eb19-6ec3-40ac-a3ec-c1d3fd7e1c94"
  }

  // Coming soon-specific content
  const mailContent = {
    title: "Have a project in mind ? Mail me !",
    subtitle: "With the Refinedware team we'd love to make you an offer !",
    location: "🌍 Worlwide",
    status: "Currently accepting projects",
    description: "With our team at Refinedware we turn projects into code for a living ! With our team of senior IT freelancers we transform your ideas into reality. Send me an email if you want to know more about our service !",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-blue-500/75 to-indigo-500/80 backdrop-blur-lg"
  }

  // Social media content
  const xContent = {
    title: "Follow me on X (Twitter) for startup updates",
    subtitle: "Daily insights on building in public",
    location: "🌍 Online",
    status: "Active daily",
    description: "I share my entrepreneurial journey, startup tips, and behind-the-scenes content as I build my way to freedom. Join the conversation and connect with other builders!",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-sky-500/75 to-blue-600/80 backdrop-blur-lg"
  }

  const instagramContent = {
    title: "Behind-the-scenes content on Instagram",
    subtitle: "Visual stories from my entrepreneurial journey",
    location: "🌍 Online",
    status: "Regular updates",
    description: "Follow along for visual content, travel stories, and glimpses into the life of a digital nomad entrepreneur. See the journey unfold in pictures and videos!",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-pink-500/75 to-purple-600/80 backdrop-blur-lg"
  }

  const youtubeContent = {
    title: "YouTube: Building in Public Series",
    subtitle: "Weekly videos documenting my startup journey",
    location: "🌍 Online",
    status: "Weekly uploads",
    description: "In-depth videos about building startups, lessons learned, failures and successes. Watch me build my way to freedom, one project at a time. Subscribe for weekly content!",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-red-500/75 to-pink-600/80 backdrop-blur-lg"
  }

  const linkedinContent = {
    title: "Professional updates on LinkedIn",
    subtitle: "Career insights and industry thoughts",
    location: "🇧🇪 Belgium",
    status: "Active professionally",
    description: "Connect with me for professional networking, industry insights, and career updates. I share thoughts on software engineering, entrepreneurship, and the future of remote work.",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-blue-600/75 to-indigo-700/80 backdrop-blur-lg"
  }

  const githubContent = {
    title: "Open source projects on GitHub",
    subtitle: "Code, contributions, and collaboration",
    location: "🌍 Online",
    status: "Contributing regularly",
    description: "Check out my code repositories, open source contributions, and development projects. From web applications to useful tools - see what I'm building and how.",
    backgroundImage: undefined,
    backgroundColor: "bg-gradient-to-br from-gray-700/75 to-gray-900/80 backdrop-blur-lg"
  }

  // Embed URL for travel hover
  const embedUrl = currentHover === 'travel' ? travelContent.embedUrl : undefined

  // Select content based on hover state
  const content = (() => {switch(currentHover){
    case 'curify':
      return curifyContent;
    case 'refinedware':
      return refinedwareContent;
    case 'contextboard':
      return contextboardContent;
    case 'marketistats':
      return marketistatsContent;
    case 'nomadmaxing':
      return nomadMaxingContent;
    case 'mrr':
      return MRRContent;
    case 'mail':
      return mailContent;
    case 'travel':
      return travelContent;
    case 'x':
      return xContent;
    case 'instagram':
      return instagramContent;
    case 'youtube':
      return youtubeContent;
    case 'linkedin':
      return linkedinContent;
    case 'github':
      return githubContent;
    default:
      return defaultContent;
  }
  })();
   

  // Determine if picture should be visible
  const showPicture = currentHover === null

  return (
    <div
      className={`h-full bg-gradient-to-br ${content.backgroundColor} backdrop-blur-lg border border-white/50 rounded-3xl p-2 sm:p-4 flex items-center gap-3 sm:gap-6 text-gray-900 shadow-2xl hover:shadow-white/20 hover:border-white/60 transition-all duration-1000 ease-in-out overflow-hidden relative group`}
      style={{
        backgroundImage: content.backgroundImage,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        transition: 'background-color 1000ms ease-in-out, background-image 800ms ease-in-out'
      }}
    >
      {/* Background blur overlay when showing background image */}
      {content.backgroundImage && (
        <div className="absolute inset-0 backdrop-blur-md bg-black/20 rounded-3xl transition-all duration-1000 ease-in-out"></div>
      )}

      {/* Inner glass reflection */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-30 rounded-3xl pointer-events-none group-hover:opacity-40 transition-opacity duration-700 ease-in-out"></div>

      {/* Mobile Layout */}
      {embedUrl ? (
        <div className="relative z-10 w-full h-full md:hidden">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ borderRadius: '12px', border: 'none' }}
          />
        </div>
      ) : (
        <div className="relative z-10 w-full md:hidden">
          {/* Top section: Image + Title/Subtitle */}
          <div className={`flex items-start gap-3 mb-3 transition-all duration-500 ${showPicture ? '' : 'justify-center'}`}>
            {showPicture && (
              <div className="flex-shrink-0 transition-all duration-500">
                <div className="relative">
                  <img
                    src="/assets/me.png?v=4"
                    alt="Baptiste Pierre"
                    className="w-16 h-16 object-cover rounded-xl shadow-xl ring-2 ring-white/30"
                    style={{ objectPosition: 'center 20%' }}
                  />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
                </div>
              </div>
            )}

            {/* Title and subtitle container */}
            <div className={`flex-1 transition-all duration-500 ${showPicture ? 'text-left' : 'text-center'} ${currentHover ? 'text-white' : 'text-gray-900'}`}>
              <h1 className={`text-lg font-bold mb-1 leading-tight transition-all duration-500 ${currentHover ? 'text-white' : 'bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent'}`}>
                {content.title}
              </h1>

              <p className={`text-sm mb-2 font-medium transition-all duration-500 ${currentHover ? 'text-white/90' : 'text-gray-700'}`}>
                {content.subtitle}
              </p>

              <div className={`flex items-center gap-2 transition-all duration-500 ${showPicture ? 'justify-start' : 'justify-center'}`}>
                <span className={`text-xs transition-all duration-500 ${currentHover ? 'text-white/80' : 'text-gray-500'}`}>{content.location}</span>
                <span className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${currentHover ? 'bg-white/60' : 'bg-gray-400'}`}></span>
                <span className={`text-xs font-medium transition-all duration-500 ${currentHover ? 'text-white/80' : 'text-gray-500'}`}>{content.status}</span>
              </div>
            </div>
          </div>

          {/* Bottom section: Full-width description */}
          <div className={`transition-all duration-500 ${showPicture ? 'text-left' : 'text-center'} ${currentHover ? 'text-white' : 'text-gray-900'}`}>
            <p className={`text-xs leading-relaxed transition-all duration-500 ${currentHover ? 'text-white/80' : 'text-gray-600'}`}>
              {content.description}
            </p>
          </div>
        </div>
      )}

      {/* Desktop/Tablet Layout: Side-by-side */}
      {embedUrl ? (
        <div className="relative z-10 hidden md:flex items-center w-full h-full">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ borderRadius: '12px', border: 'none' }}
          />
        </div>
      ) : (
        <div className="relative z-10 hidden md:flex items-center gap-3 sm:gap-6 w-full">
        {/* Profile Picture - conditionally rendered */}
        {showPicture && (
          <div className={`flex-shrink-0 transition-all duration-500 ${showPicture ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="relative">
              <img
                src="/assets/me.png?v=4"
                alt="Baptiste Pierre"
                className="w-36 h-36 lg:w-60 lg:h-60 xl:w-72 xl:h-72 object-cover rounded-2xl sm:rounded-3xl shadow-xl ring-2 sm:ring-4 ring-white/30"
              />
              <div className="absolute -bottom-2.5 -right-2.5 lg:-bottom-3 lg:-right-3 w-6 h-6 lg:w-8 lg:h-8 bg-green-500 rounded-full border-2 md:border-3 border-white shadow-lg"></div>
            </div>
          </div>
        )}

        {/* Dynamic Profile Info */}
        {(
          <div className={`flex-1 transition-all duration-500 ${showPicture ? 'text-left' : 'text-center'} ${currentHover ? 'text-white' : 'text-gray-900'}`}>
            <h1 className={`text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-3xl font-bold mb-2 sm:mb-3 md:mb-2 lg:mb-4 leading-tight transition-all duration-500 ${currentHover ? 'text-white' : 'bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent'}`}>
              {content.title}
            </h1>

            <p className={`text-sm sm:text-sm md:text-sm lg:text-base xl:text-lg mb-1 sm:mb-2 md:mb-2 lg:mb-3 font-medium transition-all duration-500 ${currentHover ? 'text-white/90' : 'text-gray-700'}`}>
              {content.subtitle}
            </p>

            <div className={`flex items-center gap-2 sm:gap-3 md:gap-2 lg:gap-4 mb-2 sm:mb-3 md:mb-2 lg:mb-4 transition-all duration-500 ${showPicture ? 'justify-start' : 'justify-center'}`}>
              <span className={`text-xs sm:text-xs md:text-xs lg:text-sm transition-all duration-500 ${currentHover ? 'text-white/80' : 'text-gray-500'}`}>{content.location}</span>
              <span className={`w-1.5 h-1.5 sm:w-1.5 sm:h-1.5 md:w-1.5 md:h-1.5 lg:w-2 lg:h-2 rounded-full transition-all duration-500 ${currentHover ? 'bg-white/60' : 'bg-gray-400'}`}></span>
              <span className={`text-xs sm:text-xs md:text-xs lg:text-sm font-medium transition-all duration-500 ${currentHover ? 'text-white/80' : 'text-gray-500'}`}>{content.status}</span>
            </div>

            <p className={`text-xs sm:text-xs md:text-xs lg:text-sm xl:text-base leading-relaxed transition-all duration-500 ${currentHover ? 'text-white/80' : 'text-gray-600'}`}>
              {content.description}
            </p>
          </div>
        )}
        </div>
      )}
    </div>
  )
}