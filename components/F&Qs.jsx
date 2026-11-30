import Link from 'next/link';
import PageIntro from './site/PageIntro';
import FaqList from './site/FaqList';
import DownloadBand from './site/DownloadBand';
import { CONTACT, FAQS } from './site/content';

export default function FrequentlyAsked() {
  return (
    <>
      <PageIntro title="Frequently asked questions">
        How sending and traveling with Hatly works, what it costs, and what happens if something goes wrong.
      </PageIntro>

      <section className="bg-paper py-16 lg:py-24">
        <div className="mx-auto grid max-w-site gap-12 px-5 md:px-8 lg:grid-cols-[2fr_1fr] lg:gap-16">
          <FaqList items={FAQS} />

          <aside className="h-fit rounded-3xl bg-white p-7 shadow-[inset_0_0_0_1px_#DFE1F0] lg:sticky lg:top-28">
            <h2 className="text-lg font-semibold text-ink">Still have a question?</h2>
            <p className="mt-2 leading-relaxed text-ink-muted">
              Our support team answers by email and WhatsApp.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="rounded-full bg-indigo px-5 py-3 text-center font-semibold text-white hover:bg-indigo-deep"
              >
                Email {CONTACT.email}
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-5 py-3 text-center font-semibold text-indigo shadow-[inset_0_0_0_2px_#4141DA] hover:bg-indigo-soft"
              >
                Message us on WhatsApp
              </a>
            </div>
            <p className="mt-6 text-sm text-ink-muted">
              The full rules are in our{' '}
              <Link href="/terms-of-service" className="text-indigo underline underline-offset-4">terms</Link> and{' '}
              <Link href="/refund-policy" className="text-indigo underline underline-offset-4">refund policy</Link>.
            </p>
          </aside>
        </div>
      </section>

      <DownloadBand />
    </>
  );
}
