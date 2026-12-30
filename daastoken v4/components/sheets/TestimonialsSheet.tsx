'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import TiltCard from '../TiltCard';

interface Props {
  onNav: (name: string) => void;
}

const STORIES = [
  {
    id: 'meridian',
    company: 'Meridian Capital Group',
    industry: 'Finance',
    category: 'Data & AI' as const,
    speaker: 'Elena Vance',
    role: 'VP of Platform Engineering',
    initials: 'EV',
    rating: 5,
    quote:
      'Daastoken unified fourteen fragmented risk warehouses into a single real-time pipeline. Our compliance reporting dropped from three days to eleven minutes.',
    challenge: 'Legacy batch ETL jobs delayed intraday liquidity checks across regional desks.',
    solution: 'Event-driven lakehouse with deterministic audit trails and automated anomaly alerts.',
    metrics: [
      { value: '11 min', label: 'End-to-end risk cycle' },
      { value: '-64%', label: 'Compute & storage cost' },
      { value: '99.99%', label: 'Pipeline availability' },
    ],
    hasVideo: true,
    duration: '02:14',
  },
  {
    id: 'aegis-health',
    company: 'Aegis BioHealth',
    industry: 'Healthcare',
    category: 'Cloud & Security' as const,
    speaker: 'Dr. Marcus Chen',
    role: 'Chief Information Security Officer',
    initials: 'MC',
    rating: 5,
    quote:
      'Security was never bolted on at the end. Daastoken embedded zero-trust controls into every microservice and helped us clear SOC 2 Type II in six weeks.',
    challenge: 'Sensitive clinical telemetry needed strict tenant isolation during cloud migration.',
    solution: 'Zero-trust Kubernetes mesh, automated policy-as-code gates, and continuous drift monitoring.',
    metrics: [
      { value: '6 wks', label: 'SOC 2 Type II readiness' },
      { value: '0', label: 'Critical audit findings' },
      { value: '3.4×', label: 'Faster release cadence' },
    ],
    hasVideo: true,
    duration: '01:48',
  },
  {
    id: 'kinetix-mfg',
    company: 'Kinetix Precision Systems',
    industry: 'Manufacturing',
    category: 'Data & AI' as const,
    speaker: 'Soren Lindqvist',
    role: 'Director of Smart Operations',
    initials: 'SL',
    rating: 5,
    quote:
      'Their predictive maintenance models caught bearing wear patterns 72 hours before failure across four plants, paying for the entire engagement in quarter one.',
    challenge: 'Unplanned assembly line downtime was costing over $180K per incident.',
    solution: 'Edge-to-cloud telemetry ingestion paired with explainable failure-forecasting models.',
    metrics: [
      { value: '72 hrs', label: 'Early fault warning' },
      { value: '-41%', label: 'Unplanned downtime' },
      { value: '4.2×', label: 'First-year ROI' },
    ],
    hasVideo: true,
    duration: '02:36',
  },
  {
    id: 'verve-retail',
    company: 'Verve Commerce Global',
    industry: 'Retail',
    category: 'Enterprise Platforms' as const,
    speaker: 'Priya Nair',
    role: 'Chief Technology Officer',
    initials: 'PN',
    rating: 5,
    quote:
      'During peak holiday traffic we processed 42,000 requests per second with zero degradation. Daastoken operates like an extension of our core engineering team.',
    challenge: 'Seasonal traffic spikes overwhelmed monolithic inventory and checkout services.',
    solution: 'Multi-region active-active cloud architecture with real-time demand forecasting.',
    metrics: [
      { value: '42K/s', label: 'Peak throughput handled' },
      { value: '18 ms', label: 'Median API latency' },
      { value: '+29%', label: 'Checkout conversion' },
    ],
  },
];

