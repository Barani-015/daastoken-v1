'use client';

import { view } from './view';
import SiteFooter from './SiteFooter';
import AvatarStage, { AvatarSceneId } from './AvatarStage';
import { AboutSheet, ServicesSheet, ProductsSheet, IndustriesSheet, ContactSheet } from './sheets/CoreSheets';
import TestimonialsSheet from './sheets/TestimonialsSheet';
import PartnershipsSheet from './sheets/PartnershipsSheet';
import FaqSheet from './sheets/FaqSheet';
import '../app/testimonials/testimonials.css';
import '../app/partnerships/partnerships.css';
import '../app/faq/faq.css';

interface PagesProps {
  onNav: (name: string) => void;
}

const SHEET_META: { id: AvatarSceneId; color: string; pos: 'left' | 'right' | 'center' }[] = [
  { id: 'about', color: '#a855f7', pos: 'left' },
  { id: 'services', color: '#22a7ff', pos: 'right' },
  { id: 'products', color: '#ff8a2a', pos: 'left' },
  { id: 'industries', color: '#22e58b', pos: 'right' },
  { id: 'testimonials', color: '#c06cff', pos: 'left' },
  { id: 'partnerships', color: '#14bdee', pos: 'center' },
  { id: 'faq', color: '#22e58b', pos: 'right' },
  { id: 'contact', color: '#ff3fb4', pos: 'right' },
];

export default function Pages({ onNav }: PagesProps) {
  return (
    <>
      {SHEET_META.map((meta) => (
        <section
          key={meta.id}
          className="sheet"
          data-pos={meta.pos}
          style={{ '--c': meta.color } as React.CSSProperties}
          onScroll={(e) => {
            view.top = e.currentTarget.scrollTop;
          }}
        >
          <div className="sheet-stage-wrap">
            <AvatarStage scene={meta.id} />
          </div>

          {meta.id === 'about' && <AboutSheet onNav={onNav} />}
          {meta.id === 'services' && <ServicesSheet onNav={onNav} />}
          {meta.id === 'products' && <ProductsSheet onNav={onNav} />}
          {meta.id === 'industries' && <IndustriesSheet onNav={onNav} />}
          {meta.id === 'contact' && <ContactSheet onNav={onNav} />}
          {meta.id === 'testimonials' && <TestimonialsSheet onNav={onNav} />}
          {meta.id === 'partnerships' && <PartnershipsSheet onNav={onNav} />}
          {meta.id === 'faq' && <FaqSheet onNav={onNav} />}

          <SiteFooter onNav={onNav} />
        </section>
      ))}
    </>
  );
}
