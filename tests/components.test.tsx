import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { EnquiryForm } from '@/components/enquiry-form';
import { ProductDetailView } from '@/components/product-detail-view';
import { StudioRoomDiagram } from '@/components/studio-room-diagram';
import { ServicesLibrary } from '@/components/services-library';
import { SERVICE_LIBRARY, getProductBySlug } from '@/lib/content';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

describe('SiteHeader & SiteFooter', () => {
  it('renders transparent logo and toggles mobile menu via button and Escape', () => {
    render(<SiteHeader />);
    const logo = screen.getByAltText(/eDataXpress/i);
    expect(logo.getAttribute('src')).toContain('edataxpress-logo-transparent.png');

    const toggle = screen.getByRole('button', { name: /menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    const servicesButton = screen.getByRole('button', { name: /services/i });
    expect(servicesButton).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(servicesButton);
    expect(servicesButton).toHaveAttribute('aria-expanded', 'true');

    const studioLink = screen.getByRole('link', { name: /Digital Studio Setup/i });
    expect(studioLink).toHaveAttribute('href', '/services/digital-studio-setup');
    fireEvent.mouseLeave(servicesButton.closest('.nav-dropdown')!);
    expect(servicesButton).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(studioLink);
    expect(servicesButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.mouseEnter(servicesButton.closest('.nav-dropdown')!);
    expect(servicesButton).toHaveAttribute('aria-expanded', 'true');
    fireEvent.mouseDown(document.body);
    expect(servicesButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: /Privacy Policy/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Terms of Use/i })).not.toBeInTheDocument();
  });

  it('renders verified footer links, email, and established 2017 fact', () => {
    render(<SiteFooter />);
    expect(screen.getByText(/Est\. 2017/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /enquiry@edataxpress\.com/i })).toHaveAttribute(
      'href',
      'mailto:enquiry@edataxpress.com',
    );
    expect(screen.getByRole('link', { name: /Privacy Policy/i })).toHaveAttribute(
      'href',
      '/privacy-policy',
    );
    expect(screen.getByRole('link', { name: /Terms of Use/i })).toHaveAttribute('href', '/terms');
    expect(screen.getByRole('link', { name: /Digital Studio Setup/i })).toHaveAttribute(
      'href',
      '/services/digital-studio-setup',
    );
    expect(screen.getByRole('link', { name: /Interactive Flat Panel 65/i })).toHaveAttribute(
      'href',
      '/products/interactive-flat-panel-65',
    );
  });
});

describe('ProductDetailView', () => {
  it('omits specification table when datasheet specs are pending and passes product context to CTA', () => {
    const product = getProductBySlug('interactive-flat-panel-65')!;
    render(<ProductDetailView product={product} />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Interactive Flat Panel 65-Inch/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();

    const enquiryLinks = screen.getAllByRole('link', {
      name: /request.*datasheet|request.*quote/i,
    });
    expect(enquiryLinks.length).toBeGreaterThanOrEqual(1);
    expect(enquiryLinks[0]).toHaveAttribute(
      'href',
      '/contact?service=digital-studio-setup&product=interactive-flat-panel-65',
    );

    const viewButtons = screen.getAllByRole('button', { name: /View \d+:/i });
    expect(viewButtons.length).toBe(2);
    expect(viewButtons[0]).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(viewButtons[1]);
    expect(viewButtons[1]).toHaveAttribute('aria-pressed', 'true');
  });

  it('switches Digital Studio room schematic concepts interactively', () => {
    render(<StudioRoomDiagram />);
    expect(
      screen.getByRole('heading', { level: 3, name: 'Interactive Classroom Layout' }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Training & Recording Studio/i }));
    expect(
      screen.getByRole('heading', { level: 3, name: 'Lecture Recording & Training Studio' }),
    ).toBeInTheDocument();
  });

  it('renders grouped specifications table and datasheet download link when verified specs are supplied', () => {
    const baseProduct = getProductBySlug('interactive-flat-panel-65')!;
    render(
      <ProductDetailView
        product={{
          ...baseProduct,
          specStatus: 'datasheet-verified',
          brand: 'ExampleBrand',
          model: 'IFP-65-TEST',
          sku: 'SKU-65',
          datasheetUrl: '/docs/approved-ifp-65.pdf',
          specifications: [
            { group: 'Display', label: 'Diagonal Size', value: '65 inches' },
            { group: 'Warranty', label: 'On-site Support', value: 'As per contract' },
          ],
        }}
      />,
    );

    expect(screen.getByText(/ExampleBrand · IFP-65-TEST · SKU-65/i)).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Display — Diagonal Size')).toBeInTheDocument();
    expect(screen.getByText('65 inches')).toBeInTheDocument();
    const downloadLink = screen.getByRole('link', { name: /Download approved PDF datasheet/i });
    expect(downloadLink).toHaveAttribute('href', '/docs/approved-ifp-65.pdf');
  });
});

