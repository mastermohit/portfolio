interface SectionHeaderProps {
  label: string
  title: string
}

export default function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div
        className="font-jetbrains text-[10px] tracking-[0.12em] uppercase mb-1.5"
        style={{ color: 'var(--accent)' }}
      >
        {label}
      </div>
      <h2
        className="font-grotesk text-[30px] font-bold leading-tight"
        style={{ color: 'var(--text)' }}
      >
        {title}
      </h2>
    </div>
  )
}
