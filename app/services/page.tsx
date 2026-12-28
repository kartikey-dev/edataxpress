import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ServicesLibrary } from '@/components/services-library';
import { buildBreadcrumbJsonLd, getProductBySlug } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services Library | eDataXpress',
  description:
    'Explore the eDataXpress services library and open a chapter for service details and enquiry links.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services Library | eDataXpress',
    description: 'Open a service chapter or start an enquiry with eDataXpress.',
    url: '/services',
  },
};

export default function ServicesOverviewPage() {
  const ifpProduct = getProductBySlug('interactive-flat-panel-65');
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="page-hero services-library-hero">
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            Service Catalogue
          </div>
          <h1>
            Six services, each with
            <br />
            <em>a chapter of its own.</em>
          </h1>
          <p className="lead">
            Choose a book to open its service chapter. Details awaiting owner approval are clearly
            marked on the page.
          </p>
        </div>
      </section>

      <section className="section services-library-section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-rule" />
                The Services Library
              </div>
              <h2>
                Choose a chapter to <em>open the book.</em>
              </h2>
            </div>
            <p>
              Each book opens here. Use the chapter links for the full page or start an enquiry.
            </p>
          </div>
          <ServicesLibrary />
        </div>
      </section>

      {ifpProduct ? (
        <section className="section section-muted">
          <div className="container split-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-rule" />
                Featured Product
              </div>
              <h2>{ifpProduct.title}</h2>
              <p className="lead">{ifpProduct.summary}</p>
              <div className="hero-actions">
                <Link className="button button-primary" href={`/products/${ifpProduct.slug}`}>
                  Explore 65&quot; panel page <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  className="text-link"
                  href="/contact?service=digital-studio-setup&product=interactive-flat-panel-65"
                >
                  Request quote &amp; datasheet <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="page-hero-media">
              <Image
                src={ifpProduct.images[0].src}
                alt={ifpProduct.images[0].alt}
                fill
                sizes="(max-width: 820px) 100vw, 45vw"
              />
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
