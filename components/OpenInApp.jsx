import StoreBadges from './site/StoreBadges';

const COPY = {
  shipment: {
    title: 'View this shipment in Hatly',
    body: 'This shipment lives in the Hatly app. Open it there to see the details and offer to carry it.',
  },
  trip: {
    title: 'View this trip in Hatly',
    body: 'This trip lives in the Hatly app. Open it there to see the details and send your shipment with this traveler.',
  },
};

/**
 * Landing page for shared shipment / trip links (www.hatly.tech/shipments/{id}, /trips/{id}).
 * With the app installed, the OS opens the app and this page is never shown.
 */
export default function OpenInApp({ kind, id }) {
  const { title, body } = COPY[kind];
  const appLink = `hatly://${kind}/${encodeURIComponent(id)}`;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-site px-5 pb-20 pt-14 md:px-8 lg:pt-20">
        <h1 className="max-w-3xl text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[3.2rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">{body}</p>

        <a
          href={appLink}
          className="mt-8 inline-flex h-14 items-center rounded-xl bg-indigo px-6 text-lg font-semibold text-white transition-colors hover:bg-indigo-deep"
        >
          Open in the Hatly app
        </a>

        <p className="mt-10 text-base text-ink-muted">Don&apos;t have the app yet?</p>
        <StoreBadges className="mt-4" />
      </div>
    </section>
  );
}
