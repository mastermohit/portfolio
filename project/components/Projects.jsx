
function ProjectsSection() {
  const { useState } = React;
  const [active, setActive] = useState(null);

  const projects = [
    {
      id: 'e360',
      name: 'E360 Mart',
      type: 'E-Commerce Platform',
      status: 'Shipped',
      stack: ['React.js', 'Django REST', 'MySQL', 'AWS S3', 'React Native'],
      description: 'Full-scale e-commerce system with vendor management, admin dashboard, and mobile integration.',
      features: ['Vendor panel — product & order management', 'Admin system — categories, subscriptions, users', 'Multilingual support', 'Multiple payment integrations', 'AWS S3 image pipeline'],
      architecture: [
        { layer: 'Frontend', detail: 'React.js SPA + React Native mobile app, shared Redux store' },
        { layer: 'API Layer', detail: 'Django REST Framework — vendor, admin, and customer APIs' },
        { layer: 'Database', detail: 'MySQL — normalized schema for products, orders, vendors' },
        { layer: 'Storage', detail: 'AWS S3 for all media, CloudFront CDN for delivery' },
        { layer: 'Comms', detail: 'SendGrid for transactional email, Google Maps for delivery' },
      ],
      decisions: 'Chose DRF for rapid API development and Django ORM for complex relational data. MySQL over Postgres for team familiarity.',
      tradeoffs: 'Monolithic backend — faster delivery at the cost of scalability. Would split vendor/admin/customer APIs into microservices at scale.',
      outcomes: 'Full production deployment. Multi-vendor marketplace with thousands of SKUs. Mobile app integrated.',
    },
    {
      id: 'nearshul',
      name: 'Nearshul',
      type: 'Real Estate Discovery',
      status: 'Shipped',
      stack: ['React.js', 'Node.js', 'Google Maps API'],
      description: 'Real estate discovery platform with advanced filtering and map-based search.',
      features: ['Google Maps with custom overlays', 'Advanced filters (location, price, size, amenities)', 'Wishlist & recent search tracking', 'Performance-optimized property search'],
      architecture: [
        { layer: 'Frontend', detail: 'React.js with Google Maps SDK, complex filter state via Context' },
        { layer: 'API Layer', detail: 'Node.js / Express REST APIs — search, filter, auth' },
        { layer: 'Maps Layer', detail: 'Google Maps API with custom polygon overlays and clustering' },
        { layer: 'Search', detail: 'Indexed property search with geo-based radius queries' },
      ],
      decisions: 'Chose Google Maps over Mapbox for reliability and better Indian coverage. Client-side filter state for instant UX.',
      tradeoffs: 'Heavy client-side computation for map interactions — fine at current scale, would offload to spatial DB (PostGIS) at larger scale.',
      outcomes: 'Live platform serving property buyers with complex geo-based search. Sub-200ms filter response time.',
    },
    {
      id: 'klassbook',
      name: 'Klassbook',
      type: 'Virtual Learning Platform',
      status: 'Shipped',
      stack: ['React.js', 'Node.js / APIs', 'PostgreSQL', 'AWS'],
      description: 'Interactive learning platform for early education — teachers, students, content sharing.',
      features: ['Category-based learning modules', 'Event system for school-like structure', 'Teacher & student communities', 'Blog / content publishing', 'Marketplace for learning resources'],
      architecture: [
        { layer: 'Frontend', detail: 'React.js with role-based UIs (student/teacher/admin)' },
        { layer: 'Backend', detail: 'Node.js APIs — user management, content, events, marketplace' },
        { layer: 'Database', detail: 'PostgreSQL — content hierarchy, user relationships, events' },
        { layer: 'Content', detail: 'Rich text editor, media uploads, S3 storage' },
      ],
      decisions: 'Multi-role system handled via RBAC middleware. PostgreSQL chosen for complex content relationships.',
      tradeoffs: 'Early single-service architecture — works at current scale. Event system would benefit from async queue at higher load.',
      outcomes: 'Live platform with teacher-student community. Content marketplace generating revenue for educators.',
    },
    {
      id: 'houseml',
      name: 'House Price Predictor',
      type: 'ML System',
      status: 'In Progress',
      stack: ['Scikit-learn', 'XGBoost', 'Pandas', 'FastAPI', 'Python'],
      description: 'ML system to predict house prices with confidence intervals, served via API.',
      features: ['XGBoost regression model', 'Pandas data pipeline', 'FastAPI prediction endpoint', 'Confidence interval output', 'Feature importance insights'],
      architecture: [
        { layer: 'Data Layer', detail: 'Pandas pipeline — cleaning, feature engineering, encoding' },
        { layer: 'Model', detail: 'XGBoost regressor + Scikit-learn pipeline for reproducibility' },
        { layer: 'API', detail: 'FastAPI endpoint — accepts property features, returns price + CI' },
        { layer: 'Output', detail: 'Predicted price, confidence interval, top feature influences' },
      ],
      decisions: 'XGBoost for structured tabular data — outperforms linear models on housing data. FastAPI for async, typed, auto-documented API.',
      tradeoffs: 'Model retraining is manual — would add MLflow and automated retraining pipeline in production.',
      outcomes: 'Working API with meaningful confidence intervals. Foundation for production ML deployment learning.',
    },
  ];

  const activeProject = projects.find(p => p.id === active);

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Project list */}
      <div style={{
        width: active ? 280 : '100%', minWidth: active ? 280 : 'auto',
        borderRight: active ? '1px solid var(--border)' : 'none',
        padding: '48px 0 48px 60px', overflowY: 'auto', transition: 'width 0.2s',
        paddingRight: active ? 0 : 60,
      }}>
        {!active && <SectionHeader label="PROJECTS" title="Shipped Systems" />}
        {active && <div style={{ paddingRight: 24 }}><SectionHeader label="PROJECTS" title="Shipped Systems" /></div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingRight: active ? 24 : 0 }}>
          {projects.map(p => (
            <div key={p.id} onClick={() => setActive(active === p.id ? null : p.id)} style={{
              background: active === p.id ? 'var(--accent-dim)' : 'var(--bg3)',
              border: '1px solid',
              borderColor: active === p.id ? 'var(--accent)' : 'var(--border)',
              borderRadius: 10, padding: '20px 24px', cursor: 'pointer',
              transition: 'all 0.15s',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <div style={{ fontFamily: 'var(--sans)', fontSize: active ? 14 : 16, fontWeight: 600, color: 'var(--text)' }}>{p.name}</div>
                <span style={{
                  fontFamily: 'var(--mono)', fontSize: 9, padding: '2px 8px',
                  borderRadius: 4, background: p.status === 'Shipped' ? 'rgba(0,255,136,0.1)' : 'rgba(255,204,0,0.1)',
                  color: p.status === 'Shipped' ? 'var(--accent)' : '#ffcc00',
                  border: '1px solid', borderColor: p.status === 'Shipped' ? 'rgba(0,255,136,0.3)' : 'rgba(255,204,0,0.3)',
                }}>{p.status}</span>
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#555', marginBottom: 8 }}>{p.type}</div>
              {!active && <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.5, marginBottom: 12 }}>{p.description}</div>}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {p.stack.slice(0, active ? 3 : 5).map(t => (
                  <span key={t} style={{ fontFamily: 'var(--mono)', fontSize: 10, padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 3, color: '#666' }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project detail */}
      {activeProject && (
        <div style={{ flex: 1, padding: '48px 48px', overflowY: 'auto' }}>
          <button onClick={() => setActive(null)} style={{
            background: 'none', border: 'none', color: '#555', cursor: 'pointer',
            fontFamily: 'var(--mono)', fontSize: 11, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 6,
          }}>← close</button>

          <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', letterSpacing: '0.08em', marginBottom: 8 }}>PROJECT DEEP DIVE</div>
          <h2 style={{ fontFamily: 'var(--sans)', fontSize: 28, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{activeProject.name}</h2>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#555', marginBottom: 24 }}>{activeProject.type}</div>
          <p style={{ fontFamily: 'var(--sans)', fontSize: 14, color: '#777', lineHeight: 1.7, marginBottom: 32 }}>{activeProject.description}</p>

          {/* Architecture */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#444', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Architecture</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {activeProject.architecture.map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: 0, background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
                  <div style={{ padding: '10px 14px', background: 'var(--bg4)', borderRight: '1px solid var(--border)', fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', minWidth: 100 }}>{a.layer}</div>
                  <div style={{ padding: '10px 16px', fontFamily: 'var(--sans)', fontSize: 13, color: '#777', display: 'flex', alignItems: 'center' }}>{a.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Decisions & Trade-offs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
            {[
              { label: 'Tech Decisions', text: activeProject.decisions, color: 'var(--accent2)' },
              { label: 'Trade-offs', text: activeProject.tradeoffs, color: '#ffcc00' },
            ].map(block => (
              <div key={block.label} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, padding: '18px 20px' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: block.color, letterSpacing: '0.06em', marginBottom: 8 }}>{block.label.toUpperCase()}</div>
                <div style={{ fontFamily: 'var(--sans)', fontSize: 13, color: '#666', lineHeight: 1.6 }}>{block.text}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)', borderRadius: 8, padding: '18px 20px' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--accent)', marginBottom: 8, letterSpacing: '0.06em' }}>OUTCOMES</div>
            <div style={{ fontFamily: 'var(--sans)', fontSize: 14, color: '#888', lineHeight: 1.6 }}>{activeProject.outcomes}</div>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { ProjectsSection });
