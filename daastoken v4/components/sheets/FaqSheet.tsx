'use client';

import { useMemo, useRef, useState } from 'react';

interface Props {
  onNav: (name: string) => void;
}

interface FaqItem {
  id: string;
  category: 'General' | 'Services & Delivery' | 'Products & Platform' | 'Security & Compliance' | 'Partnerships & Billing';
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'g1',
    category: 'General',
    q: 'What does Daastoken specialize in?',
    a: 'Daastoken builds intelligent, secure, and scalable digital systems across data engineering, cloud architecture, cybersecurity, and practical enterprise AI—both as tailored engineering services and purpose-built software products.',
  },
  {
    id: 'g2',
    category: 'General',
    q: 'Which industries do you primarily serve?',
    a: 'We deliver domain-focused solutions for Finance, Healthcare, Manufacturing, and Retail, where reliability, regulatory compliance, and real-time data processing are mission-critical.',
  },
  {
    id: 's1',
    category: 'Services & Delivery',
    q: 'How quickly can a Daastoken engineering engagement start?',
    a: 'Discovery and architecture scoping typically begin within 5 business days. Most engagements ship a working production slice or validated prototype within the first 2 to 4 weeks.',
  },
  {
    id: 's2',
    category: 'Services & Delivery',
    q: 'Do you work alongside our internal engineering team?',
    a: 'Yes. We embed directly into your repositories, CI/CD pipelines, and sprint rituals so knowledge transfers continuously and your team retains full ownership of every system.',
  },
  {
    id: 'p1',
    category: 'Products & Platform',
    q: 'Can Daastoken products be deployed inside our own VPC or on-premise?',
    a: 'Yes. Our Data Platform, Security Toolkit, and AI Assistant support single-tenant VPC deployment, Kubernetes clusters, and air-gapped enterprise environments.',
  },
  {
    id: 'p2',
    category: 'Products & Platform',
    q: 'How does the Daastoken AI Assistant prevent hallucinations?',
    a: 'It uses strict retrieval-augmented generation (RAG) grounded in your verified internal knowledge base, returning inline source citations and confidence boundaries for every response.',
  },
  {
    id: 'sec1',
    category: 'Security & Compliance',
    q: 'What security and compliance standards do you align with?',
    a: 'Security is built in by design. Our architectures align with SOC 2 Type II, ISO 27001, HIPAA-ready data handling, and zero-trust identity controls with end-to-end encryption in transit and at rest.',
  },
  {
    id: 'sec2',
    category: 'Security & Compliance',
    q: 'Is our proprietary data ever used to train external AI models?',
    a: 'Never. All customer data and inference payloads remain strictly isolated within your dedicated tenant boundary and are never shared with or used to train third-party foundation models.',
  },
  {
    id: 'pb1',
    category: 'Partnerships & Billing',
    q: 'How do technology and system integrator partnerships work?',
    a: 'Partners receive dedicated sandbox access, co-engineering support, deal registration, and joint go-to-market enablement. You can apply directly on our Partnerships page.',
  },
  {
    id: 'pb2',
    category: 'Partnerships & Billing',
    q: 'What engagement and licensing models do you offer?',
    a: 'Services are available as fixed-scope delivery milestones or dedicated engineering pods. Products are licensed via predictable annual enterprise tiers based on workload volume.',
  },
];

const CATEGORIES = [
  'All',
  'General',
  'Services & Delivery',
  'Products & Platform',
  'Security & Compliance',
  'Partnerships & Billing',
] as const;

export default function FaqSheet({ onNav }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [openIds, setOpenIds] = useState<string[]>(['g1']);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const textMatch =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, category]);

  const countFor = (cat: (typeof CATEGORIES)[number]) => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catMatch = cat === 'All' || item.category === cat;
      const textMatch = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return catMatch && textMatch;
    }).length;
  };

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allExpanded = filtered.length > 0 && filtered.every((f) => openIds.includes(f.id));
  const toggleAll = () => setOpenIds(allExpanded ? [] : filtered.map((f) => f.id));

  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">Knowledge Base</span>
        <h1>Frequently Asked Questions</h1>
        <p>Clear, direct answers about Daastoken’s engineering services, platform architecture, security posture, and partnerships.</p>

        <div className="f-search-box" style={{ margin: '24px 0 0' }}>
          <svg className="f-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={searchRef}
            type="search"
            className="f-search-input"
            placeholder="Search questions..."
            aria-label="Search frequently asked questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="f-search-clear" onClick={() => setQuery('')}>
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="f-layout" style={{ paddingTop: 28 }}>
        <aside className="f-sidebar" aria-label="FAQ categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`f-cat-btn ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              <span>{cat}</span>
              <span className="f-cat-count">{countFor(cat)}</span>
            </button>
          ))}
        </aside>

        <div>
          <div className="f-toolbar">
            <span className="f-toolbar-title">
              {category === 'All' ? 'All Topics' : category} ({filtered.length})
            </span>
            {filtered.length > 0 && (
              <button type="button" className="f-toggle-all" onClick={toggleAll}>
                {allExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="f-empty">
              <p style={{ color: '#c4c6e7', marginBottom: 16 }}>No questions matched &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="f-list">
              {filtered.map((item) => {
                const isOpen = openIds.includes(item.id);
                return (
                  <article key={item.id} className={`f-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="f-q"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span>
                        <span className="f-q-cat">{item.category}</span>
                        {item.q}
                      </span>
                      <span className="f-plus" aria-hidden="true">+</span>
                    </button>
                    <div id={`faq-panel-${item.id}`} className="f-a-wrap">
                      <div className="f-a-inner">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="f-support">
        <div>
          <h2>Still have questions?</h2>
          <p>Our solutions architects and support engineers are ready to help with technical or commercial inquiries.</p>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn-primary" onClick={() => onNav('Contact')}>Contact Support →</button>
          <button type="button" className="btn-outline" onClick={() => onNav('Partnerships')}>Partner Inquiries</button>
        </div>
      </div>
    </div>
  );
}
