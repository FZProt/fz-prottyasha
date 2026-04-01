import { Briefcase, GraduationCap, BookOpen, Award } from "lucide-react"
import { experience, awards } from "@/data/experience"
import SectionWrapper from "@/components/ui/SectionWrapper"
import SectionHeader from "@/components/ui/SectionHeader"

const typeIcons = {
  education: GraduationCap,
  work: Briefcase,
  teaching: BookOpen,
  research: BookOpen,
}

const typeColors = {
  education: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  work: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  teaching: "bg-[#6366f1]/10 text-[#818cf8] border-[#6366f1]/20",
  research: "bg-purple-500/10 text-purple-400 border-purple-500/20",
}

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-[#0a0d14]">
      <SectionHeader title="Experience & Education" />

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-[#2d3148] md:left-1/2" />

        <div className="space-y-8">
          {experience.map((entry, i) => {
            const Icon = typeIcons[entry.type]
            return (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Icon dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0f1117] border border-[#2d3148] flex items-center justify-center z-10 mt-1">
                  <Icon size={15} className="text-[#6366f1]" />
                </div>

                {/* Content */}
                <div
                  className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                    i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:ml-[calc(50%+2rem)]"
                  }`}
                >
                  <div className="rounded-xl border border-[#2d3148] bg-[#1a1d27] p-5">
                    <div
                      className={`flex items-center gap-2 mb-2 ${
                        i % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border capitalize ${typeColors[entry.type]}`}
                      >
                        {entry.type}
                      </span>
                    </div>
                    <h3 className="text-[#f1f5f9] font-semibold">{entry.role}</h3>
                    <p className="text-[#6366f1] text-sm mb-0.5">{entry.institution}</p>
                    <p className="text-xs text-[#64748b] mb-3">
                      {entry.period} · {entry.location}
                    </p>
                    <ul className="space-y-1.5 text-left">
                      {entry.bullets.map((b, j) => (
                        <li key={j} className="text-sm text-[#94a3b8] flex gap-2 items-baseline">
                          <span className="text-[#6366f1] shrink-0 leading-none">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Awards */}
      <div className="mt-20">
        <h3 className="text-xl font-semibold text-[#f1f5f9] mb-6 flex items-center gap-2">
          <Award size={20} className="text-[#6366f1]" />
          Awards & Scholarships
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {awards.map((award, i) => (
            <div
              key={i}
              className="rounded-xl border border-[#2d3148] bg-[#1a1d27] p-5"
            >
              <div className="flex justify-between items-start gap-2 mb-1">
                <h4 className="text-sm font-semibold text-[#f1f5f9]">{award.title}</h4>
                <span className="text-xs text-[#64748b] shrink-0">{award.year}</span>
              </div>
              <p className="text-xs text-[#6366f1] mb-2">{award.issuer}</p>
              <p className="text-sm text-[#94a3b8]">{award.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
