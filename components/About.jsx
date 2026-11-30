import PageIntro from './site/PageIntro';
import DownloadBand from './site/DownloadBand';

const BELIEFS = [
  {
    title: 'Trips are already happening',
    body: 'Thousands of people fly every day with room to spare in their luggage. Using that space is cheaper for senders and needs no extra trips.',
  },
  {
    title: 'Trust should be built in, not assumed',
    body: 'That is why travelers verify their identity and trip, payments are held until delivery, and a PIN closes every deal.',
  },
  {
    title: 'Both sides should come out ahead',
    body: 'Senders get items they can’t easily buy at home. Travelers earn on trips they were taking anyway.',
  },
];

export default function About() {
  return (
    <>
      <PageIntro title="Getting things from abroad shouldn’t depend on who you know">
        Most of us have asked a friend or relative to bring something back from a trip. Hatly turns that
        favour into a safe, paid service between strangers.
      </PageIntro>

      <section className="bg-paper py-16 lg:py-24">
        <div className="mx-auto grid max-w-site gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.015em] text-ink">How Hatly started</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-muted">
              <p>
                Hatly began at the Information Technology Institute (ITI) in Egypt, where six developers met
                during an intensive code camp. We were frustrated by how slow and expensive it was to get
                everyday items from other countries.
              </p>
              <p>
                What started as our graduation project became a product: an app that matches people who need
                something with travelers already flying that route, and handles the payment and trust between
                them.
              </p>
            </div>
          </div>

          <ul className="space-y-0">
            {BELIEFS.map((b) => (
              <li key={b.title} className="border-t border-line py-7 first:border-t-0 first:pt-0 lg:first:pt-2">
                <h3 className="text-xl font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DownloadBand />
    </>
  );
}
