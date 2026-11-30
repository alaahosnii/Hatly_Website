import Image from 'next/image';
import StoreBadges from '@/components/site/StoreBadges';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-site items-center gap-12 px-5 pb-16 pt-12 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="max-w-xl">
          <h1 className="text-[2.6rem] font-bold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem] lg:text-[4rem]">
            Ship with travelers already flying your way.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-muted">
            Need something from another country? Post it on Hatly and a verified traveler on that
            route brings it in their luggage. They’re paid only after it’s in your hands.
          </p>
          <StoreBadges className="mt-9" />
          <p className="mt-4 text-sm text-ink-muted">Free on iPhone and Android.</p>
        </div>

        <RoutePanel />
      </div>
    </section>
  );
}

/** Indigo panel with the app screenshot and a flight path drawn across it — the page's signature moment. */
function RoutePanel() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:mr-0">
      <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] bg-indigo">
        {/* Flight path */}
        <svg viewBox="0 0 500 600" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <mask id="hero-route-reveal">
              <path
                d="M -20 520 C 120 420, 140 160, 330 120 S 520 60, 540 40"
                fill="none"
                stroke="#fff"
                strokeWidth="10"
                pathLength="1"
                className="hero-route"
              />
            </mask>
          </defs>
          <path
            d="M -20 520 C 120 420, 140 160, 330 120 S 520 60, 540 40"
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="2.5"
            strokeDasharray="1 11"
            strokeLinecap="round"
            mask="url(#hero-route-reveal)"
          />
          <circle cx="330" cy="120" r="6" fill="#fff" className="hero-stop" />
        </svg>
        <Image
          src="/site/phone-search.png"
          alt="The Hatly app searching for shipments from the United States to Egypt"
          width={522}
          height={1022}
          priority
          className="absolute bottom-[-18%] left-1/2 w-[62%] -translate-x-1/2 drop-shadow-2xl"
        />
      </div>

      {/* Route ticket, values taken from a real shipment screen in the app */}
      <div className="absolute left-3 top-6 w-[230px] rounded-2xl bg-white p-4 shadow-[0_18px_40px_-12px_rgba(21,21,58,0.35)] sm:-left-10">
        <div className="flex items-center justify-between text-ink">
          <div>
            <p className="text-xs text-ink-muted">From</p>
            <p className="font-semibold">Amman</p>
          </div>
          <svg width="56" height="12" viewBox="0 0 56 12" aria-hidden>
            <line x1="2" y1="6" x2="54" y2="6" stroke="#4141DA" strokeWidth="1.5" strokeDasharray="2 4" strokeLinecap="round" />
            <circle cx="2" cy="6" r="2.5" fill="#4141DA" />
            <circle cx="54" cy="6" r="2.5" fill="#4141DA" />
          </svg>
          <div className="text-right">
            <p className="text-xs text-ink-muted">To</p>
            <p className="font-semibold">Cairo</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
          <div>
            <p className="text-xs text-ink-muted">Traveler reward</p>
            <p className="font-semibold text-ink">$102</p>
          </div>
          <span className="rounded-full bg-amber-soft px-2.5 py-1 text-xs font-medium text-[#8A5A0B]">
            Payment held
          </span>
        </div>
      </div>

      <style>{`
        .hero-route { stroke-dasharray: 1; stroke-dashoffset: 1; animation: hero-draw 1.8s ease-out 0.2s forwards; }
        .hero-stop { opacity: 0; animation: hero-pop 0.4s ease-out 1.6s forwards; }
        @keyframes hero-draw { to { stroke-dashoffset: 0; } }
        @keyframes hero-pop { to { opacity: 1; } }
      `}</style>
    </div>
  );
}