const EXTRA_TESTIMONIALS = [
  {
    id: 't1',
    category: 'Cloud & Security' as const,
    speaker: 'Hannah Okafor',
    role: 'Head of Infrastructure, Northstar Pay',
    company: 'Northstar Pay',
    rating: 5,
    wide: true,
    hasVideo: true,
    duration: '01:55',
    quote:
      'Migrating core ledger workloads without a single minute of customer-facing downtime felt impossible until Daastoken mapped every dependency and executed the cutover flawlessly.',
  },
  {
    id: 't2',
    category: 'Data & AI' as const,
    speaker: 'Daniel Alverez',
    role: 'VP of Data Science, Stratos Logistics',
    company: 'Stratos Logistics',
    rating: 5,
    wide: false,
    hasVideo: false,
    quote:
      'Their AI assistant turned 12,000 pages of carrier SOPs into an instant, citation-backed knowledge engine for our dispatchers.',
  },
  {
    id: 't3',
    category: 'Enterprise Platforms' as const,
    speaker: 'Claire Beaumont',
    role: 'COO, Lumina Energy',
    company: 'Lumina Energy',
    rating: 5,
    wide: false,
    hasVideo: false,
    quote:
      'Clear milestones, zero fluff, and production-grade code from week one. Every sprint delivered measurable operational value.',
  },
  {
    id: 't4',
    category: 'Cloud & Security' as const,
    speaker: 'Kenji Takahashi',
    role: 'Director of Cloud Ops, Orbital Media',
    company: 'Orbital Media',
    rating: 5,
    wide: true,
    hasVideo: true,
    duration: '02:05',
    quote:
      'Daastoken’s security toolkit surfaced shadow-API exposures we had missed for years and automated remediation across 90+ repositories.',
  },
];

