import { MapPin } from "lucide-react"
import Image from "next/image"
import { profile } from "@/data/profile"
import { skills } from "@/data/experience"
import Badge from "@/components/ui/Badge"
import SectionWrapper from "@/components/ui/SectionWrapper"
import SectionHeader from "@/components/ui/SectionHeader"

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeader title="About" />

      <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
        {/* Photo placeholder */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-48 h-48 rounded-2xl border-2 border-[#6366f1]/40 bg-[#1a1d27] flex items-center justify-center overflow-hidden">
            <Image src="/profile.jpeg" alt="Fatema Zohra Prottyasha" width={192} height={192} className="object-cover" />
          </div>
          <div className="flex items-center gap-1.5 text-sm text-[#64748b]">
            <MapPin size={14} />
            {profile.location}
          </div>
        </div>

        {/* Bio + interests */}
        <div className="space-y-6">
          <p className="text-[#94a3b8] leading-relaxed">{profile.bio}</p>

          <div>
            <h3 className="text-sm font-semibold text-[#f1f5f9] uppercase tracking-widest mb-3">
              Research Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.researchInterests.map((interest) => (
                <Badge key={interest} variant="accent">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#f1f5f9] uppercase tracking-widest">
              Skills
            </h3>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <p className="text-xs text-[#64748b] mb-1.5 font-medium">{category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
