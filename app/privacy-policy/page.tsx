import type { Metadata } from 'next';
import PrivacyPolicy from '@/components/PrivacyPolicy';

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Hatly collects, uses and protects your personal data.',
};
