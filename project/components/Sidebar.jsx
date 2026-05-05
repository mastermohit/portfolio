
const NAV_ITEMS = [
  { id: 'home',     icon: '⬡', label: 'Home' },
  { id: 'about',    icon: '◈', label: 'About' },
  { id: 'skills',   icon: '◎', label: 'Skills' },
  { id: 'projects', icon: '▦', label: 'Projects' },
  { id: 'timeline', icon: '◫', label: 'Timeline' },
  { id: 'chat',     icon: '◌', label: 'AI Chat' },
  { id: 'ideas',    icon: '◇', label: 'Ideas' },
  { id: 'agents',   icon: '◈', label: 'Agents' },
  { id: 'memory',   icon: '▣', label: 'Memory' },
  { id: 'contact',  icon: '◉', label: 'Contact' },
];

function Sidebar({ active, onNav, navStyle }) {
  const { useState, useEffect } = React;
  const [time, setTime] = useState(new Date());
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = d => d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

  if (navStyle === 'dock') {
    return (
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', justifyContent: 'center', padding: '0 0 20px',
        pointerEvents: 'none',
      }}>
        <div style={{
          display: 'flex', gap: 4, background: 'rgba(13,13,13,0.92)',
          backdropFilter: 'blur(20px)', border: '1px solid #222',
          borderRadius: 16, padding: '8px 12px', pointerEvents: 'all',
          boxShadow: '0 8px 40px rgba(0,0,0,0.8)',
        }}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => onNav(item.id)} title={item.label} style={{
              width: 44, height: 44, borderRadius: 10, border: 'none', cursor: 'pointer',
              background: active === item.id ? 'var(--accent-dim)' : 'transparent',
              color: active === item.id ? 'var(--accent)' : '#555',
              fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s', fontFamily: 'var(--mono)',
            }}>
              {item.icon}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      width: collapsed ? 56 : 220, minWidth: collapsed ? 56 : 220,
      background: 'var(--bg2)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', height: '100%',
      transition: 'width 0.2s, min-width 0.2s', overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '20px 0' : '20px 20px 16px',
        display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: '1px solid var(--border)',
        justifyContent: collapsed ? 'center' : 'space-between',
      }}>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--accent)', letterSpacing: '0.08em' }}>PORTFOLIO</div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 17, fontWeight: 700, color: 'var(--text)', lineHeight: 1.1 }}>OS</div>
          </div>
        )}
        {collapsed && <div style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--accent)' }}>◈</div>}
        <button onClick={() => setCollapsed(!collapsed)} style={{
          background: 'none', border: 'none', color: '#444', cursor: 'pointer',
          fontSize: 14, lineHeight: 1, padding: 4,
        }}>
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }}>
        {NAV_ITEMS.map(item => {
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => onNav(item.id)} style={{
              width: '100%', padding: collapsed ? '10px 0' : '10px 20px',
              display: 'flex', alignItems: 'center', gap: 12, border: 'none',
              background: isActive ? 'var(--accent-dim)' : 'transparent',
              color: isActive ? 'var(--accent)' : '#666',
              cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left',
              borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}
            onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = '#111'; e.currentTarget.style.color = '#aaa'; } }}
            onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#666'; } }}
            >
              <span style={{ fontSize: 16, fontFamily: 'var(--mono)', minWidth: 16, textAlign: 'center' }}>{item.icon}</span>
              {!collapsed && <span style={{ fontFamily: 'var(--sans)', fontSize: 13, fontWeight: isActive ? 500 : 400 }}>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Status bar */}
      {!collapsed && (
        <div style={{
          padding: '12px 20px', borderTop: '1px solid var(--border)',
          fontFamily: 'var(--mono)', fontSize: 10, color: '#444', lineHeight: 1.8,
        }}>
          <div style={{ color: 'var(--accent)' }}>{fmt(time)}</div>
          <div>India · UTC+5:30</div>
          <div style={{ color: '#2a2a2a', marginTop: 4 }}>v2.0.26</div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Sidebar, NAV_ITEMS });
