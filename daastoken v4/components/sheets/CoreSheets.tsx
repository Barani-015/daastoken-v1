'use client';

import { FormEvent, useState } from 'react';
import TiltCard from '../TiltCard';

interface CoreSheetProps {
  onNav: (name: string) => void;
}

const ABOUT_PILLARS = [
  {
    idx: '01',
    title: 'What We Do',
    desc: 'End-to-end engineering across data pipelines, cloud infrastructure, cybersecurity, and practical enterprise AI.',
    tags: ['Data Lakehouse', 'Zero-Trust Cloud', 'Applied AI'],
  },
  {
    idx: '02',
    title: 'How We Work',
    desc: 'We start from measurable business outcomes, ship in focused 2-week production slices, and embed with your engineering teams.',
    tags: ['Production Slices', 'Co-Engineering', 'Observable SLAs'],
  },
  {
    idx: '03',
    title: 'What We Value',
    desc: 'Security by design, transparent architecture decisions, and resilient systems built to scale without brittle lock-in.',
    tags: ['Security First', 'Open Standards', 'Long-Term Scale'],
  },
];

const SERVICES_DATA = [
  {
    id: 'data',
    label: 'Data Engineering',
    title: 'Data Pipelines, Warehousing & Real-Time Analytics',
    desc: 'Turn fragmented operational databases into unified, governed, sub-minute analytical platforms.',
    specs: ['Streaming CDC & Lakehouse', 'Automated Data Quality Gates', 'Sub-second BI & Query Acceleration', 'Cost-Optimized Storage Tiering'],
    metric: '11 min',
    metricLabel: 'Avg. reporting cycle',
  },
  {
    id: 'cloud',
    label: 'Cloud Architecture',
    title: 'Resilient Multi-Region Cloud & Kubernetes Platforms',
    desc: 'Modernize legacy workloads into automated, self-healing infrastructure with deterministic deployments.',
    specs: ['Terraform Infrastructure-as-Code', 'Multi-Region Active-Active Mesh', 'FinOps & Autoscaling Profiles', 'Zero-Downtime Cutovers'],
    metric: '99.99%',
    metricLabel: 'Production uptime SLA',
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    title: 'Zero-Trust Hardening & Continuous Compliance',
    desc: 'Embed automated security gates, identity posture, and continuous threat telemetry into every release.',
    specs: ['SOC 2 & ISO 27001 Readiness', 'Policy-as-Code CI/CD Gates', 'Shadow-API & Drift Detection', 'Encrypted Tenant Isolation'],
    metric: '6 wks',
    metricLabel: 'Audit readiness window',
  },
  {
    id: 'ai',
    label: 'Applied AI',
    title: 'Grounded Enterprise AI & Workflow Automation',
    desc: 'Deploy citation-backed RAG assistants, predictive maintenance, and automated decision pipelines safely.',
    specs: ['Private VPC Model Hosting', 'Citation-Backed RAG Engines', 'Predictive Anomaly Forecasting', 'Human-in-the-Loop Guardrails'],
    metric: '3.4×',
    metricLabel: 'Operational throughput',
  },
];

const PRODUCTS_DATA = [
  {
    badge: 'DATA CORE',
    title: 'Daastoken Data Platform',
    desc: 'Ingest, normalize, and govern scattered enterprise sources into one trusted real-time view with full lineage.',
    highlights: ['120+ Native Connectors', 'Real-time Schema Drift Alerts', 'Row-Level Access Control'],
    stat: '42K/s',
    statLabel: 'Events ingested per second',
  },
  {
    badge: 'SEC OPS',
    title: 'Daastoken Security Toolkit',
    desc: 'Continuously scan cloud posture, API surfaces, and runtime permissions while routing prioritized fixes to engineers.',
    highlights: ['Automated Posture Scoring', 'Zero-Trust Identity Graph', 'One-Click Compliance Reports'],
    stat: '0',
    statLabel: 'Unpatched critical exposures',
  },
  {
    badge: 'ENTERPRISE AI',
    title: 'Daastoken AI Assistant',
    desc: 'Answer complex operational and engineering questions from your own verified knowledge base with inline citations.',
    highlights: ['Zero External Training', 'Deterministic Source Citations', 'Role-Aware Document Access'],
    stat: '94%',
    statLabel: 'First-query resolution rate',
  },
];

