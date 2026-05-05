
function ContactSection() {
  const [copied, setCopied] = React.useState('');

  const contacts = [
    { label: 'Email', value: 'mohit@portfolioos.dev', icon: '◎', action: 'copy' },
    { label: 'GitHub', value: 'github.com/mohit', icon: '◈', action: 'open' },
    { label: 'LinkedIn', value: 'linkedin.com/in/mohit', icon: '◇', action: 'open' },
    { label: 'Twitter / X', value: '@mohit_dev', icon: '◉', action: 'copy' },
  ];

  const copy = (val, label) => {
    navigator.clipboard.writeText(val).catch(() => {});
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div style={{ padding: '48px 60px', overflowY: 'auto', height: '100%' }}>
      <SectionHeader label="CONTACT" title="Let's Connect" />
      <div style={{ fontFamily: 'var(--sans)', color: '#555', fontSize: 15, marginBottom: 48, maxWidth: 500, lineHeight: 1.7 }}>
        Building something interesting? Need a systems architect who can also ship? Let's talk.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 500, marginBottom: 48 }}>
        {contacts.map(c => (
          <div key={c.label} onClick={() => copy(c.value, c.label)} style={{
            background: 'var(--bg3)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '18px 24px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 16, transition: 'border-color 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border2)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div style={{ fontFamily: 'var(--mono)', fontSize: 18, color: 'var(--accent)', width: 24 }}>{c.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: '#444', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>{c.label}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: '#888' }}>{c.value}</div>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: copied === c.label ? 'var(--accent)' : '#333', transition: 'color 0.2s' }}>
              {copied === c.label ? 'copied ✓' : 'click to copy'}
            </div>
          </div>
        ))}
      </div>

      {/* Status */}
      <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px 28px', maxWidth: 500 }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444', letterSpacing: '0.08em', marginBottom: 16 }}>CURRENT STATUS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { label: 'Availability', val: 'Open to the right opportunity', color: 'var(--accent)' },
            { label: 'Location', val: 'India · Remote preferred', color: 'var(--text-dim)' },
            { label: 'Timezone', val: 'IST (UTC+5:30)', color: 'var(--text-dim)' },
            { label: 'Interested in', val: 'AI systems · SaaS · Architect roles', color: 'var(--text-dim)' },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', gap: 16, alignItems: 'baseline' }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444', minWidth: 110 }}>{row.label}</div>
              <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: row.color }}>{row.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ContactSection });
