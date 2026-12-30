'use client';

import { FormEvent, useState } from 'react';
import TiltCard from '../TiltCard';

interface Props {
  onNav: (name: string) => void;
}

const PARTNERS = [
  { name: 'AetherCloud', icon: 'M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z' },
  { name: 'VanguardSec', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
  { name: 'NexaData', icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
  { name: 'KinetixAI', icon: 'M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4' },
  { name: 'StratosDB', icon: 'M21 5c0 1.66-4.03 3-9 3S3 6.66 3 5s4.03-3 9-3 9 1.34 9 3zM3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5' },
  { name: 'VeritasOps', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { name: 'PulseGrid', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
  { name: 'HeliosCompute', icon: 'M4 4h16v16H4zM9 9h6v6H9z' },
];

const CATEGORIES = [
  {
    id: 'tech',
    num: '01',
    title: 'Technology Partners',
    short: 'Native product integrations, shared telemetry schemas, and co-engineered AI connectors.',
    heading: 'Co-Engineered Software & AI Ecosystem',
    description:
      'Build bi-directional connectors with Daastoken’s data platform, security toolkit, and AI assistant to eliminate integration friction.',
    capabilities: ['SDK & OpenAPI Webhook Access', 'Shared Telemetry & Event Bus', 'Joint Reference Architectures', 'Certified Marketplace Listing'],
    stack: ['OpenTelemetry', 'gRPC / REST', 'Apache Arrow', 'OAuth 2.1'],
  },
  {
    id: 'cloud',
    num: '02',
    title: 'Cloud & Infrastructure',
    short: 'Multi-region compute, sovereign cloud hosting, and Kubernetes platform alliances.',
    heading: 'Resilient Multi-Cloud & Edge Delivery',
    description:
      'Partner with us to deliver low-latency, compliant infrastructure blueprints across hyperscale and sovereign cloud environments.',
    capabilities: ['Terraform & Helm Blueprints', 'Private VPC Peering & Mesh', 'FinOps & Autoscaling Profiles', '24/7 Joint Escalation Desk'],
    stack: ['Kubernetes', 'Terraform', 'eBPF', 'Multi-Region Mesh'],
  },
  {
    id: 'security',
    num: '03',
    title: 'Security & Compliance',
    short: 'Zero-trust identity, continuous posture auditing, and regulated industry assurance.',
    heading: 'Security-First Enterprise Assurance',
    description:
      'Combine your identity, SIEM, or hardware security modules with Daastoken’s automated policy enforcement to accelerate procurement.',
    capabilities: ['SOC 2 & ISO 27001 Alignment', 'Automated Policy-as-Code Gates', 'Hardware-Backed Key Custody', 'Continuous Threat Telemetry'],
    stack: ['SPIFFE / SPIRE', 'OPA', 'SIEM Connectors', 'Zero-Trust'],
  },
  {
    id: 'si',
    num: '04',
    title: 'System Integrators & Advisory',
    short: 'Global consultancies and domain specialists deploying Daastoken at scale.',
    heading: 'Global Delivery & Transformation Practice',
    description:
      'Equip your consulting and engineering practices with Daastoken accelerators, partner certification tracks, and co-delivery support.',
    capabilities: ['Partner Enablement & Sandboxes', 'Co-Branded Executive Briefings', 'Dedicated Solution Architects', 'Deal Registration & Margin Tiers'],
    stack: ['Enterprise Playbooks', 'Partner Portal', 'Co-Sell Motion', 'SLA Backing'],
  },
];

const BENEFITS = [
  { idx: 'BENEFIT 01', title: 'Co-Engineering & Sandbox Access', body: 'Direct access to Daastoken engineering teams, staging environments, and early API previews.' },
  { idx: 'BENEFIT 02', title: 'Joint Go-To-Market Motion', body: 'Co-authored solution briefs, executive roundtables, and qualified enterprise pipeline sharing.' },
  { idx: 'BENEFIT 03', title: 'Certified Security Alignment', body: 'Pre-vetted security architecture reviews and compliance artifacts that shorten InfoSec sign-off.' },
  { idx: 'BENEFIT 04', title: 'Transparent Commercial Tiers', body: 'Predictable revenue-share, referral incentives, and deal-registration protection.' },
];

const PROCESS = [
  {
    step: 'STEP 01',
    title: 'Discovery & Alignment',
    summary: 'We map overlapping customer use cases, technical fit, and joint commercial goals in a focused 45-minute architecture session.',
    deliverables: ['Mutual NDA & Partner Charter', 'Target Use-Case Definition', 'Executive Sponsor Assignment'],
  },
  {
    step: 'STEP 02',
    title: 'Architecture & Sandbox',
    summary: 'Your engineers receive dedicated Daastoken sandbox credentials, OpenAPI specs, and direct Slack/Teams channel access.',
    deliverables: ['Provisioned Sandbox Tenant', 'Integration Blueprint', 'Security & Data Flow Review'],
  },
  {
    step: 'STEP 03',
    title: 'Co-Build & Certification',
    summary: 'We validate performance, failover, and security controls together before awarding official Daastoken Partner Certification.',
    deliverables: ['Automated Integration Tests', 'Load & Failover Sign-Off', 'Certified Partner Badge'],
  },
  {
    step: 'STEP 04',
    title: 'Joint Launch & Scale',
    summary: 'Go live with co-branded collateral, sales enablement, and ongoing quarterly business reviews to expand joint accounts.',
    deliverables: ['Joint Solution Brief', 'Co-Sell Pipeline Sync', 'Quarterly Roadmap Review'],
  },
];

export default function PartnershipsSheet({ onNav }: Props) {
  const [catIdx, setCatIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('Technology Partner');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeCat = CATEGORIES[catIdx];
  const activeStep = PROCESS[stepIdx];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!org.trim() || !email.includes('@')) {
      setError('Please enter your organization name and a valid work email.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">Ecosystem</span>
        <h1>
          Strategic <span className="grad">Partnerships</span>
        </h1>
        <p>
          Join cloud providers, security innovators, data platforms, and global integrators delivering intelligent enterprise systems on Daastoken.
        </p>
        <div className="core-actions">
          <button type="button" className="cta" onClick={() => onNav('Contact')}>Become a Partner →</button>
          <button type="button" className="btn-outline" onClick={() => onNav('FAQ')}>Partner FAQ</button>
        </div>
      </div>

      <div className="p-logos-grid" style={{ marginBottom: 48 }}>
        {PARTNERS.map((p) => (
          <div key={p.name} className="p-logo-tile">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={p.icon} />
            </svg>
            <span>{p.name}</span>
          </div>
        ))}
      </div>

      <div className="p-explorer" style={{ marginBottom: 48 }}>
        <div className="p-cat-list" role="tablist" aria-label="Partnership categories">
          {CATEGORIES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={catIdx === i}
              className={`p-cat-btn ${catIdx === i ? 'active' : ''}`}
              onClick={() => setCatIdx(i)}
            >
              <span className="p-cat-num">{c.num}</span>
              <strong className="p-cat-title">{c.title}</strong>
              <span className="p-cat-sub">{c.short}</span>
            </button>
          ))}
        </div>

        <TiltCard className="p-cat-detail neon-card" accent="#14bdee">
          <div>
            <h3>{activeCat.heading}</h3>
            <p>{activeCat.description}</p>
            <div className="p-cap-grid">
              {activeCat.capabilities.map((cap) => (
                <div key={cap} className="p-cap-item">✓ &nbsp;{cap}</div>
              ))}
            </div>
          </div>
          <div className="p-stack-row">
            {activeCat.stack.map((tech) => (
              <span key={tech} className="p-stack-chip">{tech}</span>
            ))}
          </div>
        </TiltCard>
      </div>

      <div className="p-benefits" style={{ marginBottom: 48 }}>
        {BENEFITS.map((b) => (
          <TiltCard key={b.idx} className="p-benefit neon-card" accent="#22e58b">
            <h3>{b.title}</h3>
            <p>{b.body}</p>
          </TiltCard>
        ))}
      </div>

      <div className="p-timeline-wrap" style={{ marginBottom: 48 }}>
        <div className="p-steps" role="tablist" aria-label="Collaboration process">
          {PROCESS.map((item, i) => (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={stepIdx === i}
              className={`p-step-btn ${stepIdx === i ? 'active' : ''}`}
              onClick={() => setStepIdx(i)}
            >
              <strong>{item.title}</strong>
            </button>
          ))}
        </div>

        <div className="p-step-panel">
          <div>
            <h3 style={{ fontSize: 22, marginBottom: 10 }}>{activeStep.title}</h3>
            <p style={{ color: '#c4c6e7', lineHeight: 1.65 }}>{activeStep.summary}</p>
          </div>
          <div className="p-deliverables">
            {activeStep.deliverables.map((d) => (
              <div key={d} className="p-deliverable">→ &nbsp;{d}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-apply">
        <div>
          <span className="eyebrow">Partner Application</span>
          <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', margin: '14px 0 12px', lineHeight: 1.12 }}>
            Become a Daastoken Partner
          </h2>
          <p style={{ color: '#b7b9df', lineHeight: 1.65 }}>
            Share a few details about your organization and ecosystem goals. Our partner engineering team responds within two business days.
          </p>
        </div>

        {submitted ? (
          <div className="p-confirm">
            <strong style={{ display: 'block', fontSize: 18, color: '#22e58b', marginBottom: 8 }}>Application Received</strong>
            <p style={{ color: '#d7d9f6', lineHeight: 1.6, fontSize: 14.5 }}>
              Thank you, <strong>{org}</strong>. We have logged your <strong>{track}</strong> inquiry for <strong>{email}</strong>.
            </p>
            <button
              type="button"
              className="btn-outline"
              style={{ marginTop: 18 }}
              onClick={() => {
                setSubmitted(false);
                setOrg('');
                setEmail('');
                setNotes('');
              }}
            >
              Submit Another Inquiry
            </button>
          </div>
        ) : (
          <form className="p-form" onSubmit={handleSubmit} noValidate>
            <div className="p-form-row">
              <input type="text" placeholder="Organization name" aria-label="Organization name" value={org} onChange={(e) => setOrg(e.target.value)} required />
              <input type="email" placeholder="Work email" aria-label="Work email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <select aria-label="Partnership Track" value={track} onChange={(e) => setTrack(e.target.value)}>
              <option value="Technology Partner">Technology Partner</option>
              <option value="Cloud & Infrastructure">Cloud &amp; Infrastructure</option>
              <option value="Security & Compliance">Security &amp; Compliance</option>
              <option value="System Integrator & Advisory">System Integrator &amp; Advisory</option>
            </select>
            <textarea rows={3} placeholder="Tell us about your integration or co-sell goals..." aria-label="Partnership goals" value={notes} onChange={(e) => setNotes(e.target.value)} />
            {error && <p style={{ color: '#ff6b8b', fontSize: 13.5 }}>{error}</p>}
            <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>Submit Partner Inquiry →</button>
          </form>
        )}
      </div>
    </div>
  );
}
