import type { Metadata } from 'next';
import { ServiceLibraryDetail } from '@/components/service-library-detail';
import { getServiceLibraryItem } from '@/lib/content';

const service = getServiceLibraryItem('lms-testing-platform')!;

export const metadata: Metadata = {
  title: 'LMS & Testing Platform | eDataXpress Services',
  description:
    'LMS and testing platform service details from eDataXpress are pending owner approval.',
  alternates: { canonical: service.href },
  openGraph: {
    title: 'LMS & Testing Platform | eDataXpress',
    description:
      'LMS and testing platform service details from eDataXpress are pending owner approval.',
    url: service.href,
  },
};

export default function LmsTestingPlatformPage() {
  return <ServiceLibraryDetail service={service} />;
}
