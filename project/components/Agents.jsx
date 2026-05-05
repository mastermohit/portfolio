
function AgentsSection() {
  const { useState } = React;
  const [active, setActive] = useState(null);

  const agents = [
    {
      name: 'DocRAG Agent',
      status: 'conceptualized',
      type: 'RAG + Retrieval',
      description: 'Ingests internal documentation (Notion, Confluence, GitHub READMEs), builds a vector index, and answers developer questions with citations. Knows which doc is outdated.',
      workflow: [
        'Ingest: Notion/Confluence/GitHub docs via API connectors',
        'Process: Chunk → embed → store in vector DB (pgvector / Pinecone)',
        'Query: Semantic search → retrieve top-k chunks → LLM synthesis',
        'Output: Answer with source citations + confidence score',
        'Memory: Tracks which questions fail → flags doc gaps to admins',
      ],
      usecase: 'Internal knowledge assistant for engineering teams. Reduces "where is X documented?" Slack messages by 80%.',
      tech: ['LangChain', 'OpenAI Embeddings', 'pgvector', 'FastAPI', 'Notion API'],
    },
    {
      name: 'CodeReview Agent',
      status: 'prototyping',
      type: 'Agentic Loop',
      description: 'Reads a PR diff, understands the full codebase context, and generates structured code review comments covering: logic errors, architecture concerns, performance, and security.',
      workflow: [
        'Trigger: GitHub webhook on PR open/update',
        'Context: Fetch full file + git history for changed files',
        'Analysis: Multi-pass LLM review — syntax, logic, design patterns',
        'Architecture check: Compare against team\'s documented standards',
        'Output: Structured PR comments with severity (info/warn/error)',
      ],
      usecase: 'First-pass code review on every PR. Gives junior devs instant detailed feedback. Senior devs focus on strategic review only.',
      tech: ['GitHub API', 'LangChain', 'GPT-4', 'AST parsing', 'Python'],
    },
    {
      name: 'DeployGuard Agent',
      status: 'conceptualized',
      type: 'Monitoring + Response',
      description: 'Monitors deployment pipelines and production systems. When anomalies are detected, it auto-investigates (logs, metrics, recent deploys) and proposes or executes remediation steps.',
      workflow: [
        'Monitor: Prometheus + CloudWatch metrics streaming',
        'Detect: Anomaly detection on error rates, latency, CPU',
        'Investigate: Query logs, compare with pre-deploy baseline',
        'Diagnose: Correlate with recent git commits / deploy events',
        'Respond: Alert with root cause + recommended action / auto-rollback',
      ],
      usecase: 'Reduces MTTR by 60%. On-call engineers get a pre-diagnosed incident, not a raw alert.',
      tech: ['Prometheus', 'AWS CloudWatch', 'LangChain', 'PagerDuty API', 'Python'],
    },
    {
      name: 'LearningPath Agent',
      status: 'building',
      type: 'Personalization',
      description: 'Analyzes a developer\'s current skill level (via code, assessments, GitHub activity), maps gaps against a target role, and generates a personalized, week-by-week learning roadmap with curated resources.',
      workflow: [
        'Assess: GitHub activity analysis + skill self-assessment',
        'Map: Target role requirements from job descriptions via web scraping',
        'Gap analysis: Current vs. required skills — prioritized by impact',
        'Generate: Weekly learning plan with resources (free/paid)',
        'Track: Progress check-ins, plan adjustments based on completions',
      ],
      usecase: 'Used in Portfolio OS for Mohit\'s own learning journey. Could become a SaaS for dev teams.',
      tech: ['OpenAI', 'GitHub API', 'FastAPI', 'PostgreSQL', 'LangChain'],
    },
  ];

  const statusColors = { conceptualized: '#444', prototyping: '#ffcc00', building: 'var(--accent)' };

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      <div style={{
        width: active ? 300 : '100%', minWidth: active ? 300 : undefined,
        borderRight: active ? '1px solid var(--border)' : 'none',
        padding: '48px 0 48px 60px', overflowY: 'auto', transition: 'width 0.2s',
        paddingRight: active ? 0 : 60,
      }}>
        {!active && <SectionHeader label="AGENTS" title="AI Agent Systems" />}
        {active && <div style={{ paddingRight: 24 }}><SectionHeader label="AGENTS" title="AI Agent Systems" /></div>}
        {!active && <div style={{ fontFamily: 'var(--sans)', color: '#555', fontSize: 14, marginBottom: 32, maxWidth: 500 }}>Agents built and conceptualized — autonomous systems that do real work.</div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingRight: active ? 24 : 0 }}>
          {agents.map((ag, i) => (
            <div key={i} onClick={() => setActive(active === i ? null : i)} style={{
              background: active === i ? 'var(--accent-dim)' : 'var(--bg3)',
              border: '1px solid',
              borderColor: active === i ? 'var(--accent)' : 'var(--border)',
              borderRadius: 10, padding: '20px 24px', cursor: 'pointer', transition: 'all 0.15s',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <div style={{ fontFamily: 'var(--sans)', fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>{ag.name}</div>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: 'var(--mono)', fontSize: 9, color: '#555' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: statusColors[ag.status] }} />
                  {ag.status}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#555', marginBottom: 8 }}>{ag.type}</div>
              {!active && <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.5 }}>{ag.description}</div>}
            </div>
          ))}
        </div>
      </div>

      {active !== null && agents[active] && (
        <div style={{ flex: 1, padding: '48px 48px', overflowY: 'auto' }}>
          <button onClick={() => setActive(null)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: 11, marginBottom: 24 }}>← back</button>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.08em', marginBottom: 8 }}>AGENT BLUEPRINT</div>
          <h2 style={{ fontFamily: 'var(--sans)', fontSize: 26, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{agents[active].name}</h2>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#555', marginBottom: 20 }}>{agents[active].type}</div>
          <p style={{ fontFamily: 'var(--sans)', fontSize: 14, color: '#777', lineHeight: 1.7, marginBottom: 28 }}>{agents[active].description}</p>

          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444', letterSpacing: '0.08em', marginBottom: 14 }}>WORKFLOW</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {agents[active].workflow.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--bg4)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                  <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#777', lineHeight: 1.6, paddingTop: 3 }}>{step}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent2)', borderRadius: 8, padding: '16px 20px', marginBottom: 20 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent2)', marginBottom: 8 }}>USE CASE</div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#777', lineHeight: 1.6 }}>{agents[active].usecase}</div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444', marginBottom: 10 }}>TECH STACK</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {agents[active].tech.map(t => (
                <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: 11, padding: '4px 10px', border: '1px solid var(--border)', borderRadius: 4, color: '#666' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { AgentsSection });
