'use client';

import { useEffect, useReducer, useRef } from 'react';
import { SERVICE_LIBRARY, type ServiceSlug } from '@/lib/content';
import { PhysicalBook } from '@/components/physical-book';
import { PhysicalOpenBook } from '@/components/physical-open-book';

type LibrarySelection = {
  selectedSlug: ServiceSlug | null;
  pendingSlug: ServiceSlug | null;
  returningSlug: ServiceSlug | null;
  phase: 'idle' | 'closing';
};

type LibraryAction =
  | { type: 'select'; slug: ServiceSlug; reducedMotion: boolean }
  | { type: 'close'; reducedMotion: boolean }
  | { type: 'finish-close'; reducedMotion: boolean }
  | { type: 'finish-return'; slug: ServiceSlug };

const initialSelection: LibrarySelection = {
  selectedSlug: null,
  pendingSlug: null,
  returningSlug: null,
  phase: 'idle',
};

function selectionReducer(state: LibrarySelection, action: LibraryAction): LibrarySelection {
  if (action.type === 'finish-return') {
    return state.returningSlug === action.slug ? { ...state, returningSlug: null } : state;
  }

  if (action.type === 'finish-close') {
    if (state.phase !== 'closing') return state;
    return {
      selectedSlug: state.pendingSlug,
      pendingSlug: null,
      returningSlug: action.reducedMotion ? null : state.selectedSlug,
      phase: 'idle',
    };
  }

  if (action.type === 'close') {
    if (!state.selectedSlug) return state;
    if (action.reducedMotion) return initialSelection;
    return { ...state, pendingSlug: null, phase: 'closing' };
  }

  if (state.phase === 'closing') {
    return { ...state, pendingSlug: action.slug === state.selectedSlug ? null : action.slug };
  }

  if (!state.selectedSlug) return { ...state, selectedSlug: action.slug };
  if (action.slug === state.selectedSlug) {
    return action.reducedMotion
      ? initialSelection
      : { ...state, pendingSlug: null, phase: 'closing' };
  }
  if (action.reducedMotion) {
    return { ...state, selectedSlug: action.slug, pendingSlug: null, returningSlug: null };
  }
  return { ...state, pendingSlug: action.slug, phase: 'closing' };
}

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function ServicesLibrary() {
  const [selection, dispatch] = useReducer(selectionReducer, initialSelection);
  const buttonRefs = useRef(new Map<ServiceSlug, HTMLButtonElement>());
  const openBookHeadingRef = useRef<HTMLHeadingElement>(null);
  const returnFocusSlugRef = useRef<ServiceSlug | null>(null);
  const selectedService = SERVICE_LIBRARY.find(
    (service) => service.slug === selection.selectedSlug,
  );

  useEffect(() => {
    if (selection.selectedSlug && selection.phase === 'idle') {
      openBookHeadingRef.current?.focus();
      return;
    }
    if (!selection.selectedSlug && returnFocusSlugRef.current) {
      buttonRefs.current.get(returnFocusSlugRef.current)?.focus();
      returnFocusSlugRef.current = null;
    }
  }, [selection.phase, selection.selectedSlug]);

  function selectBook(slug: ServiceSlug) {
    dispatch({ type: 'select', slug, reducedMotion: prefersReducedMotion() });
  }

  function closeBook() {
    if (selection.selectedSlug) returnFocusSlugRef.current = selection.selectedSlug;
    dispatch({ type: 'close', reducedMotion: prefersReducedMotion() });
  }

  function finishClosing() {
    dispatch({ type: 'finish-close', reducedMotion: prefersReducedMotion() });
  }

  return (
    <section className="services-library" aria-label="Interactive services library">
      <div className={`services-library-layout${selectedService ? ' has-open-book' : ''}`}>
        <div className="physical-bookshelf-panel">
          <ol
            className="physical-book-stack"
            aria-label="Services library"
            data-book-stack-layout="vertical"
          >
            {SERVICE_LIBRARY.map((service) => (
              <PhysicalBook
                key={service.slug}
                service={service}
                selected={service.slug === selection.selectedSlug}
                returning={service.slug === selection.returningSlug}
                buttonRef={(element) => {
                  if (element) buttonRefs.current.set(service.slug, element);
                  else buttonRefs.current.delete(service.slug);
                }}
                onSelect={() => selectBook(service.slug)}
                onReturnAnimationEnd={() => dispatch({ type: 'finish-return', slug: service.slug })}
              />
            ))}
          </ol>
          <div className="physical-bookshelf-table" aria-hidden="true">
            <span />
          </div>
        </div>
        {selectedService ? (
          <PhysicalOpenBook
            key={selectedService.slug}
            service={selectedService}
            closing={selection.phase === 'closing'}
            headingRef={openBookHeadingRef}
            onClose={closeBook}
            onClosed={finishClosing}
          />
        ) : null}
      </div>
      <p className="services-library-hint">
        Choose a book to open its service chapter. Select another to switch chapters.
      </p>
    </section>
  );
}
