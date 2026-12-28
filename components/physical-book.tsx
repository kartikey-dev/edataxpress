import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { ServiceLibraryItem } from '@/lib/content';

type BookStyle = CSSProperties & {
  '--book-width': string;
  '--book-thickness': string;
  '--book-offset': string;
  '--book-spine-color': string;
};

type PhysicalBookProps = {
  service: ServiceLibraryItem;
  selected: boolean;
  returning: boolean;
  buttonRef: (element: HTMLButtonElement | null) => void;
  onSelect: () => void;
  onReturnAnimationEnd: () => void;
};

export function PhysicalBook({
  service,
  selected,
  returning,
  buttonRef,
  onSelect,
  onReturnAnimationEnd,
}: PhysicalBookProps) {
  const style: BookStyle = {
    '--book-width': `${service.appearance.widthPercent}%`,
    '--book-thickness': `${service.appearance.thicknessPx}px`,
    '--book-offset': `${service.appearance.offsetPx}px`,
    '--book-spine-color': service.appearance.spineColor,
  };

  return (
    <li
      className={`physical-book-stack-item${selected ? ' is-selected' : ''}${returning ? ' is-returning' : ''}`}
      data-service-book={service.slug}
      style={style}
      aria-hidden={selected}
      onAnimationEnd={(event) => {
        if (returning && event.target === event.currentTarget) onReturnAnimationEnd();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="physical-book-button"
        aria-label={`Open ${service.title} service details`}
        aria-pressed={selected}
        disabled={selected}
        tabIndex={selected ? -1 : 0}
        onClick={onSelect}
      >
        <span className="physical-book-geometry" aria-hidden="true">
          <span className="physical-book-back-cover" />
          <span className="physical-book-page-block">
            <i />
            <i />
            <i />
          </span>
          <span className="physical-book-top-edge" />
          <span className="physical-book-bottom-edge" />
          <span className="physical-book-front-cover">
            <Image src={service.image.src} alt="" fill sizes="(max-width: 760px) 82vw, 30vw" />
            <span className="physical-book-cover-shade" />
            <span className="physical-book-cover-chapter">CHAPTER {service.chapter}</span>
            <span className="physical-book-cover-title">{service.title}</span>
          </span>
          <span className="physical-book-spine">
            <span className="physical-book-spine-chapter">{service.chapter}</span>
            <span className="physical-book-spine-title">{service.title}</span>
          </span>
        </span>
      </button>
    </li>
  );
}
