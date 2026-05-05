import SectionHeader from '@/components/ui/SectionHeader'

const PILLARS = [
  { icon: '◈', title: 'Systems Thinker', desc: "I don't just write code — I design systems. Every feature is a decision about architecture, trade-offs, and long-term consequences." },
  { icon: '◎', title: 'Full-Stack Builder', desc: 'Frontend to backend to cloud. React, Node.js, Python, AWS. I own the entire delivery surface, not just a slice.' },
  { icon: '◇', title: 'Team Multiplier', desc: 'Led 10–15 engineers. I believe great code reviews and clear architecture decisions multiply team velocity exponentially.' },
  { icon: '▦', title: 'AI Native', desc: 'Not just using LLMs — building with them. RAG pipelines, agent workflows, and intelligent automation are my current obsession.' },
]

const STACK = [
  { layer: 'Frontend', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'Redux'] },
  { layer: 'Backend',  items: ['Node.js', 'NestJS', 'Python', 'FastAPI', 'Django'] },
  { layer: 'Cloud',    items: ['AWS EC2', 'Lambda', 'S3', 'RDS', 'CloudFormation'] },
  { layer: 'AI/ML',    items: ['LangChain', 'OpenAI', 'RAG', 'Scikit-learn', 'Agents'] },
  { layer: 'DevOps',   items: ['Docker', 'K8s', 'CI/CD', 'Prometheus', 'Grafana'] },
]

export default function AboutSection() {
  return (
    <div className="h-full overflow-y-auto" style={{ padding: '48px 60px' }}>
      <SectionHeader label="ABOUT" title="The Philosophy" />

      {/* Core principle */}
      <div
        className="rounded-[10px] mb-12 max-w-[700px]"
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--border)',
          borderLeft: '3px solid var(--accent)',
          padding: '24px 32px',
        }}
      >
        <div className="font-jetbrains text-[11px] tracking-[0.08em] mb-3" style={{ color: 'var(--accent)' }}>
          CORE PRINCIPLE
        </div>
        <div className="font-grotesk text-[22px] font-medium leading-relaxed" style={{ color: 'var(--text)' }}>
          &ldquo;Understand{' '}
          <em className="not-italic" style={{ color: 'var(--accent)' }}>WHY</em>
          {' '}systems work, not just{' '}
          <em className="not-italic" style={{ color: '#666' }}>HOW</em>
          {' '}to use them.&rdquo;
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-2 gap-4 mb-14 max-w-[860px]">
        {PILLARS.map(p => (
          <div
            key={p.title}
            className="rounded-[10px] transition-colors duration-200"
            style={{ background: 'var(--bg3)', border: '1px solid var(--border)', padding: '24px 28px' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <div className="font-jetbrains text-[20px] mb-2.5" style={{ color: 'var(--accent)' }}>{p.icon}</div>
            <div className="font-grotesk text-[15px] font-semibold mb-2" style={{ color: 'var(--text)' }}>{p.title}</div>
            <div className="font-grotesk text-[13px] leading-relaxed" style={{ color: '#666' }}>{p.desc}</div>
          </div>
        ))}
      </div>

      {/* Stack overview */}
      <div>
        <div className="font-jetbrains text-[10px] uppercase tracking-[0.08em] mb-5" style={{ color: '#444' }}>
          STACK OVERVIEW
        </div>
        <div className="flex flex-col gap-3 max-w-[700px]">
          {STACK.map(s => (
            <div key={s.layer} className="flex items-start gap-5">
              <div className="font-jetbrains text-[11px] pt-1.5 min-w-[80px]" style={{ color: '#555' }}>
                {s.layer}
              </div>
              <div className="flex gap-2 flex-wrap">
                {s.items.map(item => (
                  <span
                    key={item}
                    className="font-jetbrains text-[11px] rounded px-2.5 py-1"
                    style={{ border: '1px solid var(--border)', color: '#888', background: 'var(--bg3)' }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
