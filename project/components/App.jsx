
// Shared SectionHeader — available globally
function SectionHeader({ label, title }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
      <h2 style={{ fontFamily: 'var(--sans)', fontSize: 30, fontWeight: 700, color: 'var(--text)', lineHeight: 1.1 }}>{title}</h2>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────
function App() {
  const { useState, useEffect } = React;
  const [tweaks, setTweaks] = React.useState({ ...window.__portfolio_tweaks });
  const [section, setSection] = React.useState(() => {
    try { return localStorage.getItem('portfolio_section') || 'home'; } catch { return 'home'; }
  });
  const [visitorType, setVisitorType] = React.useState('recruiter');
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [cmdQ, setCmdQ] = React.useState('');

  // Sync tweaks from external state
  useEffect(() => {
    const handler = (t) => setTweaks({ ...t });
    window.__portfolio_tweaks_listeners.push(handler);
    return () => {
      window.__portfolio_tweaks_listeners = window.__portfolio_tweaks_listeners.filter(f => f !== handler);
    };
  }, []);

  const navTo = (id) => {
    setSection(id);
    try { localStorage.setItem('portfolio_section', id); } catch {}
    setCmdOpen(false);
  };

  // Command palette keyboard
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCmdOpen(o => !o); }
      if (e.key === 'Escape') setCmdOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const navItems = window.NAV_ITEMS || [];
  const filteredCmd = cmdQ ? navItems.filter(n => n.label.toLowerCase().includes(cmdQ.toLowerCase())) : navItems;

  const sectionMap = {
    home:     <HomeSection landing={tweaks.landing} visitorType={visitorType} onVisitorChange={setVisitorType} />,
    about:    <AboutSection />,
    skills:   <SkillsSection />,
    projects: <ProjectsSection />,
    timeline: <TimelineSection />,
    chat:     <AIChatSection />,
    ideas:    <IdeasSection />,
    agents:   <AgentsSection />,
    memory:   <MemorySection />,
    contact:  <ContactSection />,
  };

  const isDock = tweaks.nav === 'dock';

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', flexDirection: 'column' }}>
      {/* Top status bar */}
      <div style={{
        height: 36, background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', padding: '0 20px',
        justifyContent: 'space-between', flexShrink: 0, zIndex: 50,
      }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
          </div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#444' }}>
            portfolio-os — <span style={{ color: 'var(--accent)' }}>mohit</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <button onClick={() => setCmdOpen(true)} style={{
            background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 5,
            padding: '3px 10px', fontFamily: 'var(--mono)', fontSize: 10, color: '#444',
            cursor: 'pointer', display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span>⌘K</span><span style={{ color: '#333' }}>navigate</span>
          </button>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#333' }}>
            visitor: <span style={{ color: '#555' }}>{visitorType}</span>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {!isDock && (
          <Sidebar active={section} onNav={navTo} navStyle={tweaks.nav} />
        )}
        {/* Content area */}
        <div style={{
          flex: 1, overflow: 'hidden', position: 'relative',
          paddingBottom: isDock ? 80 : 0,
        }}>
          {sectionMap[section] || sectionMap.home}
        </div>
      </div>

      {isDock && <Sidebar active={section} onNav={navTo} navStyle="dock" />}

      {/* Command palette */}
      {cmdOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9000,
          background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'flex-start',
          justifyContent: 'center', paddingTop: '18vh',
          backdropFilter: 'blur(4px)',
        }} onClick={() => setCmdOpen(false)}>
          <div onClick={e => e.stopPropagation()} style={{
            background: 'var(--bg3)', border: '1px solid var(--border2)',
            borderRadius: 14, width: 480, overflow: 'hidden',
            boxShadow: '0 24px 80px rgba(0,0,0,0.9)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: '#444' }}>⌘</span>
              <input
                autoFocus
                value={cmdQ}
                onChange={e => setCmdQ(e.target.value)}
                placeholder="Navigate to..."
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  fontFamily: 'var(--sans)', fontSize: 15, color: 'var(--text)',
                }}
              />
              <kbd style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#333', border: '1px solid #333', borderRadius: 4, padding: '2px 6px' }}>ESC</kbd>
            </div>
            <div style={{ maxHeight: 320, overflowY: 'auto' }}>
              {filteredCmd.map(item => (
                <div key={item.id} onClick={() => navTo(item.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '12px 18px', cursor: 'pointer', transition: 'background 0.1s',
                  background: section === item.id ? 'var(--accent-dim)' : 'transparent',
                }}
                onMouseEnter={e => e.currentTarget.style.background = section === item.id ? 'var(--accent-dim)' : 'var(--bg4)'}
                onMouseLeave={e => e.currentTarget.style.background = section === item.id ? 'var(--accent-dim)' : 'transparent'}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 14, color: section === item.id ? 'var(--accent)' : '#555', width: 20 }}>{item.icon}</span>
                  <span style={{ fontFamily: 'var(--sans)', fontSize: 14, color: section === item.id ? 'var(--accent)' : 'var(--text)' }}>{item.label}</span>
                  {section === item.id && <span style={{ marginLeft: 'auto', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--accent)' }}>current</span>}
                </div>
              ))}
            </div>
            <div style={{ padding: '10px 18px', borderTop: '1px solid var(--border)', fontFamily: 'var(--mono)', fontSize: 10, color: '#333', display: 'flex', gap: 16 }}>
              <span>↵ navigate</span><span>ESC close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Mount
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));

// Make SectionHeader globally available (used by all section components)
window.SectionHeader = SectionHeader;
