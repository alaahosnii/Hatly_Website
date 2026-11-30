import Link from 'next/link';
import { COST_LINES, PROHIBITED, REFUND_FULL } from '@/components/site/content';

export default function Costs() {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-[-0.015em] text-ink sm:text-[2.6rem] sm:leading-[1.1]">
            What you pay, and when you get it back
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            No subscriptions and no hidden charges. You see the full total before you pay.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Receipt */}
          <div className="rounded-3xl border border-line bg-paper p-6 sm:p-9">
            <h3 className="text-lg font-semibold text-ink">Your total is made of</h3>
            <dl className="mt-6">
              {COST_LINES.map((c) => (
                <div key={c.label} className="flex flex-col gap-1 border-b border-dashed border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="font-medium text-ink">{c.label}</dt>
                  <dd className="text-sm text-ink-muted sm:text-right">{c.note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted">
              You pay this once, when you accept a traveler’s offer. It stays held until you confirm delivery.
            </p>
          </div>

          {/* Refunds */}
          <div className="rounded-3xl border border-line p-6 sm:p-9">
            <h3 className="text-lg font-semibold text-ink">You get a full refund if</h3>
            <ul className="mt-6 space-y-4">
              {REFUND_FULL.map((r) => (
                <li key={r} className="flex gap-3 text-ink">
                  <svg className="mt-1 h-4 w-4 shrink-0 text-indigo" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted">
              Approved refunds arrive within 5–10 business days. Once you enter your PIN the payment is
              final, so only enter it after you have the item.{' '}
              <Link href="/refund-policy" className="font-medium text-indigo underline underline-offset-4">
                Read the refund policy
              </Link>
            </p>
          </div>
        </div>

        {/* Not allowed */}
        <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-amber-soft p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
          <h3 className="shrink-0 text-lg font-semibold text-ink">Never allowed on Hatly</h3>
          <ul className="flex flex-wrap gap-2">
            {PROHIBITED.map((p) => (
              <li key={p} className="rounded-full bg-white px-3.5 py-1.5 text-sm text-ink">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
