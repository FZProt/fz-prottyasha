import { Mail, BookOpen, Download, ArrowDown } from "lucide-react"
import Image from "next/image"
import { profile } from "@/data/profile"

function GoogleScholarIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 10a8 8 0 0 1 7.162 3.44L24 9.5 12 0z" />
    </svg>
  )
}

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-16 relative overflow-hidden">
      {/* Background image */}
      <Image
        src="/pro.jpg"
        alt=""
        fill
        className="object-cover object-center"
        priority
      />
      {/* Gradient behind text on the right */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#0f1117]/80 via-[#0f1117]/40 to-transparent" />
      {/* Bottom fade into page background */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#0f1117]" />

      <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col items-end text-right">
        <p className="text-white/80 text-lg font-medium tracking-widest mb-4 drop-shadow">
          Hello, I&apos;m
        </p>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
          Fatema Zohra
          <br />
          <span className="text-[#a5b4fc]">Prottyasha</span>
        </h1>
        <p className="text-xl text-white/90 mb-3 font-medium drop-shadow">{profile.tagline}</p>
  

        {/* CTAs */}
        <div className="flex flex-wrap justify-end gap-4 mb-12">
          <a
            href="#publications"
            className="inline-flex items-center gap-2 bg-[#6366f1] hover:bg-[#818cf8] text-white px-6 py-3 rounded-lg font-medium text-sm transition-colors"
          >
            <BookOpen size={16} />
            View Research
          </a>
          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/50 text-white px-6 py-3 rounded-lg font-medium text-sm transition-colors"
          >
            <Download size={16} />
            Download CV
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-end gap-5">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-white hover:text-[#a5b4fc] transition-colors" style={{filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))"}}
          >
            <GithubIcon size={20} />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white hover:text-[#a5b4fc] transition-colors" style={{filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))"}}
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href={profile.links.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Scholar"
            className="text-white hover:text-[#a5b4fc] transition-colors" style={{filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))"}}>
            <GoogleScholarIcon size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-white hover:text-[#a5b4fc] transition-colors" style={{filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))"}}
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ArrowDown size={20} />
      </div>
    </section>
  )
}
