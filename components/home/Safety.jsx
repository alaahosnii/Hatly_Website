import { SAFETY } from '@/components/site/content';

const MONEY_FLOW = [
  { label: 'You pay', note: 'When you accept an offer' },
  { label: 'Stripe holds it', note: 'The traveler can’t touch it yet' },
  { label: 'You enter your PIN', note: 'Only once the item is with you' },
  { label: 'Traveler is paid', note: 'The deal is complete' },
];

export default function Safety() {
  return (
    <section id="safety" className="bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-[-0.015em] sm:text-[2.6rem] sm:leading-[1.1]">
            Built so nobody has to trust blindly
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Handing a package to someone you just met takes trust. Hatly is designed so neither side has
            to rely on it alone.
          </p>
        </div>

        {/* Where your money is, step by step */}
        <div className="mt-14 rounded-3xl bg-white/[0.06] p-6 sm:p-10">
          <h3 className="text-lg font-semibold">Where your money is at every step</h3>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {MONEY_FLOW.map((m, i) => {
              const last = i === MONEY_FLOW.length - 1;
              return (
                <li key={m.label} className="relative lg:pr-6">
                  {!last && (
                    <span aria-hidden className="absolute left-3 top-3 hidden h-0 w-full border-t-2 border-dotted border-white/30 lg:block" />
                  )}
                  <span
                    aria-hidden
                    className={`relative z-10 block h-6 w-6 rounded-full ${
                      i === 1 ? 'bg-amber' : last ? 'bg-white' : 'bg-indigo shadow-[0_0_0_4px_rgba(65,65,218,0.35)]'
                    }`}
                  />
                  <p className="mt-4 font-semibold">{m.label}</p>
                  <p className="mt-1 text-sm text-white/60">{m.note}</p>
                </li>
              );
            })}
          </ol>
        </div>

        <ul className="mt-14 grid gap-x-16 sm:grid-cols-2">
          {SAFETY.map((s) => (
            <li key={s.title} className="border-t border-white/15 py-7">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 max-w-[30rem] leading-relaxed text-white/70">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
