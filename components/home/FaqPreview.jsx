import Link from 'next/link';
import FaqList from '@/components/site/FaqList';
import { FAQS } from '@/components/site/content';

const PICKS = [
  'How much does it cost to send something?',
  'When does the traveler get paid?',
  'How are travelers verified?',
  'What if my item never arrives?',
  'Can I earn money as a traveler?',
];

export default function FaqPreview() {
  const items = FAQS.filter((f) => PICKS.includes(f.q));
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="mx-auto grid max-w-site gap-10 px-5 md:px-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-[-0.015em] text-ink sm:text-[2.6rem] sm:leading-[1.1]">
            Questions people ask first
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Can’t find your answer?{' '}
            <Link href="/frequently-asked" className="font-medium text-indigo underline underline-offset-4">
              See all questions
            </Link>{' '}
            or{' '}
            <Link href="/contact-us" className="font-medium text-indigo underline underline-offset-4">
              contact us
            </Link>
            .
          </p>
        </div>
        <FaqList items={items} />
      </div>
    </section>
  );
}