export default function TestimonialsSheet({ onNav }: Props) {
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [filter, setFilter] = useState<'All' | 'Data & AI' | 'Cloud & Security' | 'Enterprise Platforms'>('All');
  const [activeVideo, setActiveVideo] = useState<{ title: string; speaker: string } | null>(null);

  const spreadRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDialogElement>(null);

  const spotlight = STORIES[spotlightIdx];
  const currentStory = STORIES[storyIdx];

  useEffect(() => {
    if (!spreadRef.current) return;
    gsap.fromTo(
      spreadRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
    );
  }, [storyIdx]);

  const openVideo = (title: string, speaker: string) => {
    setActiveVideo({ title, speaker });
    modalRef.current?.showModal();
  };

  const filteredItems =
    filter === 'All' ? EXTRA_TESTIMONIALS : EXTRA_TESTIMONIALS.filter((t) => t.category === filter);

  return (
    <div className="core-wrap">
      <div className="intro">
        <span className="eyebrow">Client Stories</span>
        <h1>
          Trusted by <span className="grad">Enterprise Leaders</span>
        </h1>
        <p>
          Discover how high-growth teams and global enterprises partner with Daastoken to modernize data, harden cloud security, and ship practical AI.
        </p>
        <div className="t-metrics" style={{ marginTop: 22, paddingTop: 18 }}>
          <div>
            <div className="t-metric-val">4.9 / 5</div>
            <div className="t-metric-lbl">Client satisfaction</div>
          </div>
          <div>
            <div className="t-metric-val">99.98%</div>
            <div className="t-metric-lbl">Production SLA</div>
          </div>
          <div>
            <div className="t-metric-val">3.2×</div>
            <div className="t-metric-lbl">Faster insights</div>
          </div>
        </div>
      </div>

      <TiltCard className="t-spotlight neon-card" accent="#c06cff" style={{ marginBottom: 48 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}>
          <div
            className="t-video-frame"
            role="button"
            tabIndex={0}
            aria-label={`Play video story from ${spotlight.company}`}
            onClick={() => openVideo(spotlight.company, `${spotlight.speaker} — ${spotlight.role}`)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openVideo(spotlight.company, `${spotlight.speaker} — ${spotlight.role}`);
              }
            }}
          >
            <img src="/art.jpg" alt={spotlight.company} />
            <div className="t-play-btn" aria-hidden="true">▶</div>
            <div className="t-video-overlay">
              <span className="t-tag" style={{ width: 'fit-content', marginBottom: 8 }}>
                Video Story · {spotlight.duration || '02:00'}
              </span>
              <strong>{spotlight.company}</strong>
            </div>
          </div>

          <div>
            <p className="t-spotlight-quote" style={{ marginTop: 0 }}>&ldquo;{spotlight.quote}&rdquo;</p>
            <div className="t-spotlight-meta">
              <div>
                <strong style={{ display: 'block', fontSize: 14 }}>{spotlight.speaker}</strong>
                <span style={{ fontSize: 12.5, color: '#9da0c7' }}>{spotlight.role}</span>
              </div>
              <div className="t-stars" aria-label="5 out of 5 stars">★★★★★</div>
            </div>
            <div className="t-spotlight-tabs">
              {STORIES.slice(0, 3).map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`t-spotlight-tab ${spotlightIdx === i ? 'active' : ''}`}
                  onClick={() => setSpotlightIdx(i)}
                >
                  <strong style={{ display: 'block', color: '#fff' }}>{s.company.split(' ')[0]}</strong>
                  <span>{s.industry}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </TiltCard>

      <div className="t-editorial" style={{ paddingTop: 42, paddingBottom: 42 }}>
        <div className="t-section-head">
          <div>
            <span className="eyebrow" style={{ marginBottom: 12 }}>Featured Case Studies</span>
            <h2>Customer Success Stories</h2>
          </div>

          <div className="t-story-switcher" role="tablist" aria-label="Select customer story">
            {STORIES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={storyIdx === i}
                className={`t-story-pill ${storyIdx === i ? 'active' : ''}`}
                onClick={() => setStoryIdx(i)}
              >
                0{i + 1} · {s.company.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="t-spread" ref={spreadRef}>
          <div>
            <div className="t-quote-mark">&ldquo;</div>
            <p className="t-spread-quote">{currentStory.quote}</p>
            <div className="t-outcomes">
              {currentStory.metrics.map((m) => (
                <div key={m.label}>
                  <div className="t-outcome-num">{m.value}</div>
                  <div className="t-outcome-txt">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="t-spread-aside">
            <div className="t-author-badge">
              <div className="t-avatar">{currentStory.initials}</div>
              <div>
                <strong style={{ display: 'block', fontSize: 16 }}>{currentStory.speaker}</strong>
                <span style={{ fontSize: 13, color: '#a5a8cf' }}>{currentStory.role}, {currentStory.company}</span>
              </div>
            </div>

            <div className="t-case-steps">
              <div className="t-case-step">
                <strong>Challenge</strong>
                <p>{currentStory.challenge}</p>
              </div>
              <div className="t-case-step">
                <strong>Daastoken Solution</strong>
                <p>{currentStory.solution}</p>
              </div>
            </div>

            {currentStory.hasVideo && (
              <button
                type="button"
                className="t-video-chip"
                onClick={() => openVideo(currentStory.company, `${currentStory.speaker} — ${currentStory.role}`)}
              >
                ▶ Watch Case Study ({currentStory.duration})
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="t-stream" style={{ paddingTop: 28, paddingBottom: 42 }}>
        <div className="t-section-head">
          <div>
            <span className="eyebrow" style={{ marginBottom: 12 }}>Verified Feedback</span>
            <h2>Video &amp; Executive Testimonials</h2>
          </div>

          <div className="t-filters" role="group" aria-label="Filter testimonials">
            {(['All', 'Data & AI', 'Cloud & Security', 'Enterprise Platforms'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`t-filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="t-masonry">
          {filteredItems.map((item) => (
            <TiltCard key={item.id} className={`t-item neon-card ${item.wide ? 'wide' : ''}`} accent="#c06cff">
              <div>
                <div className="t-item-top">
                  <span className="t-tag">{item.category}</span>
                  <span className="t-stars" aria-label={`${item.rating} stars`}>{'★'.repeat(item.rating)}</span>
                </div>
                <p className="t-item-body" style={{ marginTop: 18 }}>&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <strong style={{ display: 'block', fontSize: 14.5 }}>{item.speaker}</strong>
                  <span style={{ fontSize: 12.5, color: '#9a9dc6' }}>{item.role}</span>
                </div>
                {item.hasVideo && (
                  <button
                    type="button"
                    className="t-video-chip"
                    onClick={() => openVideo(item.company, `${item.speaker} — ${item.role}`)}
                  >
                    ▶ {item.duration}
                  </button>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      <div className="t-cta-band">
        <div>
          <h2>Ready to write your transformation story?</h2>
          <p>Talk with our architects about your data, cloud, security, or AI roadmap and see measurable results in weeks.</p>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn-primary" onClick={() => onNav('Contact')}>Start a Conversation →</button>
          <button type="button" className="btn-outline" onClick={() => onNav('Services')}>Explore Services</button>
        </div>
      </div>

      <dialog ref={modalRef} className="t-modal" onClose={(e) => e.currentTarget.querySelector('video')?.pause()}>
        <div className="t-modal-head">
          <div>
            <strong style={{ display: 'block', fontSize: 16 }}>{activeVideo?.title}</strong>
            <span style={{ fontSize: 13, color: '#a5a8cf' }}>{activeVideo?.speaker}</span>
          </div>
          <form method="dialog">
            <button type="submit" className="btn-outline" style={{ padding: '6px 14px' }}>Close ✕</button>
          </form>
        </div>
        <video src="/overview.mp4" controls preload="none" />
      </dialog>
    </div>
  );
}
