import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';
import PageIntro from './site/PageIntro';
import { CONTACT } from './site/content';

const CHANNELS = [
  {
    Icon: HiOutlineMail,
    title: 'Email',
    detail: CONTACT.email,
    note: 'Best for account questions and anything that needs screenshots.',
    href: `mailto:${CONTACT.email}`,
    action: 'Send an email',
  },
  {
    Icon: FaWhatsapp,
    title: 'WhatsApp',
    detail: CONTACT.phone,
    note: 'Quick questions about using the app.',
    href: CONTACT.whatsapp,
    action: 'Open WhatsApp',
    external: true,
  },
  {
    Icon: HiOutlinePhone,
    title: 'Phone',
    detail: CONTACT.phone,
    note: 'When you would rather talk it through.',
    href: `tel:${CONTACT.phone}`,
    action: 'Call us',
  },
];

export default function ContactUs() {
  return (
    <>
      <PageIntro title="Contact us">
        Questions about the app, a shipment or a trip? Our support team is a message away.
      </PageIntro>

      <section className="bg-paper py-16 lg:py-24">
        <div className="mx-auto max-w-site px-5 md:px-8">
          <ul className="grid gap-6 md:grid-cols-3">
            {CHANNELS.map(({ Icon, title, detail, note, href, action, external }) => (
              <li key={title} className="flex flex-col rounded-3xl bg-white p-7 shadow-[inset_0_0_0_1px_#DFE1F0]">
                <Icon aria-hidden className="text-3xl text-indigo" />
                <h2 className="mt-5 text-lg font-semibold text-ink">{title}</h2>
                <p className="mt-1 font-medium text-ink">{detail}</p>
                <p className="mt-2 flex-1 leading-relaxed text-ink-muted">{note}</p>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="mt-6 self-start rounded-full bg-indigo px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-deep"
                >
                  {action}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-7 shadow-[inset_0_0_0_1px_#DFE1F0]">
              <h2 className="text-lg font-semibold text-ink">Problem with a delivery?</h2>
              <p className="mt-2 leading-relaxed text-ink-muted">
                Open a support request from the deal inside the app. It keeps the shipment details and your
                messages together, so our team can review the case faster.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-7 shadow-[inset_0_0_0_1px_#DFE1F0]">
              <h2 className="text-lg font-semibold text-ink">Company details</h2>
              <p className="mt-3 text-ink-muted">Hatly, {CONTACT.city}</p>
              <p className="mt-1 text-ink-muted">
                Tax Registration No.: <span className="font-medium text-ink">{CONTACT.taxNumber}</span>
              </p>
              <p className="mt-4 text-sm text-ink-muted">
                Have an idea for the app?{' '}
                <Link href="/feedback" className="text-indigo underline underline-offset-4">Send us feedback</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
