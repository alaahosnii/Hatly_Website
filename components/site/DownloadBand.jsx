import StoreBadges from './StoreBadges';

export default function DownloadBand() {
  return (
    <section id="download" className="bg-paper px-5 pb-20 md:px-8 lg:pb-28">
      <div className="relative mx-auto max-w-site overflow-hidden rounded-[2rem] bg-indigo px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <path d="M -20 360 C 300 380, 520 80, 820 120 S 1150 40, 1240 20" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2.5" strokeDasharray="1 11" strokeLinecap="round" />
        </svg>
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-bold tracking-[-0.015em] sm:text-[2.6rem] sm:leading-[1.1]">
            Your next order or your next trip starts in the app
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Download Hatly, create your account, and post a request or add a trip in a few minutes.
          </p>
          <StoreBadges tone="light" className="mt-8" />
        </div>
      </div>
    </section>
  );
}
