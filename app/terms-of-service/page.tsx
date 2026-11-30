import type { Metadata } from 'next';
import TermsOfService from '@/components/TermsOfService';

export default function TermsOfServicePage() {
  return <TermsOfService />;
}

export const metadata: Metadata = {
  title: 'Terms of service',
  description: 'The terms that govern using Hatly as a shopper or traveler.',
};