describe('ServicesLibrary', () => {
  it('starts with six selectable books and no open-book panel', () => {
    render(<ServicesLibrary />);

    const shelf = screen.getByRole('list', { name: /services library/i });
    expect(shelf).toBeInTheDocument();
    expect(shelf).toHaveClass('physical-book-stack');
    expect(within(shelf).getAllByRole('listitem')).toHaveLength(6);
    expect(screen.queryByRole('region', { name: /open book/i })).not.toBeInTheDocument();
    for (const service of SERVICE_LIBRARY) {
      const button = screen.getByRole('button', {
        name: `Open ${service.title} service details`,
      });
      expect(button).toHaveAttribute('aria-pressed', 'false');
      expect(button.tagName).toBe('BUTTON');
      expect(button).toHaveAttribute('tabindex', '0');
      const book = button.closest('[data-service-book]');
      expect(book).toHaveAttribute('data-service-book', service.slug);
      expect(book?.querySelector('.physical-book-spine-title')).toHaveTextContent(service.title);
      expect(book?.querySelector('.physical-book-page-block')).toBeInTheDocument();
      expect(book?.querySelector('.physical-book-front-cover')).toBeInTheDocument();
      expect(book?.querySelector('.physical-book-top-edge')).toBeInTheDocument();
      expect(book?.querySelector('.physical-book-bottom-edge')).toBeInTheDocument();
      expect(book?.getAttribute('style')).toContain('--book-thickness');
    }
  });

  it.each(SERVICE_LIBRARY)(
    'opens and closes the $title book with its route and enquiry links',
    async (service) => {
      render(<ServicesLibrary />);

      fireEvent.click(
        screen.getByRole('button', { name: `Open ${service.title} service details` }),
      );

      const shelf = screen.getByRole('list', { name: /services library/i });
      expect(within(shelf).getAllByRole('listitem')).toHaveLength(5);
      expect(
        screen.queryByRole('button', { name: `Open ${service.title} service details` }),
      ).not.toBeInTheDocument();
      const openBook = screen.getByRole('region', { name: service.title });
      expect(openBook).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: service.title })).toBeInTheDocument();
      expect(openBook.querySelector('.physical-open-hinged-back')).toBeNull();
      expect(openBook.querySelector('.physical-open-right-page h2')).toHaveTextContent(
        service.title,
      );
      expect(screen.getByRole('link', { name: /Explore Service/i })).toHaveAttribute(
        'href',
        service.href,
      );
      expect(screen.getByRole('link', { name: /Enquire Now/i })).toHaveAttribute(
        'href',
        `/contact?service=${service.slug}`,
      );

      fireEvent.click(screen.getByRole('button', { name: `Close ${service.title} book` }));
      expect(openBook).toHaveAttribute('data-phase', 'closing');
      fireEvent(openBook, new Event('animationend', { bubbles: true }));
      expect(within(shelf).getAllByRole('listitem')).toHaveLength(6);
      expect(screen.queryByRole('region', { name: /open book/i })).not.toBeInTheDocument();
    },
  );

  it('restores the previous book and opens another after the spread closes', async () => {
    render(<ServicesLibrary />);
    fireEvent.click(screen.getByRole('button', { name: 'Open Publication service details' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open DTP service details' }));

    expect(screen.getByRole('region', { name: 'Publication' })).toHaveAttribute(
      'data-phase',
      'closing',
    );
    fireEvent(
      screen.getByRole('region', { name: 'Publication' }),
      new Event('animationend', { bubbles: true }),
    );
    await screen.findByRole('region', { name: 'DTP' });
    expect(
      screen.getByRole('button', { name: 'Open Publication service details' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Open DTP service details' }),
    ).not.toBeInTheDocument();
    expect(
      within(screen.getByRole('list', { name: /services library/i })).getAllByRole('listitem'),
    ).toHaveLength(5);
  });

  it('ignores duplicate close-completion events and keeps the new selection open', async () => {
    render(<ServicesLibrary />);
    fireEvent.click(screen.getByRole('button', { name: 'Open Publication service details' }));
    const previousSpread = screen.getByRole('region', { name: 'Publication' });
    fireEvent.click(screen.getByRole('button', { name: 'Open Printing service details' }));

    fireEvent(previousSpread, new Event('animationend', { bubbles: true }));
    expect(await screen.findByRole('region', { name: 'Printing Solutions' })).toBeInTheDocument();
    fireEvent(previousSpread, new Event('animationend', { bubbles: true }));

    expect(screen.getByRole('region', { name: 'Printing Solutions' })).toBeInTheDocument();
    expect(screen.getAllByRole('region')).toHaveLength(1);
    expect(
      within(screen.getByRole('list', { name: /services library/i })).getAllByRole('listitem'),
    ).toHaveLength(5);
  });

  it('queues the latest stable service id during closing when switching rapidly', async () => {
    render(<ServicesLibrary />);
    fireEvent.click(screen.getByRole('button', { name: 'Open Publication service details' }));
    const publicationSpread = screen.getByRole('region', { name: 'Publication' });
    fireEvent.click(screen.getByRole('button', { name: 'Open Printing service details' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open Studio Setup service details' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open DTP service details' }));
    fireEvent(publicationSpread, new Event('animationend', { bubbles: true }));

    expect(await screen.findByRole('region', { name: 'DTP' })).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Printing Solutions' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Digital Studio Setup' })).not.toBeInTheDocument();
    expect(screen.getAllByRole('region')).toHaveLength(1);
    expect(
      within(screen.getByRole('list', { name: /services library/i })).getAllByRole('listitem'),
    ).toHaveLength(5);
  });

  it('moves focus into the open book and restores it to the selected book on close', async () => {
    render(<ServicesLibrary />);
    const publicationBook = screen.getByRole('button', {
      name: 'Open Publication service details',
    });
    publicationBook.focus();
    fireEvent.click(publicationBook);

    const heading = screen.getByRole('heading', { name: 'Publication' });
    expect(document.activeElement).toBe(heading);
    fireEvent.click(screen.getByRole('button', { name: 'Close Publication book' }));
    fireEvent(
      screen.getByRole('region', { name: 'Publication' }),
      new Event('animationend', { bubbles: true }),
    );
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Open Publication service details' }),
    );
  });
});

