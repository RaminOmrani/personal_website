import { useEffect, useRef, type CSSProperties } from 'react';
import { useCopy } from '../data/copy';
import { useProjects, type Project } from '../data/projects';
import { useSite, whatsappWith } from '../data/site';
import { BotDemo } from '../ui/BotDemo';
import { Browser, Phone } from '../ui/Frames';
import { Icon } from '../ui/Icon';
import { Mili } from '../ui/Mili';
import { ProjectVisual } from './Work';

function Gallery({ p }: { p: Project }) {
  const track = useRef<HTMLDivElement>(null);
  const { caseStudy: t } = useCopy();
  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    // "next" travels toward the inline end: negative x right to left, positive x left to right
    const sign = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
    el.scrollBy({ left: sign * dir * el.clientWidth * 0.75, behavior: 'smooth' });
  };
  return (
    <div className="gallery">
      <div className="gallery-track" ref={track} tabIndex={0} role="region" aria-label={t.screensOf(p.name)} data-lenis-prevent>
        {p.live === 'telegram' && (
          <figure className="shot shot--phone shot--live">
            <Phone className="shot-phone">
              <BotDemo />
            </Phone>
            <figcaption>
              <span className="live-dot" aria-hidden="true" /> {t.tryBot}
            </figcaption>
          </figure>
        )}
        {p.screens.map((s) => (
          <figure key={s.src} className={`shot shot--${s.device}`}>
            {s.device === 'desktop' ? <Browser src={s.src} alt={s.caption} className="shot-browser" /> : <Phone src={s.src} alt={s.caption} className="shot-phone" />}
            <figcaption>{s.caption}</figcaption>
          </figure>
        ))}
        {p.live === 'mili' && (
          <figure className="shot shot--phone">
            <Phone className="shot-phone">
              <Mili />
            </Phone>
            <figcaption>{t.mili}</figcaption>
          </figure>
        )}
      </div>
      <div className="gallery-nav">
        <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label={t.prev}>
          <Icon name="chevron" style={{ transform: 'scaleX(-1)' }} />
        </button>
        <button type="button" className="icon-btn" onClick={() => step(1)} aria-label={t.nextShot}>
          <Icon name="chevron" />
        </button>
      </div>
    </div>
  );
}

/** A full-screen project story. The card's visual and title morph into it (View Transitions). */
export function CaseStudy({ p, onClose, onOpen }: { p: Project; onClose: () => void; onOpen: (slug: string) => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const { caseStudy: t } = useCopy();
  const { projects } = useProjects();
  const site = useSite();
  const next = projects[(projects.findIndex((x) => x.slug === p.slug) + 1) % projects.length];

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    closeBtn.current?.focus({ preventScroll: true });
  }, [p.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="case" role="dialog" aria-modal="true" aria-labelledby="case-title" style={{ '--brand': p.color, '--tint': p.tint } as CSSProperties}>
      <div className="case-scroll" ref={scroller} data-lenis-prevent>
        <div className="case-bar glass">
          <button type="button" className="icon-btn" onClick={onClose} ref={closeBtn} aria-label={t.close}>
            <Icon name="close" />
          </button>
          <span className="case-bar-name">
            <img src={p.logo} alt="" width={28} height={28} />
            {p.name}
          </span>
          {p.link ? (
            <a className="btn btn--glass btn--sm" href={p.link.href} target="_blank" rel="noopener">
              <span className="hide-sm">{p.link.text ?? t.live}</span>
              <Icon name="external" size={16} />
            </a>
          ) : (
            <span />
          )}
        </div>

        <header className="case-hero">
          <div className="case-hero-copy">
            <p className="eyebrow">
              {p.kind} · {p.year}
            </p>
            <h1 id="case-title" className="case-title" style={{ viewTransitionName: 'case-title' }}>
              {p.name}
            </h1>
            <p className="case-lead">{p.summary}</p>
            <ul className="case-facts">
              {p.facts.map((f) => (
                <li key={f.label}>
                  <strong>{f.value}</strong>
                  <span>{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="case-hero-visual" style={{ viewTransitionName: 'case-visual' }}>
            <ProjectVisual p={p} big eager />
          </div>
        </header>

        <section className="case-story">
          <article>
            <span className="story-icon story-icon--warn">
              <Icon name="bolt" size={20} />
            </span>
            <h2>{t.problem}</h2>
            <p>{p.problem}</p>
          </article>
          <article>
            <span className="story-icon story-icon--ok">
              <Icon name="check" size={20} />
            </span>
            <h2>{t.solution}</h2>
            <p>{p.solution}</p>
          </article>
        </section>

        <section className="case-section">
          <h2 className="case-h">{p.live === 'telegram' ? t.insideBot : t.inside}</h2>
          <Gallery p={p} />
        </section>

        <section className="case-section">
          <h2 className="case-h">{t.features}</h2>
          <ul className="features">
            {p.features.map((f) => (
              <li key={f.title}>
                <span className="feature-icon">
                  <Icon name={f.icon} size={20} />
                </span>
                <strong>{f.title}</strong>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <dl className="case-meta">
          <div>
            <dt>{t.client}</dt>
            <dd>{p.client}</dd>
          </div>
          <div>
            <dt>{t.role}</dt>
            <dd>{p.role}</dd>
          </div>
          <div className="case-meta-wide">
            <dt>{t.stack}</dt>
            <dd>
              <ul className="tags">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <section className="case-cta">
          <div className="case-cta-who">
            <span className="avatar">
              <img src="me/me-face.webp" alt="" width={80} height={80} />
            </span>
            <div>
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaText}</p>
            </div>
          </div>
          <div className="case-cta-actions">
            <a className="btn btn--whatsapp btn--lg" href={whatsappWith(t.ctaMessage(p.name))} target="_blank" rel="noopener">
              <Icon name="whatsapp" />
              {t.whatsapp}
            </a>
            <a className="btn btn--glass btn--lg" href={site.phone.href}>
              <Icon name="call" size={18} />
              <span dir="ltr">{site.phone.display}</span>
            </a>
          </div>
        </section>

        <button type="button" className="case-next" onClick={() => onOpen(next.slug)} style={{ '--brand': next.color, '--tint': next.tint } as CSSProperties}>
          <span className="case-next-label">{t.next}</span>
          <strong>{next.name}</strong>
          <span className="case-next-kind">{next.kind}</span>
          <Icon name="arrow" size={22} />
        </button>
      </div>
    </div>
  );
}
