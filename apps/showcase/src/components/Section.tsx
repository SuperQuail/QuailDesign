import type { ReactNode } from 'react';

export interface SectionProps {
  id: string;
  index: string;
  title: string;
  meta?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, index, title, meta, className, children }: SectionProps) {
  return (
    <section id={id} className={'catalog-section' + (className ? ' ' + className : '')} aria-labelledby={id + '-title'}>
      <header className="section-head">
        <div className="section-head__titles">
          <span className="section-head__kicker">SECTION {index}</span>
          <h2 id={id + '-title'} className="section-head__title">{title}</h2>
        </div>
        {meta ? <span className="section-head__meta">{meta}</span> : null}
      </header>
      <div className="section-body">{children}</div>
    </section>
  );
}
