import type { Metadata } from 'next';
import FrequentlyAsked from '@/components/F&Qs';

export default function FrequentlyAskedPage() {
  return <FrequentlyAsked />;
}

export const metadata: Metadata = {
  title: 'FAQs',
  description: 'Answers about costs, payments, traveler verification, refunds and what you can send with Hatly.',
};
