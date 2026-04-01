"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, ExternalLink, FileText, Code } from "lucide-react"
import { publications, type Publication } from "@/data/publications"
import Badge from "@/components/ui/Badge"
import SectionWrapper from "@/components/ui/SectionWrapper"
import SectionHeader from "@/components/ui/SectionHeader"

function PublicationCard({ pub }: { pub: Publication }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-xl border border-[#2d3148] bg-[#1a1d27] p-6 hover:border-[#6366f1]/40 transition-colors">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div className="flex flex-wrap gap-1.5">
          {pub.tags.map((tag) => (
            <Badge key={tag} variant="accent">
              {tag}
            </Badge>
          ))}
        </div>
        <span className="text-xs text-[#64748b] shrink-0">
          {pub.month ? `${pub.month} ` : ""}{pub.year}
        </span>
      </div>

      <h3 className="text-[#f1f5f9] font-semibold leading-snug mb-2">{pub.title}</h3>

      <p className="text-sm text-[#94a3b8] mb-1">
        {pub.authors.map((author, i) => (
          <span key={i}>
            {author.includes("Prottyasha") ? (
              <strong className="text-[#f1f5f9]">{author}</strong>
            ) : (
              author
            )}
            {i < pub.authors.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>

      <p className="text-sm text-[#6366f1] italic mb-4">{pub.venue}</p>

      {/* Abstract toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors mb-3"
      >
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {open ? "Hide" : "Show"} abstract
      </button>

      {open && (
        <p className="text-sm text-[#94a3b8] leading-relaxed border-l-2 border-[#6366f1]/30 pl-4 mb-4">
          {pub.abstract}
        </p>
      )}

      {/* Links */}
      <div className="flex flex-wrap gap-3">
        {pub.links.arxiv && (
          <a
            href={pub.links.arxiv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#94a3b8] hover:text-[#6366f1] transition-colors"
          >
            <ExternalLink size={12} />
            arXiv
          </a>
        )}
        {pub.links.pdf && (
          <a
            href={pub.links.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#94a3b8] hover:text-[#6366f1] transition-colors"
          >
            <FileText size={12} />
            PDF
          </a>
        )}
        {pub.links.code && (
          <a
            href={pub.links.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-[#94a3b8] hover:text-[#6366f1] transition-colors"
          >
            <Code size={12} />
            Code
          </a>
        )}
      </div>
    </div>
  )
}

export default function Publications() {
  return (
    <SectionWrapper id="publications" className="bg-[#0a0d14]">
      <SectionHeader
        title="Publications"
        subtitle="Peer-reviewed research contributions"
      />
      <div className="space-y-4">
        {publications.map((pub, i) => (
          <PublicationCard key={i} pub={pub} />
        ))}
      </div>
    </SectionWrapper>
  )
}