const INDUSTRIES_DATA = [
  {
    name: 'Finance & FinTech',
    accent: '#22e58b',
    desc: 'Auditable ledgers, intraday liquidity analytics, and fraud-resilient payment infrastructure.',
    outcomes: ['Sub-20ms risk scoring', 'Immutable compliance trails'],
  },
  {
    name: 'Healthcare & BioTech',
    accent: '#10d5f0',
    desc: 'HIPAA-aligned clinical telemetry pipelines, tenant-isolated research clouds, and encrypted EHR workflows.',
    outcomes: ['Zero-trust PHI isolation', '3.4× faster clinical ETL'],
  },
  {
    name: 'Smart Manufacturing',
    accent: '#ff8a2a',
    desc: 'Edge-to-cloud sensor fusion, predictive equipment maintenance, and real-time plant floor visibility.',
    outcomes: ['72-hr early fault alerts', '-41% unplanned downtime'],
  },
  {
    name: 'Global Retail',
    accent: '#b45cff',
    desc: 'High-concurrency checkout platforms, dynamic inventory forecasting, and unified customer intelligence.',
    outcomes: ['Peak holiday resilience', '+29% checkout conversion'],
  },
];

export function AboutSheet({ onNav }: CoreSheetProps) {
  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">About Us</span>
        <h1>About Daastoken</h1>
        <p>A technology partner building intelligent, secure, and scalable digital solutions for modern enterprises.</p>
        <div className="core-actions">
          <button type="button" className="cta" onClick={() => onNav('Contact')}>Talk to us →</button>
          <button type="button" className="btn-outline" onClick={() => onNav('Testimonials')}>Client Stories</button>
        </div>
      </div>

      <div className="neon-stats-bar">
        <div><strong>99.98%</strong><span>Production Reliability</span></div>
        <div><strong>4.9 / 5</strong><span>Enterprise Rating</span></div>
        <div><strong>40+</strong><span>Systems Modernized</span></div>
        <div><strong>24/7</strong><span>Security Telemetry</span></div>
      </div>

      <div className="cards core-cards-3">
        {ABOUT_PILLARS.map((p) => (
          <TiltCard key={p.idx} className="card neon-card" accent="#a855f7">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="neon-tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

export function ServicesSheet({ onNav }: CoreSheetProps) {
  const [activeId, setActiveId] = useState(SERVICES_DATA[0].id);
  const current = SERVICES_DATA.find((s) => s.id === activeId) || SERVICES_DATA[0];

  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">Capabilities</span>
        <h1>Our Services</h1>
        <p>End-to-end technology services to build, secure, and scale your business across data, cloud, security, and AI.</p>
        <div className="core-actions">
          <button type="button" className="cta" onClick={() => onNav('Contact')}>Scope a Project →</button>
          <button type="button" className="btn-outline" onClick={() => onNav('Products')}>View Products</button>
        </div>
      </div>

      <div className="svc-explorer">
        <div className="svc-tabs" role="tablist" aria-label="Service capabilities">
          {SERVICES_DATA.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === activeId}
              className={`svc-tab ${s.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(s.id)}
            >
              <strong>{s.label}</strong>
            </button>
          ))}
        </div>

        <TiltCard className="svc-panel neon-card" accent="#22a7ff">
          <div className="svc-panel-main">
            <div>
              <span className="neon-idx">{current.label.toUpperCase()}</span>
              <h3>{current.title}</h3>
              <p>{current.desc}</p>
              <div className="svc-specs">
                {current.specs.map((sp) => (
                  <div key={sp} className="svc-spec">✦ {sp}</div>
                ))}
              </div>
            </div>
            <div className="svc-metric-box">
              <div className="svc-metric-val">{current.metric}</div>
              <div className="svc-metric-lbl">{current.metricLabel}</div>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}

export function ProductsSheet({ onNav }: CoreSheetProps) {
  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">Software Suite</span>
        <h1>Our Products</h1>
        <p>Purpose-built digital products engineered to solve complex data, security, and enterprise AI challenges.</p>
        <div className="core-actions">
          <button type="button" className="cta" onClick={() => onNav('Contact')}>Request a Demo →</button>
          <button type="button" className="btn-outline" onClick={() => onNav('FAQ')}>Product FAQ</button>
        </div>
      </div>

      <div className="cards core-cards-3">
        {PRODUCTS_DATA.map((prod) => (
          <TiltCard key={prod.title} className="card neon-card" accent="#ff8a2a">
            <div className="prod-top">
              <span className="neon-idx" style={{ color: '#ff8a2a' }}>{prod.badge}</span>
              <span className="prod-stat">{prod.stat}</span>
            </div>
            <h3>{prod.title}</h3>
            <p>{prod.desc}</p>
            <ul className="prod-list">
              {prod.highlights.map((h) => <li key={h}>→ {h}</li>)}
            </ul>
            <div className="prod-foot">{prod.statLabel}</div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

export function IndustriesSheet({ onNav }: CoreSheetProps) {
  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">Domain Focus</span>
        <h1>Industries We Serve</h1>
        <p>Delivering domain-focused architectures where compliance, latency, and operational scale are non-negotiable.</p>
        <div className="core-actions">
          <button type="button" className="cta" onClick={() => onNav('Testimonials')}>See Client Results →</button>
          <button type="button" className="btn-outline" onClick={() => onNav('Partnerships')}>Partner Ecosystem</button>
        </div>
      </div>

      <div className="ind-grid">
        {INDUSTRIES_DATA.map((ind) => (
          <TiltCard key={ind.name} className="card neon-card" accent={ind.accent}>
            <h3>{ind.name}</h3>
            <p>{ind.desc}</p>
            <div className="neon-tags">
              {ind.outcomes.map((o) => <span key={o}>{o}</span>)}
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

export function ContactSheet({ onNav }: CoreSheetProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Architecture & Engineering');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setErr('Please fill in your name, a valid email, and a short message.');
      return;
    }
    setErr('');
    setSent(true);
  };

  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">Connect</span>
        <h1>Get in Touch</h1>
        <p>Let&apos;s turn your ideas into impactful, real-world solutions. Reach our architects directly.</p>
      </div>

      <div className="contact-split">
        <TiltCard className="card neon-card" accent="#ff3fb4">
          {sent ? (
            <div className="contact-sent">
              <span className="neon-idx" style={{ color: '#22e58b' }}>MESSAGE RECEIVED</span>
              <h3 style={{ marginTop: 10 }}>Thank you, {name}</h3>
              <p style={{ marginTop: 8 }}>
                Our <strong>{topic}</strong> team has logged your inquiry for <strong>{email}</strong> and will respond within 1 business day.
              </p>
              <button
                type="button"
                className="btn-outline"
                style={{ marginTop: 20 }}
                onClick={() => {
                  setSent(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <div className="form-row-2">
                <input
                  placeholder="Your name"
                  aria-label="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="email"
                  placeholder="Work email"
                  aria-label="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <select aria-label="Inquiry Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="Architecture & Engineering">Architecture &amp; Engineering</option>
                <option value="Product Demo">Product Demo (Data / Security / AI)</option>
                <option value="Strategic Partnership">Strategic Partnership</option>
                <option value="Security & Compliance">Security &amp; Compliance</option>
              </select>
              <textarea
                rows={4}
                placeholder="Tell us about your project, timeline, or goals..."
                aria-label="Your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              {err && <p style={{ color: '#ff6b8b', fontSize: 13.5 }}>{err}</p>}
              <button type="submit" className="cta" style={{ marginTop: 4, width: 'fit-content' }}>
                Send message →
              </button>
            </form>
          )}
        </TiltCard>

        <div className="contact-aside">
          <TiltCard className="card neon-card" accent="#a855f7">
            <span className="neon-idx">RESPONSE SLA</span>
            <h3>Within 1 Business Day</h3>
            <p>Direct access to principal engineers—no automated sales loops.</p>
          </TiltCard>
          <TiltCard className="card neon-card" accent="#22a7ff">
            <span className="neon-idx">EXPLORE MORE</span>
            <h3>Need Quick Answers?</h3>
            <p>Browse our architecture FAQ or apply to join the Daastoken partner ecosystem.</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
              <button type="button" className="btn-outline" onClick={() => onNav('FAQ')}>View FAQ</button>
              <button type="button" className="btn-outline" onClick={() => onNav('Partnerships')}>Partnerships</button>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}
