import type { Metadata } from 'next';
import { LibraryBookshelf } from '@/components/library-bookshelf';
import { BUSINESS_PROFILE, SERVICES, buildLocalBusinessJsonLd } from '@/lib/content';

export const metadata: Metadata = {
  title: `${BUSINESS_PROFILE.name} — Publication, Printing, Digital Studio Setup & Marketing`,
  description:
    'Delhi-based B2B partner for Publication, Printing Solutions, Digital Studio Setup (including Interactive Flat Panel 65-inch), and Digital Marketing.',
  alternates: { canonical: '/' },
  openGraph: {
    title: `${BUSINESS_PROFILE.name} — ${BUSINESS_PROFILE.tagline}`,
    description:
      'Publication, Printing Solutions, Digital Studio Setup, and Digital Marketing in Delhi, India.',
    url: '/',
  },
};

export default function HomePage() {
  const localBusinessJsonLd = buildLocalBusinessJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <section className="library-stage" aria-label="eDataXpress four service volumes">
        <LibraryBookshelf services={SERVICES} />
      </section>
    </>
  );
}
