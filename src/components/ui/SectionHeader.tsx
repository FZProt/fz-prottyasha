interface SectionHeaderProps {
  title: string
  subtitle?: string
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-[#f1f5f9] flex items-center gap-3">
        <span className="w-1 h-8 bg-[#6366f1] rounded-full inline-block" />
        {title}
      </h2>
      {subtitle && <p className="mt-2 text-[#94a3b8] ml-4">{subtitle}</p>}
    </div>
  )
}
