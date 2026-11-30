import type { Metadata } from 'next';
import Feedback from '@/components/Feedback';

export default function FeedbackPage() {
  return <Feedback />;
}

export const metadata: Metadata = {
  title: 'Send feedback',
  description: 'Tell the Hatly team what to improve.',
};
