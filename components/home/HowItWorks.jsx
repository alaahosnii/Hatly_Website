'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { STEPS } from '@/components/site/content';

const TABS = [
  {
    id: 'sender',
    label: 'I’m sending something',
    intro: 'Get things from abroad without paying courier prices.',
    image: { src: '/site/phone-search.png', w: 522, h: 1022, alt: 'Searching for shipments by route in the Hatly app' },
  },
  {
    id: 'traveler',
    label: 'I’m traveling',
    intro: 'Use the spare room in your luggage to earn on trips you’re already taking.',
    image: { src: '/site/phone-shipment.png', w: 392, h: 770, alt: 'Shipment details from Amman to Cairo with a $102 reward' },
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState('sender');
  const tabRefs = useRef([]);
  const tab = TABS.find((t) => t.id === active);
  const steps = STEPS[active];

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length;
    setActive(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="how-it-works" className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-[-0.015em] text-ink sm:text-[2.6rem] sm:leading-[1.1]">
            How Hatly works
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Every delivery is a deal between two people: someone who needs an item, and a traveler on the
            same route. Pick your side.
          </p>
        </div>

        <div role="tablist" aria-label="Choose your side" className="mt-10 inline-flex rounded-full bg-white p-1.5 shadow-[inset_0_0_0_1px_#DFE1F0]">
          {TABS.map((t, i) => {
            const selected = t.id === active;
            return (
              <button
                key={t.id}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={selected}
                aria-controls="how-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 sm:text-base ${
                  selected ? 'bg-indigo text-white' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div
          id="how-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="mt-12 grid items-start gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20"
        >
          <div>
            <p className="mb-8 text-xl font-medium text-ink">{tab.intro}</p>
            {/* The route: each step is a stop on the line */}
            <ol className="relative">
              {steps.map((s, i) => {
                const last = i === steps.length - 1;
                return (
                  <li key={s.title} className="relative grid grid-cols-[44px_1fr] gap-5 pb-9 last:pb-0">
                    {!last && (
                      <span
                        aria-hidden
                        className="absolute left-[21px] top-11 h-[calc(100%-2.75rem)] border-l-2 border-dotted border-indigo/40"
                      />
                    )}
                    <span
                      className={`z-10 grid h-11 w-11 place-items-center rounded-full text-sm font-bold ${
                        last ? 'bg-indigo text-white' : 'bg-white text-indigo shadow-[inset_0_0_0_2px_#4141DA]'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="pt-2">
                      <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                      <p className="mt-1.5 max-w-[34rem] leading-relaxed text-ink-muted">{s.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="hidden justify-center lg:sticky lg:top-28 lg:flex">
            <Image
              key={tab.image.src}
              src={tab.image.src}
              alt={tab.image.alt}
              width={tab.image.w}
              height={tab.image.h}
              className="h-auto w-[300px] drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
