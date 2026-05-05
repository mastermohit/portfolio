
function SkillsSection() {
  const { useState } = React;
  const [activeGroup, setActiveGroup] = useState('all');

  const groups = [
    { id: 'all', label: 'All' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'cloud', label: 'Cloud & DevOps' },
    { id: 'ai', label: 'AI / ML' },
    { id: 'data', label: 'Databases' },
  ];

  const skills = [
    // Frontend
    { name: 'React.js', level: 92, group: 'frontend', years: 3, evidence: 'E360 Mart, Nearshul, Klassbook', growth: [40, 60, 78, 92] },
    { name: 'Next.js', level: 80, group: 'frontend', years: 2, evidence: 'Production deployments', growth: [30, 60, 80] },
    { name: 'TypeScript', level: 78, group: 'frontend', years: 2, evidence: 'Daily usage in all projects', growth: [20, 50, 78] },
    { name: 'Angular', level: 70, group: 'frontend', years: 2, evidence: 'Client projects', growth: [30, 55, 70] },
    // Backend
    { name: 'Node.js / Express', level: 90, group: 'backend', years: 3, evidence: 'Nearshul, internal tools, APIs', growth: [35, 65, 80, 90] },
    { name: 'NestJS', level: 75, group: 'backend', years: 2, evidence: 'Enterprise REST APIs', growth: [40, 75] },
    { name: 'Python / FastAPI', level: 82, group: 'backend', years: 2, evidence: 'ML APIs, automation scripts', growth: [30, 60, 82] },
    { name: 'Django REST', level: 80, group: 'backend', years: 2, evidence: 'E360 Mart backend', growth: [40, 65, 80] },
    // Cloud
    { name: 'AWS (EC2/S3/Lambda)', level: 85, group: 'cloud', years: 3, evidence: 'Full infra for 3+ products', growth: [30, 55, 75, 85] },
    { name: 'Docker', level: 80, group: 'cloud', years: 2, evidence: 'Container pipelines', growth: [40, 65, 80] },
    { name: 'Kubernetes', level: 60, group: 'cloud', years: 1, evidence: 'Orchestration experiments', growth: [30, 60] },
    { name: 'CI/CD (Jenkins / GitLab)', level: 78, group: 'cloud', years: 2, evidence: 'Automated delivery pipelines', growth: [40, 65, 78] },
    // AI
    { name: 'LangChain', level: 72, group: 'ai', years: 1, evidence: 'RAG prototypes, agent chains', growth: [30, 72] },
    { name: 'OpenAI APIs', level: 80, group: 'ai', years: 1, evidence: 'Integrated in multiple products', growth: [40, 80] },
    { name: 'RAG Systems', level: 68, group: 'ai', years: 1, evidence: 'Document Q&A systems', growth: [25, 68] },
    { name: 'Scikit-learn / XGBoost', level: 65, group: 'ai', years: 1, evidence: 'House Price Predictor ML', growth: [30, 65] },
    // Data
    { name: 'PostgreSQL', level: 85, group: 'data', years: 3, evidence: 'Primary DB for most projects', growth: [40, 65, 78, 85] },
    { name: 'MongoDB', level: 78, group: 'data', years: 2, evidence: 'Document stores, flexible schema', growth: [35, 60, 78] },
    { name: 'MySQL', level: 82, group: 'data', years: 3, evidence: 'E360 Mart, legacy systems', growth: [40, 65, 82] },
  ];

  const filtered = activeGroup === 'all' ? skills : skills.filter(s => s.group === activeGroup);

  return (
    <div style={{ padding: '48px 60px', overflowY: 'auto', height: '100%' }}>
      <SectionHeader label="SKILLS" title="Skill Evolution System" />
      <div style={{ fontFamily: 'var(--sans)', color: '#555', fontSize: 14, marginBottom: 32, maxWidth: 500 }}>
        Skills are living — tied to real usage, real projects, real growth over time.
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
        {groups.map(g => (
          <button key={g.id} onClick={() => setActiveGroup(g.id)} style={{
            padding: '5px 14px', borderRadius: 6, border: '1px solid',
            borderColor: activeGroup === g.id ? 'var(--accent)' : 'var(--border)',
            background: activeGroup === g.id ? 'var(--accent-dim)' : 'transparent',
            color: activeGroup === g.id ? 'var(--accent)' : '#555',
            fontFamily: 'var(--mono)', fontSize: 11, cursor: 'pointer', transition: 'all 0.15s',
          }}>{g.label}</button>
        ))}
      </div>

      {/* Skills grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14, maxWidth: 900 }}>
        {filtered.map(skill => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
}

function SkillCard({ skill }) {
  const { useState } = React;
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg3)', border: '1px solid', borderRadius: 10, padding: '18px 22px',
        borderColor: hovered ? 'var(--border2)' : 'var(--border)', transition: 'border-color 0.15s',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{skill.name}</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--accent)' }}>{skill.level}%</div>
      </div>
      {/* Bar */}
      <div style={{ height: 3, background: 'var(--bg4)', borderRadius: 2, marginBottom: 10, position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, height: '100%',
          width: `${skill.level}%`, background: 'var(--accent)',
          borderRadius: 2, transition: 'width 0.6s ease',
          boxShadow: '0 0 8px var(--accent-glow)',
        }} />
      </div>
      {/* Growth dots */}
      <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 8 }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: '#444', marginRight: 4 }}>GROWTH</div>
        {skill.growth.map((g, i) => (
          <div key={i} style={{
            width: 6, height: 6, borderRadius: '50%',
            background: `rgba(0,255,136,${0.2 + (i / (skill.growth.length - 1)) * 0.8})`,
          }} />
        ))}
        <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: '#444', marginLeft: 2 }}>{skill.years}y</div>
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444' }}>
        <span style={{ color: '#333' }}>used in: </span>{skill.evidence}
      </div>
    </div>
  );
}

Object.assign(window, { SkillsSection });
