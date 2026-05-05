
function AboutSection() {
  const pillars = [
    { icon: '◈', title: 'Systems Thinker', desc: 'I don\'t just write code — I design systems. Every feature is a decision about architecture, trade-offs, and long-term consequences.' },
    { icon: '◎', title: 'Full-Stack Builder', desc: 'Frontend to backend to cloud. React, Node.js, Python, AWS. I own the entire delivery surface, not just a slice.' },
    { icon: '◇', title: 'Team Multiplier', desc: 'Led 10–15 engineers. I believe great code reviews and clear architecture decisions multiply team velocity exponentially.' },
    { icon: '▦', title: 'AI Native', desc: 'Not just using LLMs — building with them. RAG pipelines, agent workflows, and intelligent automation are my current obsession.' },
  ];

  const stack = [
    { layer: 'Frontend', items: ['React', 'Next.js', 'Angular', 'TypeScript', 'Redux'] },
    { layer: 'Backend', items: ['Node.js', 'NestJS', 'Python', 'FastAPI', 'Django'] },
    { layer: 'Cloud', items: ['AWS EC2', 'Lambda', 'S3', 'RDS', 'CloudFormation'] },
    { layer: 'AI/ML', items: ['LangChain', 'OpenAI', 'RAG', 'Scikit-learn', 'Agents'] },
    { layer: 'DevOps', items: ['Docker', 'K8s', 'CI/CD', 'Prometheus', 'Grafana'] },
  ];

  return (
    <div style={{ padding: '48px 60px', overflowY: 'auto', height: '100%' }}>
      <SectionHeader label="ABOUT" title="The Philosophy" />

      <div style={{
        background: 'var(--bg3)', border: '1px solid var(--border)',
        borderLeft: '3px solid var(--accent)', borderRadius: 10,
        padding: '24px 32px', marginBottom: 48, maxWidth: 700,
      }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--accent)', marginBottom: 12, letterSpacing: '0.08em' }}>CORE PRINCIPLE</div>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 22, fontWeight: 500, color: 'var(--text)', lineHeight: 1.5 }}>
          "Understand <em style={{ color: 'var(--accent)', fontStyle: 'normal' }}>WHY</em> systems work, not just <em style={{ color: '#666', fontStyle: 'normal' }}>HOW</em> to use them."
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16, marginBottom: 56, maxWidth: 860 }}>
        {pillars.map(p => (
          <div key={p.title} style={{
            background: 'var(--bg3)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '24px 28px',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border2)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div style={{ fontFamily: 'var(--mono)', fontSize: 20, color: 'var(--accent)', marginBottom: 10 }}>{p.icon}</div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>{p.title}</div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.6 }}>{p.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>STACK OVERVIEW</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 700 }}>
          {stack.map(s => (
            <div key={s.layer} style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#555', minWidth: 80, paddingTop: 6 }}>{s.layer}</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {s.items.map(item => (
                  <span key={item} style={{
                    fontFamily: 'var(--mono)', fontSize: 11, padding: '4px 10px',
                    border: '1px solid var(--border)', borderRadius: 4,
                    color: '#888', background: 'var(--bg3)',
                  }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AboutSection });
