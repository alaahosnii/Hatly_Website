import type { Metadata } from 'next';
import About from '@/components/About';

export default function AboutUs() {
  return <About />;
}

export const metadata: Metadata = {
  title: 'About us',
  description: 'How Hatly started and the team building a safer way to get items from abroad with travelers.',
};
