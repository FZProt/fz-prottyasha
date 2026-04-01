import { profile } from "@/data/profile"

export default function Footer() {
  return (
    <footer className="border-t border-[#2d3148] py-8 mt-20">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-[#94a3b8]">
        <span>© {new Date().getFullYear()} Fatema Zohra Prottyasha</span>
        <a
          href={`mailto:${profile.email}`}
          className="hover:text-[#6366f1] transition-colors"
        >
          {profile.email}
        </a>
      </div>
    </footer>
  )
}
