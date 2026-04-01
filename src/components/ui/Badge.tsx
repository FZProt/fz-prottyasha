interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "accent" | "muted"
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  const styles = {
    default: "bg-[#1a1d27] text-[#94a3b8] border border-[#2d3148]",
    accent: "bg-[#6366f1]/10 text-[#818cf8] border border-[#6366f1]/30",
    muted: "bg-[#1a1d27] text-[#64748b] border border-[#2d3148]",
  }
  return (
    <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-medium ${styles[variant]}`}>
      {children}
    </span>
  )
}
