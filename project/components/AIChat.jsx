
function AIChatSection() {
  const { useState, useRef, useEffect } = React;
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hey! I'm Mohit's AI layer — I can answer anything about his skills, projects, experience, or how he thinks about systems. What would you like to know?",
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const SYSTEM_PROMPT = `You are the AI layer of Mohit's Portfolio OS — a conversational interface that represents Mohit, a Full Stack Developer with 3+ years of experience.

Answer as Mohit (first person), based on this knowledge:

IDENTITY: Full Stack Developer | Project Lead & Mentor | India | 3+ years | Building AI-powered systems

PHILOSOPHY: "Understand WHY systems work, not just HOW to use them." Focus on system thinking, scalable architecture, not just CRUD.

SKILLS:
- Frontend: React.js (92%), Next.js (80%), Angular (70%), TypeScript (78%), Redux, MUI
- Backend: Node.js/Express (90%), NestJS (75%), Python/FastAPI (82%), Django REST (80%)
- Cloud/DevOps: AWS EC2/S3/Lambda (85%), Docker (80%), K8s (60%), CI/CD (78%), Prometheus/Grafana
- AI/ML: OpenAI APIs (80%), LangChain (72%), RAG systems (68%), Scikit-learn/XGBoost (65%)
- Databases: PostgreSQL (85%), MySQL (82%), MongoDB (78%)

EXPERIENCE: 5 years at Appic Softwares — grew from junior dev → team lead → AI systems builder. Led teams of 10–15 developers.

PROJECTS:
- E360 Mart: Full e-commerce platform — React, Django, MySQL, AWS S3, React Native
- Nearshul: Real estate discovery platform — React, Node.js, Google Maps API
- Klassbook: Virtual learning platform — React, Node.js, PostgreSQL
- House Price Predictor: ML project — XGBoost, FastAPI, Pandas (in progress)

CURRENT FOCUS: Building AI-powered systems, multi-tenant SaaS, LLMOps, RAG, AI Agents. Portfolio OS itself.

LEARNING PATH: Python & Math → Classical ML → Deep Learning → MLOps → LLMs & RAG → LLMOps → AI Agents

LEADERSHIP: Led 10–15 devs, improved workflows, code reviews, mentoring, architecture decisions, client delivery.

DIFFERENTIATION: Full-stack + AI mindset. Systems thinking. Ability to lead AND deliver. Production-ready focus.

FUTURE VISION: Developer → System Builder → AI Product Architect. Building AI-powered developer systems, agent apps, SaaS products.

Keep answers concise, direct, and reflective of Mohit's engineering mindset. Use first person. Be honest about skill levels and learning journey. Don't oversell.`;

  const QUICK_PROMPTS = [
    "What's your strongest tech skill?",
    "How do you approach system design?",
    "Tell me about your AI work",
    "What kind of teams have you led?",
    "What are you currently learning?",
    "Why should I hire you?",
  ];

  const send = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: 'user', content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await window.claude.complete({
        messages: [
          { role: 'user', content: SYSTEM_PROMPT + '\n\nNow answer this: ' + text }
        ]
      });
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Something went wrong. Try again.' }]);
    }
    setLoading(false);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '32px 60px 20px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.1em', marginBottom: 4 }}>AI LAYER</div>
        <h2 style={{ fontFamily: 'var(--sans)', fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>Chat with my Portfolio</h2>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#555', marginTop: 4 }}>Ask anything about my work, skills, or how I think.</div>
      </div>

      {/* Quick prompts */}
      <div style={{ padding: '16px 60px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
        {QUICK_PROMPTS.map(p => (
          <button key={p} onClick={() => send(p)} style={{
            padding: '5px 12px', borderRadius: 20, border: '1px solid var(--border)',
            background: 'transparent', color: '#666', fontFamily: 'var(--mono)', fontSize: 10,
            cursor: 'pointer', transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = '#666'; }}>
            {p}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 60px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', gap: 16, flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
              background: msg.role === 'user' ? 'var(--bg4)' : 'var(--accent-dim)',
              border: '1px solid',
              borderColor: msg.role === 'user' ? 'var(--border)' : 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--mono)', fontSize: 11,
              color: msg.role === 'user' ? '#555' : 'var(--accent)',
            }}>
              {msg.role === 'user' ? 'U' : 'M'}
            </div>
            <div style={{
              maxWidth: '65%', background: msg.role === 'user' ? 'var(--bg4)' : 'var(--bg3)',
              border: '1px solid', borderColor: msg.role === 'user' ? 'var(--border)' : 'var(--border2)',
              borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
              padding: '14px 18px',
            }}>
              <div style={{ fontFamily: 'var(--sans)', fontSize: 14, color: msg.role === 'user' ? '#888' : 'var(--text)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--accent-dim)', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--accent)' }}>M</div>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: '12px 12px 12px 4px', padding: '16px 20px', display: 'flex', gap: 6, alignItems: 'center' }}>
              {[0,1,2].map(j => (
                <div key={j} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', opacity: 0.6, animation: `pulse 1.2s ${j * 0.2}s infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '20px 60px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 12, background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 12, padding: '4px 4px 4px 18px' }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send(input)}
            placeholder="Ask me anything about my work, skills, or how I think..."
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              fontFamily: 'var(--sans)', fontSize: 14, color: 'var(--text)',
              padding: '10px 0',
            }}
          />
          <button onClick={() => send(input)} disabled={!input.trim() || loading} style={{
            padding: '10px 20px', background: 'var(--accent)', border: 'none', borderRadius: 10,
            color: '#000', fontFamily: 'var(--mono)', fontSize: 11, cursor: 'pointer',
            opacity: (!input.trim() || loading) ? 0.3 : 1, fontWeight: 600,
            transition: 'opacity 0.15s',
          }}>Send</button>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{transform:scale(1);opacity:0.4} 50%{transform:scale(1.3);opacity:1} }`}</style>
    </div>
  );
}

Object.assign(window, { AIChatSection });
