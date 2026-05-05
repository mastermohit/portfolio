
function MemorySection() {
  const { useState } = React;
  const [activeTag, setActiveTag] = useState('all');

  const logs = [
    { date: 'Apr 2026', tag: 'ai', title: 'RAG isn\'t just vector search', body: 'The retrieval step is only 30% of the problem. Chunking strategy, embedding model choice, reranking, and how you synthesize retrieved context matters far more. Naive RAG fails silently.', type: 'insight' },
    { date: 'Apr 2026', tag: 'systems', title: 'The 3-tier architecture smell', body: 'When your "service layer" is just passing data between controller and repository without any business logic, you haven\'t made a service layer — you\'ve made indirection. Layers need responsibility.', type: 'insight' },
    { date: 'Mar 2026', tag: 'leadership', title: 'Clarity multiplies velocity', body: 'A team that has clear requirements, clear ownership, and a clear definition of done moves 3x faster than a "talented" team with ambiguous goals. The lead\'s job is clarity, not output.', type: 'note' },
    { date: 'Mar 2026', tag: 'ai', title: 'LLM context window is your query plan', body: 'How you arrange information in an LLM prompt is exactly like planning a SQL query. What you put first, what you emphasize, what you omit — all of it affects output quality dramatically.', type: 'insight' },
    { date: 'Feb 2026', tag: 'engineering', title: 'XGBoost on tabular data still wins', body: 'For structured/tabular prediction problems, gradient boosted trees (XGBoost, LightGBM) consistently outperform neural nets. Deep learning is not the default answer for every ML problem.', type: 'learning' },
    { date: 'Feb 2026', tag: 'systems', title: 'Idempotency is a contract, not a feature', body: 'Any API that can be retried must be idempotent by design. This means thinking about it at the data model level, not just the endpoint level. Most bugs in distributed systems trace back to missing idempotency.', type: 'insight' },
    { date: 'Jan 2026', tag: 'leadership', title: 'The rubber duck is the most underrated tool', body: 'Explaining a problem clearly — to anyone — forces you to structure your thinking. Half of the "hard problems" I\'ve helped juniors with dissolved the moment they articulated them precisely.', type: 'note' },
    { date: 'Jan 2026', tag: 'engineering', title: 'Docker layer caching is an optimization problem', body: 'Order your Dockerfile instructions from least-to-most frequently changing. COPY package.json before COPY src/ — saves 80% of build time on code changes.', type: 'learning' },
    { date: 'Dec 2025', tag: 'ai', title: 'Agents are just loops with memory', body: 'At their core, AI agents are: observe → think → act → repeat. The complexity comes from memory management, tool reliability, and stopping conditions. Understanding the loop is the prerequisite.', type: 'insight' },
  ];

  const tags = ['all', 'ai', 'systems', 'engineering', 'leadership'];
  const typeColors = { insight: 'var(--accent)', note: 'var(--accent2)', learning: '#ffcc00' };
  const filtered = activeTag === 'all' ? logs : logs.filter(l => l.tag === activeTag);

  return (
    <div style={{ padding: '48px 60px', overflowY: 'auto', height: '100%' }}>
      <SectionHeader label="MEMORY" title="Learning Log" />
      <div style={{ fontFamily: 'var(--sans)', color: '#555', fontSize: 14, marginBottom: 8, maxWidth: 500 }}>
        Insights, notes, and learnings — the knowledge layer that feeds into how I think.
      </div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24, fontFamily: 'var(--mono)', fontSize: 10 }}>
        {Object.entries(typeColors).map(([type, color]) => (
          <span key={type} style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#444' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />{type}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {tags.map(t => (
          <button key={t} onClick={() => setActiveTag(t)} style={{
            padding: '4px 12px', borderRadius: 6, border: '1px solid',
            borderColor: activeTag === t ? 'var(--accent)' : 'var(--border)',
            background: activeTag === t ? 'var(--accent-dim)' : 'transparent',
            color: activeTag === t ? 'var(--accent)' : '#555',
            fontFamily: 'var(--mono)', fontSize: 10, cursor: 'pointer', transition: 'all 0.15s',
          }}>{t}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 760 }}>
        {filtered.map((log, i) => (
          <div key={i} style={{
            background: 'var(--bg3)', border: '1px solid var(--border)',
            borderLeft: `3px solid ${typeColors[log.type]}`,
            borderRadius: 10, padding: '20px 24px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: typeColors[log.type], textTransform: 'uppercase', letterSpacing: '0.06em' }}>{log.type}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 9, padding: '2px 7px', border: '1px solid var(--border)', borderRadius: 3, color: '#444' }}>{log.tag}</span>
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#333' }}>{log.date}</div>
            </div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>{log.title}</div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.7 }}>{log.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { MemorySection });
