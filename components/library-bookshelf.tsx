'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ChapterGraphic } from './chapter-graphic';
import { BUSINESS_PROFILE, type ServicePillar } from '@/lib/content';

const FLOATING_BOOKS = [
  { id: 'fb-1', variant: 'closed', cls: 'float-book-1' },
  { id: 'fb-2', variant: 'open', cls: 'float-book-2' },
  { id: 'fb-3', variant: 'closed', cls: 'float-book-3' },
  { id: 'fb-4', variant: 'open', cls: 'float-book-4' },
  { id: 'fb-5', variant: 'closed', cls: 'float-book-5' },
  { id: 'fb-6', variant: 'open', cls: 'float-book-6' },
  { id: 'fb-7', variant: 'closed', cls: 'float-book-7' },
] as const;

const BACKGROUND_SPINES_LEFT = [
  { w: 18, h: 112, tone: 'spine-tone-a' },
  { w: 22, h: 126, tone: 'spine-tone-b' },
  { w: 15, h: 104, tone: 'spine-tone-c' },
  { w: 20, h: 120, tone: 'spine-tone-d' },
  { w: 16, h: 108, tone: 'spine-tone-a' },
  { w: 24, h: 128, tone: 'spine-tone-c' },
] as const;

const BACKGROUND_SPINES_RIGHT = [
  { w: 22, h: 124, tone: 'spine-tone-c' },
  { w: 16, h: 108, tone: 'spine-tone-d' },
  { w: 20, h: 120, tone: 'spine-tone-b' },
  { w: 17, h: 112, tone: 'spine-tone-a' },
  { w: 23, h: 128, tone: 'spine-tone-d' },
  { w: 18, h: 110, tone: 'spine-tone-b' },
] as const;

function FloatingBookIcon({ variant }: { variant: 'closed' | 'open' }) {
  if (variant === 'open') {
    return (
      <svg viewBox="0 0 88 58" fill="none" className="floating-book-svg">
        <path
          d="M44 10C34 5 18 5 6 9V50C18 46 34 46 44 52C54 46 70 46 82 50V9C70 5 54 5 44 10Z"
          fill="#fbf8f1"
          stroke="#b8a894"
          strokeWidth="1.6"
        />
        <line x1="44" y1="10" x2="44" y2="52" stroke="#c4121a" strokeWidth="1.6" />
        <path d="M51 11V34L54.5 31L58 34V11" fill="#c4121a" />
        <line x1="14" y1="19" x2="36" y2="18" stroke="#cfc2b0" strokeWidth="1.4" />
        <line x1="14" y1="26" x2="35" y2="25" stroke="#cfc2b0" strokeWidth="1.4" />
        <line x1="14" y1="33" x2="31" y2="32" stroke="#cfc2b0" strokeWidth="1.4" />
        <line x1="52" y1="22" x2="74" y2="21" stroke="#cfc2b0" strokeWidth="1.4" />
        <line x1="52" y1="29" x2="71" y2="28" stroke="#cfc2b0" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 78" fill="none" className="floating-book-svg">
      <rect x="8" y="6" width="48" height="66" rx="4" fill="#2a2420" />
      <rect x="13" y="8" width="42" height="62" rx="2" fill="#9e0d14" />
      <rect x="13" y="8" width="7" height="62" fill="#6f090e" />
      <rect x="48" y="10" width="5" height="58" fill="#f7f4ee" />
      <line x1="25" y1="24" x2="43" y2="24" stroke="#f7e3c6" strokeWidth="1.6" />
      <line
        x1="25"
        y1="32"
        x2="40"
        y2="32"
        stroke="#f7e3c6"
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />
      <circle cx="34" cy="49" r="5" stroke="#f7e3c6" strokeWidth="1.3" />
    </svg>
  );
}

export function LibraryBookshelf({ services }: { services: readonly ServicePillar[] }) {
  const router = useRouter();
  const [openingService, setOpeningService] = useState<ServicePillar | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleBookClick(event: MouseEvent<HTMLAnchorElement>, service: ServicePillar) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    event.preventDefault();
    if (openingService) return;

    setOpeningService(service);
    timerRef.current = window.setTimeout(() => {
      router.push(`/services/${service.slug}`);
    }, 390);
  }

  return (
    <div className="library-stage-inner">
      <div className="library-backdrop" aria-hidden="true">
        <div className="library-lamp-glow" />
        <div className="library-cornice" />

        <div className="library-ambient-shelf library-ambient-left">
          {BACKGROUND_SPINES_LEFT.map((spine, idx) => (
            <span
              key={idx}
              className={`ambient-spine ${spine.tone}`}
              style={{ width: `${spine.w}px`, height: `${spine.h}px` }}
            />
          ))}
        </div>

        <div className="library-ambient-shelf library-ambient-right">
          {BACKGROUND_SPINES_RIGHT.map((spine, idx) => (
            <span
              key={idx}
              className={`ambient-spine ${spine.tone}`}
              style={{ width: `${spine.w}px`, height: `${spine.h}px` }}
            />
          ))}
        </div>

        <div className="floating-books">
          {FLOATING_BOOKS.map((book) => (
            <div key={book.id} className={`floating-book ${book.cls}`}>
              <FloatingBookIcon variant={book.variant} />
            </div>
          ))}
        </div>
      </div>

      <div className="container library-content">
        <header className="library-heading">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            {BUSINESS_PROFILE.name.toUpperCase()} LIBRARY · EST. {BUSINESS_PROFILE.foundedYear} ·{' '}
            {BUSINESS_PROFILE.city.toUpperCase()}
          </div>
          <h1>
            Four chapters, <em>one shelf.</em>
          </h1>
          <p className="library-subtitle">
            Explore our four B2B service volumes — select any highlighted book to open its chapter.
          </p>
        </header>

        <div className="bookshelf-frame">
          <div className="bookshelf-grid">
            {services.map((service) => {
              const isOpening = openingService?.slug === service.slug;

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`library-book library-book-${service.slug}${
                    isOpening ? ' library-book-opening' : ''
                  }`}
                  onClick={(event) => handleBookClick(event, service)}
                >
                  <span className="book-pages-edge" aria-hidden="true" />
                  <span className="book-spine" aria-hidden="true">
                    <span className="book-spine-band" />
                    <span className="book-spine-num">{service.chapter}</span>
                    <span className="book-spine-band" />
                  </span>

                  <span className="book-cover">
                    <span className="book-cover-top">
                      <span className="book-chapter-tag">CHAPTER {service.chapter}</span>
                      <span className="book-bookmark" aria-hidden="true" />
                    </span>

                    <span className="book-plate-media">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        priority
                        sizes="(max-width: 580px) 84vw, (max-width: 1024px) 40vw, 20vw"
                      />
                    </span>

                    <span className="book-graphic-slot">
                      <ChapterGraphic slug={service.slug} />
                    </span>

                    <h2 className="book-title">{service.title}</h2>
                    <p className="book-summary">{service.summary}</p>

                    <span className="book-open-cue">
                      Open chapter <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="shelf-plank" aria-hidden="true" />
        </div>
      </div>

      {openingService ? (
        <div className="book-slide-sheet" role="status" aria-live="polite">
          <div className="book-slide-page">
            <span className="book-slide-spine" aria-hidden="true" />
            <div className="book-slide-body">
              <span className="eyebrow">
                <span className="eyebrow-rule" />
                Opening Chapter {openingService.chapter}
              </span>
              <div className="book-slide-graphic">
                <ChapterGraphic slug={openingService.slug} />
              </div>
              <p className="book-slide-title">{openingService.title}</p>
              <p className="book-slide-note">{openingService.summary}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
