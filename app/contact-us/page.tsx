import type { Metadata } from 'next';
import Contact from '@/components/Contact';

export default function ContactUs() {
  return <Contact />;
}

export const metadata: Metadata = {
  title: 'Contact us',
  description: 'Reach Hatly support by email, WhatsApp or phone.',
};
