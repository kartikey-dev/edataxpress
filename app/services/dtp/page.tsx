import type { Metadata } from 'next';
import { ServiceLibraryDetail } from '@/components/service-library-detail';
import { getServiceLibraryItem } from '@/lib/content';

const service = getServiceLibraryItem('dtp')!;

export const metadata: Metadata = {
  title: 'DTP | eDataXpress Services',
  description: 'DTP service details from eDataXpress are pending owner approval.',
  alternates: { canonical: service.href },
  openGraph: {
    title: 'DTP | eDataXpress',
    description: 'DTP service details from eDataXpress are pending owner approval.',
    url: service.href,
  },
};

export default function DtpPage() {
  return <ServiceLibraryDetail service={service} />;
}
