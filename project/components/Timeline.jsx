
function TimelineSection() {
  const { useState } = React;
  const [activeIdx, setActiveIdx] = useState(null);

  const events = [
    {
      year: '2019', period: 'Year 1',
      title: 'Joined Appic Softwares',
      role: 'Junior Full Stack Developer',
      what: 'Started as a full-stack developer building client web apps. First exposure to production React + Node.js at scale.',
      decisions: 'Chose to go deep on JavaScript ecosystem rather than spreading across multiple languages. Invested heavily in React patterns.',
      problems: 'Handling cross-browser compatibility, learning Git workflows, managing client communication for the first time.',
      learnings: 'Shipping imperfect code on time > perfect code late. Version control discipline saves teams. Reading error messages carefully is a superpower.',
    },
    {
      year: '2020', period: 'Year 2',
      title: 'Backend & System Design Shift',
      role: 'Mid-Level Developer',
      what: 'Moved ownership to backend APIs and started thinking about system architecture. Built first production APIs serving real users.',
      decisions: 'Invested time in understanding databases deeply — query optimization, indexing, schema design. Switched from REST patterns to REST best practices.',
      problems: 'N+1 query problems, handling auth at scale, building reliable APIs that don\'t break on edge cases.',
      learnings: 'The database is the heart of the system. Bad schema decisions are expensive to reverse. API contracts matter — clients depend on stability.',
    },
    {
      year: '2021', period: 'Year 3',
      title: 'AWS & Cloud Infrastructure',
      role: 'Senior Developer',
      what: 'Took ownership of cloud infrastructure. Set up EC2, S3, RDS, deployed E360 Mart end-to-end on AWS.',
      decisions: 'Chose AWS for breadth of services. Started using Docker for local dev parity. Set up CI/CD pipelines for automated delivery.',
      problems: 'AWS costs creeping up, debugging distributed system issues, managing env configs across stages.',
      learnings: 'Infrastructure is code — treat it that way. Observability is not optional. Cost awareness from day one prevents surprises.',
    },
    {
      year: '2022', period: 'Year 4',
      title: 'Team Lead & Architecture Design',
      role: 'Project Lead & Mentor',
      what: 'Became team lead for a 10–15 developer team. Ran code reviews, architecture sessions, client delivery.',
      decisions: 'Established coding standards, PR review culture, weekly architecture sync. Introduced system design thinking to the team.',
      problems: 'Keeping team unblocked, managing scope creep, balancing technical debt vs velocity, communication with non-technical stakeholders.',
      learnings: 'Clarity of communication multiplies team output. Good architecture decisions at the start save 10x later. Mentoring is the highest-leverage activity.',
    },
    {
      year: '2023–24', period: 'Year 5+',
      title: 'AI Systems & Portfolio OS',
      role: 'Full Stack + AI Lead',
      what: 'Started building AI-powered systems — LLM integrations, RAG pipelines, intelligent automation. Building Portfolio OS as a living system.',
      decisions: 'Committed to the AI-native development mindset. Learning MLOps, LLMOps, and agentic systems systematically — from foundations (math, ML) to advanced (agents).',
      problems: 'AI systems are non-deterministic — testing and reliability are open problems. LLM costs at scale need careful optimization.',
      learnings: 'AI is not magic — it\'s engineering. The same systems thinking that makes good APIs makes good AI pipelines. The developer who understands both wins.',
    },
  ];

  return (
    <div style={{ padding: '48px 60px', overflowY: 'auto', height: '100%' }}>
      <SectionHeader label="TIMELINE" title="Work Timeline Engine" />
      <div style={{ fontFamily: 'var(--sans)', color: '#555', fontSize: 14, marginBottom: 40, maxWidth: 500 }}>
        Not just experience. Every year includes decisions made, problems solved, and learnings internalized.
      </div>

      <div style={{ position: 'relative', maxWidth: 800 }}>
        {/* Vertical line */}
        <div style={{ position: 'absolute', left: 80, top: 0, bottom: 0, width: 1, background: 'var(--border)' }} />

        {events.map((ev, i) => (
          <div key={i} style={{ display: 'flex', gap: 40, marginBottom: 0 }}>
            {/* Year */}
            <div style={{ width: 80, minWidth: 80, paddingTop: 20, textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{ev.year}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: '#444' }}>{ev.period}</div>
            </div>

            {/* Dot */}
            <div style={{ position: 'relative', paddingTop: 22 }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: activeIdx === i ? 'var(--accent)' : 'var(--border2)',
                border: '2px solid',
                borderColor: activeIdx === i ? 'var(--accent)' : 'var(--border)',
                position: 'relative', zIndex: 2,
                boxShadow: activeIdx === i ? '0 0 12px var(--accent-glow)' : 'none',
                transition: 'all 0.2s', marginLeft: -5,
              }} />
            </div>

            {/* Content */}
            <div style={{ flex: 1, paddingBottom: 32, paddingTop: 12 }}>
              <div onClick={() => setActiveIdx(activeIdx === i ? null : i)} style={{ cursor: 'pointer' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#555', marginBottom: 4 }}>{ev.role}</div>
                <div style={{ fontFamily: 'var(--sans)', fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>{ev.title}</div>
                <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.6 }}>{ev.what}</div>
              </div>

              {activeIdx === i && (
                <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { label: 'DECISIONS', text: ev.decisions, color: 'var(--accent2)' },
                    { label: 'PROBLEMS', text: ev.problems, color: '#ff4466' },
                    { label: 'LEARNINGS', text: ev.learnings, color: 'var(--accent)' },
                  ].map(block => (
                    <div key={block.label} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 18px' }}>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: block.color, letterSpacing: '0.08em', marginBottom: 6 }}>{block.label}</div>
                      <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.6 }}>{block.text}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { TimelineSection });