describe('EnquiryForm', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('preselects service/product context, validates client input, and submits to /api/enquiry', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          mode: 'staging',
          message: 'Enquiry received in staging mode.',
        }),
        { status: 202, headers: { 'content-type': 'application/json' } },
      ),
    );

    render(
      <EnquiryForm
        initialService="digital-studio-setup"
        initialProduct="interactive-flat-panel-65"
      />,
    );

    const serviceSelect = screen.getByLabelText(/Service interest/i) as HTMLSelectElement;
    expect(serviceSelect.value).toBe('digital-studio-setup');

    fireEvent.change(screen.getByLabelText(/Your name/i), { target: { value: 'Rohan Verma' } });
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: 'rohan@example.org' },
    });
    fireEvent.change(screen.getByLabelText(/Project details/i), {
      target: { value: 'Looking for a 65-inch interactive flat panel quotation for 3 rooms.' },
    });
    fireEvent.click(screen.getByLabelText(/I consent/i));
    fireEvent.submit(screen.getByRole('button', { name: /Send enquiry/i }).closest('form')!);

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalledWith(
        '/api/enquiry',
        expect.objectContaining({ method: 'POST' }),
      );
      expect(screen.getByRole('status')).toHaveTextContent(/received/i);
    });
  });

  it('preselects new DTP and LMS service enquiry contexts', () => {
    const { unmount } = render(<EnquiryForm initialService="dtp" />);
    expect(screen.getByLabelText(/Service interest/i)).toHaveValue('dtp');
    expect(screen.getByRole('option', { name: 'DTP' })).toBeInTheDocument();

    unmount();
    render(<EnquiryForm initialService="lms-testing-platform" />);
    expect(screen.getByLabelText(/Service interest/i)).toHaveValue('lms-testing-platform');
    expect(screen.getByRole('option', { name: 'LMS & Testing Platform' })).toBeInTheDocument();
  });

  it('shows accessible field validation errors and handles server failure gracefully', async () => {
    render(<EnquiryForm />);

    fireEvent.submit(screen.getByRole('button', { name: /Send enquiry/i }).closest('form')!);
    expect(screen.getByRole('status')).toHaveTextContent(/highlighted fields/i);
    expect(screen.getByLabelText(/Your name/i)).toHaveAttribute('aria-invalid', 'true');

    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network down'));
    fireEvent.change(screen.getByLabelText(/Your name/i), { target: { value: 'Kiran Nair' } });
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: 'kiran@example.org' },
    });
    fireEvent.change(screen.getByLabelText(/Project details/i), {
      target: { value: 'Enquiring about print production specs for 500 copies.' },
    });
    fireEvent.click(screen.getByLabelText(/I consent/i));
    fireEvent.submit(screen.getByRole('button', { name: /Send enquiry/i }).closest('form')!);

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/network error/i);
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: false,
          errors: { form: 'Upstream enquiry destination is unavailable.' },
        }),
        { status: 502, headers: { 'content-type': 'application/json' } },
      ),
    );
    fireEvent.change(screen.getByLabelText(/Organization/i), {
      target: { value: 'Model School' },
    });
    fireEvent.change(screen.getByLabelText(/Phone/i), { target: { value: '+91 98111 22334' } });
    fireEvent.change(screen.getByLabelText(/Specific hardware/i), {
      target: { value: 'interactive-flat-panel-65' },
    });
    fireEvent.submit(screen.getByRole('button', { name: /Send enquiry/i }).closest('form')!);

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        /Upstream enquiry destination is unavailable/i,
      );
    });
  });
});
