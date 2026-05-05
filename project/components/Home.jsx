
function HomeSection({ landing, visitorType, onVisitorChange }) {
  const { useState, useEffect, useRef } = React;
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState(0); // 0=typing, 1=done
  const [showContent, setShowContent] = useState(landing !== 'boot');
  const [time, setTime] = useState(new Date());

  const lines = {
    recruiter: "I build production-ready systems — full-stack, cloud-native, AI-integrated. Ready to lead and deliver.",
    developer: "Let's talk system design, architecture trade-offs, and AI-powered backends. Always learning.",
    founder:   "I turn complex ideas into scalable products. From 0→1 and beyond, with a team or solo.",
  };
  const tagline = lines[visitorType] || lines.recruiter;

  useEffect(() => {
    setShowContent(landing !== 'boot' || window.__boot_done);
    if (landing === 'boot') {
      const interval = setInterval(() => {
        if (window.__boot_done) { setShowContent(true); clearInterval(interval); }
      }, 200);
      return () => clearInterval(interval);
    }
  }, [landing]);

  useEffect(() => {
    if (!showContent) return;
    let i = 0;
    setTyped('');
    setPhase(0);
    const interval = setInterval(() => {
      i++;
      setTyped(tagline.slice(0, i));
      if (i >= tagline.length) { setPhase(1); clearInterval(interval); }
    }, 22);
    return () => clearInterval(interval);
  }, [showContent, visitorType]);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const hour = time.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const stats = [
    { label: 'Years exp', val: '3+' },
    { label: 'Team size led', val: '10–15' },
    { label: 'Projects shipped', val: '20+' },
    { label: 'AI systems built', val: '∞' },
  ];

  if (!showContent) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ fontFamily: 'var(--mono)', color: '#333', fontSize: 13 }}>booting system...</div>
    </div>
  );

  if (landing === 'dashboard') {
    return (
      <div style={{ padding: '40px 60px', height: '100%', overflowY: 'auto' }}>
        <div style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontSize: 11, marginBottom: 8, letterSpacing: '0.08em' }}>DASHBOARD — {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        <h1 style={{ fontFamily: 'var(--sans)', fontSize: 48, fontWeight: 700, color: 'var(--text)', lineHeight: 1.1, marginBottom: 8 }}>Mohit</h1>
        <div style={{ color: '#666', fontFamily: 'var(--mono)', fontSize: 12, marginBottom: 40 }}>Full Stack Developer · Project Lead · AI Systems Builder</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 40 }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 28, fontWeight: 600, color: 'var(--accent)', marginBottom: 4 }}>{s.val}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#555', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
            </div>
          ))}
        </div>
        <VisitorSelector visitorType={visitorType} onVisitorChange={onVisitorChange} />
        <div style={{ marginTop: 24, fontFamily: 'var(--sans)', fontSize: 18, color: 'var(--text-dim)', maxWidth: 600, lineHeight: 1.6 }}>{tagline}</div>
      </div>
    );
  }

  if (landing === 'ambient') {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: -200, right: -200, width: 600, height: 600,
          borderRadius: '50%', background: 'var(--accent-glow)', filter: 'blur(120px)', pointerEvents: 'none',
        }} />
        <div style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontSize: 11, marginBottom: 24, letterSpacing: '0.1em' }}>{greeting.toUpperCase()} — {time.toLocaleTimeString('en-US', { hour12: false })}</div>
        <h1 style={{ fontFamily: 'var(--sans)', fontSize: 72, fontWeight: 700, lineHeight: 1, marginBottom: 16, letterSpacing: '-0.02em' }}>
          I'm <span style={{ color: 'var(--accent)' }}>Mohit.</span>
        </h1>
        <div style={{ fontFamily: 'var(--sans)', fontSize: 22, color: '#666', marginBottom: 48, lineHeight: 1.5, maxWidth: 600 }}>
          Full Stack Developer · Project Lead · AI Systems Builder
        </div>
        <VisitorSelector visitorType={visitorType} onVisitorChange={onVisitorChange} />
        <div style={{ marginTop: 32, fontFamily: 'var(--sans)', fontSize: 18, color: 'var(--text-dim)', maxWidth: 560, lineHeight: 1.6, minHeight: 56 }}>
          {typed}<span style={{ opacity: phase === 1 ? 0 : 1, color: 'var(--accent)' }}>|</span>
        </div>
      </div>
    );
  }

  // Default: boot/terminal style
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 80px', position: 'relative' }}>
      <div style={{ fontFamily: 'var(--mono)', color: '#333', fontSize: 12, marginBottom: 32 }}>
        <span style={{ color: 'var(--accent)' }}>mohit@portfolio-os</span>
        <span style={{ color: '#444' }}>:</span>
        <span style={{ color: '#5555ff' }}>~</span>
        <span style={{ color: '#444' }}>$</span>
        <span style={{ color: '#555' }}> whoami</span>
      </div>
      <h1 style={{
        fontFamily: 'var(--sans)', fontSize: 80, fontWeight: 700, lineHeight: 1,
        letterSpacing: '-0.03em', marginBottom: 12, color: 'var(--text)',
      }}>
        Mohit
      </h1>
      <div style={{ fontFamily: 'var(--mono)', color: 'var(--accent)', fontSize: 14, marginBottom: 16, letterSpacing: '0.05em' }}>
        Full Stack Developer · Project Lead · AI Systems Builder
      </div>
      <div style={{ fontFamily: 'var(--mono)', color: '#444', fontSize: 11, marginBottom: 48, display: 'flex', gap: 24 }}>
        <span>3+ years</span>
        <span>India</span>
        <span>Team lead (10–15)</span>
        <span style={{ color: 'var(--accent)' }}>● available</span>
      </div>
      <VisitorSelector visitorType={visitorType} onVisitorChange={onVisitorChange} />
      <div style={{ marginTop: 32, fontFamily: 'var(--mono)', fontSize: 14, color: '#777', maxWidth: 580, lineHeight: 1.7, minHeight: 52 }}>
        <span style={{ color: '#444' }}>// </span>{typed}
        <span style={{ opacity: phase === 1 ? 0 : 1, color: 'var(--accent)', animation: 'blink 1s infinite' }}>█</span>
      </div>
    </div>
  );
}

function VisitorSelector({ visitorType, onVisitorChange }) {
  const types = [
    { id: 'recruiter', label: 'Recruiter', icon: '◈' },
    { id: 'developer', label: 'Developer', icon: '◎' },
    { id: 'founder',   label: 'Founder',   icon: '◇' },
  ];
  return (
    <div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444', marginBottom: 8, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        I am a:
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {types.map(t => (
          <button key={t.id} onClick={() => onVisitorChange(t.id)} style={{
            padding: '6px 16px', borderRadius: 6, border: '1px solid',
            borderColor: visitorType === t.id ? 'var(--accent)' : 'var(--border2)',
            background: visitorType === t.id ? 'var(--accent-dim)' : 'transparent',
            color: visitorType === t.id ? 'var(--accent)' : '#555',
            fontFamily: 'var(--mono)', fontSize: 11, cursor: 'pointer', transition: 'all 0.15s',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { HomeSection });
