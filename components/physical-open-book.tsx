import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, type RefObject } from 'react';
import type { ServiceLibraryItem } from '@/lib/content';

type PhysicalOpenBookProps = {
  service: ServiceLibraryItem;
  closing: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
  onClosed: () => void;
};

export function PhysicalOpenBook({
  service,
  closing,
  headingRef,
  onClose,
  onClosed,
}: PhysicalOpenBookProps) {
  const spreadRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const spread = spreadRef.current;
    if (!spread) return;

    function handleAnimationEnd(event: AnimationEvent) {
      if (!closing || event.target !== spread) return;
      if (event.animationName && event.animationName !== 'physical-spread-close') return;
      onClosed();
    }

    spread.addEventListener('animationend', handleAnimationEnd);
    return () => spread.removeEventListener('animationend', handleAnimationEnd);
  }, [closing, onClosed]);

  return (
    <section
      ref={spreadRef}
      className={`physical-open-book${closing ? ' is-closing' : ''}`}
      role="region"
      aria-label={service.title}
      aria-labelledby="service-open-book-title"
      data-phase={closing ? 'closing' : 'opening'}
    >
      <div className="physical-open-spread">
        <article className="physical-open-left-page">
          <div className="physical-open-cover-art">
            <Image src={service.image.src} alt="" fill sizes="(max-width: 760px) 88vw, 34vw" />
            <span className="physical-open-cover-shade" />
            <span className="physical-open-chapter">CHAPTER {service.chapter}</span>
            <span className="physical-open-cover-title">{service.title}</span>
            {service.contentStatus === 'pending-owner-approval' ? (
              <span className="physical-open-pending">DETAILS PENDING APPROVAL</span>
            ) : null}
          </div>
        </article>
        <article className="physical-open-right-page">
          <button
            className="physical-open-close"
            type="button"
            aria-label={`Close ${service.title} book`}
            onClick={onClose}
          >
            <span aria-hidden="true">×</span> Close book
          </button>
          <p className="eyebrow">
            <span className="eyebrow-rule" /> Service chapter {service.chapter}
          </p>
          <h2 id="service-open-book-title" ref={headingRef} tabIndex={-1}>
            {service.title}
          </h2>
          <p className="physical-open-intro">{service.intro}</p>
          <div className="physical-open-capabilities">
            <h3>Key capabilities</h3>
            <ul>
              {service.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </div>
          <div className="physical-open-actions">
            <Link className="button button-primary" href={service.href}>
              Explore Service <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-secondary" href={`/contact?service=${service.slug}`}>
              Enquire Now <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
        <div className="physical-open-hinged-cover" aria-hidden="true">
          <span className="physical-open-hinged-face">
            <Image src={service.image.src} alt="" fill sizes="(max-width: 760px) 88vw, 34vw" />
            <span className="physical-open-cover-shade" />
            <span className="physical-open-cover-title">{service.title}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
