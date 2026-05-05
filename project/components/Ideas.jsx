
function IdeasSection() {
  const { useState } = React;
  const [filter, setFilter] = useState('all');

  const ideas = [
    {
      tag: 'product', status: 'raw',
      title: 'Dev Intelligence Platform',
      body: 'A SaaS that analyzes a developer\'s GitHub activity, PRs, and commit patterns to generate real-time skill insights, team performance metrics, and personalized learning paths. Think: developer analytics meets AI coaching.',
      sparked: 'Tired of guessing skill levels in interviews. Data should tell the story.',
    },
    {
      tag: 'system', status: 'thinking',
      title: 'Multi-tenant LLM Gateway',
      body: 'An API gateway layer that sits in front of multiple LLM providers (OpenAI, Anthropic, local models). Routes requests based on cost, latency, capability. Adds caching, rate limiting, audit logging. Every company building AI products needs this.',
      sparked: 'Every project I build hits the same LLM infrastructure problems.',
    },
    {
      tag: 'agent', status: 'raw',
      title: 'Code Review Agent',
      body: 'An AI agent that does async code reviews — not just syntax, but system design feedback. Understands the codebase context, flags architectural decisions, suggests alternatives. Runs on every PR, gives structured feedback in minutes.',
      sparked: 'I spend 40% of my lead time on code reviews. What if AI did the first pass?',
    },
    {
      tag: 'product', status: 'building',
      title: 'Portfolio OS',
      body: 'A living portfolio system that evolves based on activity — not a static page but a personal OS. Tracks learnings, projects, skills over time. Has an AI layer that answers questions about you. Shows thinking, not just work history.',
      sparked: 'Every portfolio looks the same. They\'re CVs with better CSS.',
    },
    {
      tag: 'system', status: 'thinking',
      title: 'RAG-as-a-Service for Internal Docs',
      body: 'Companies have knowledge locked in Notion, Confluence, Slack, GitHub. A service that ingests all of it, builds a unified knowledge graph, and lets teams query their internal brain via chat. Better than search, cheaper than hiring more PMs.',
      sparked: 'Every company has the same problem: knowledge is scattered, undiscoverable.',
    },
    {
      tag: 'learning', status: 'raw',
      title: 'ML Model Explainability Dashboard',
      body: 'A visualization layer for ML models that helps non-technical stakeholders understand why a model made a prediction. SHAP values + natural language explanation + interactive feature exploration.',
      sparked: 'Working on House Price Predictor — explaining predictions to non-ML people is hard.',
    },
  ];

  const tags = ['all', 'product', 'system', 'agent', 'learning'];
  const statusColors = { raw: '#444', thinking: '#ffcc00', building: 'var(--accent)' };
  const filtered = filter === 'all' ? ideas : ideas.filter(i => i.tag === filter);

  return (
    <div style={{ padding: '48px 60px', overflowY: 'auto', height: '100%' }}>
      <SectionHeader label="IDEAS" title="Thinking Space" />
      <div style={{ fontFamily: 'var(--sans)', color: '#555', fontSize: 14, marginBottom: 8, maxWidth: 500 }}>
        Raw ideas, not polished decks. This is the sketchpad — things being thought, explored, built.
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 32, fontFamily: 'var(--mono)', fontSize: 10 }}>
        {['raw', 'thinking', 'building'].map(s => (
          <span key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#444' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: statusColors[s], display: 'inline-block' }} />{s}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {tags.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{
            padding: '4px 12px', borderRadius: 6, border: '1px solid',
            borderColor: filter === t ? 'var(--accent)' : 'var(--border)',
            background: filter === t ? 'var(--accent-dim)' : 'transparent',
            color: filter === t ? 'var(--accent)' : '#555',
            fontFamily: 'var(--mono)', fontSize: 10, cursor: 'pointer', transition: 'all 0.15s',
          }}>{t}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16, maxWidth: 900 }}>
        {filtered.map((idea, i) => (
          <div key={i} style={{
            background: 'var(--bg3)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '22px 24px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{
                fontFamily: 'var(--mono)', fontSize: 9, padding: '3px 8px',
                borderRadius: 4, background: 'var(--bg4)', color: '#555',
                border: '1px solid var(--border)', textTransform: 'uppercase',
              }}>{idea.tag}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--mono)', fontSize: 9, color: '#444' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: statusColors[idea.status] }} />
                {idea.status}
              </span>
            </div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 10 }}>{idea.title}</div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.6, marginBottom: 16 }}>{idea.body}</div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: '#444', marginBottom: 4 }}>SPARKED BY</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#555', fontStyle: 'italic' }}>"{idea.sparked}"</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { IdeasSection });
