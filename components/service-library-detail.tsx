import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { buildBreadcrumbJsonLd, type ServiceLibraryItem } from '@/lib/content';

export function ServiceLibraryDetail({ service }: { service: ServiceLibraryItem }) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: service.href },
  ];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <Breadcrumbs items={breadcrumbs} />
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Service chapter {service.chapter}
            </p>
            <h1>{service.title}</h1>
            <p className="lead">{service.intro}</p>
            <p className="service-detail-pending">
              Detailed service scope and deliverables are pending owner approval.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href={`/contact?service=${service.slug}`}>
                Enquire about {service.title} <span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href="/services">
                Back to all services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="page-hero-media">
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              priority
              sizes="(max-width: 820px) 100vw, 45vw"
            />
            <span className="page-hero-stamp">DETAILS PENDING APPROVAL</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container service-detail-placeholder">
          <div className="eyebrow">
            <span className="eyebrow-rule" />
            Content placeholder
          </div>
          <h2>Service details are pending owner approval.</h2>
          <p className="lead">
            This page is reserved for confirmed information about {service.title}. No service
            capabilities, platform features, or delivery commitments are published here yet.
          </p>
        </div>
      </section>
    </>
  );
}
