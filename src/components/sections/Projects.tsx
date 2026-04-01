"use client"

import { useState } from "react"
import { ExternalLink, FlaskConical, Code2 } from "lucide-react"

function GithubIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}
import { projects, type Project } from "@/data/projects"
import Badge from "@/components/ui/Badge"
import SectionWrapper from "@/components/ui/SectionWrapper"
import SectionHeader from "@/components/ui/SectionHeader"

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="rounded-xl border border-[#2d3148] bg-[#1a1d27] p-6 hover:border-[#6366f1]/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[#f1f5f9] font-semibold leading-snug">{project.title}</h3>
        <span className="text-xs text-[#64748b] shrink-0 mt-0.5">{project.year}</span>
      </div>

      <p className="text-sm text-[#94a3b8] leading-relaxed flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      {(project.links.github || project.links.demo || project.links.paper) && (
        <div className="flex gap-4 pt-1 border-t border-[#2d3148]">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#64748b] hover:text-[#6366f1] transition-colors"
            >
              <GithubIcon size={13} />
              GitHub
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#64748b] hover:text-[#6366f1] transition-colors"
            >
              <ExternalLink size={13} />
              Demo
            </a>
          )}
        </div>
      )}
    </div>
  )
}

type Filter = "research" | "software"

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("research")

  const filtered = projects.filter((p) => p.category === filter)

  return (
    <SectionWrapper id="projects">
      <SectionHeader title="Projects" subtitle="Research and software engineering work" />

      {/* Filter tabs */}
      <div className="flex gap-2 mb-8">
        {(["research", "software"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
              filter === f
                ? "bg-[#6366f1] text-white"
                : "bg-[#1a1d27] text-[#94a3b8] border border-[#2d3148] hover:border-[#6366f1]/40 hover:text-[#f1f5f9]"
            }`}
          >
            {f === "research" && <FlaskConical size={13} />}
            {f === "software" && <Code2 size={13} />}
            {f === "research" ? "Research" : "Software"}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>
    </SectionWrapper>
  )
}
