import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { CONTACT, SOCIAL, STORE_LINKS } from './site/content';

const COLUMNS = [
  {
    title: 'Hatly',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Safety', href: '/#safety' },
      { label: 'Pricing and refunds', href: '/#pricing' },
      { label: 'About us', href: '/about-us' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'FAQs', href: '/frequently-asked' },
      { label: 'Contact us', href: '/contact-us' },
      { label: 'Send feedback', href: '/feedback' },
    ],
  },
  {
    title: 'Get the app',
    links: [
      { label: 'App Store', href: STORE_LINKS.appStore, external: true },
      { label: 'Google Play', href: STORE_LINKS.googlePlay, external: true },
    ],
  },
];

const SOCIALS = [
  { label: 'Hatly on Facebook', href: SOCIAL.facebook, Icon: FaFacebookF },
  { label: 'Hatly on X', href: SOCIAL.x, Icon: FaXTwitter },
  { label: 'Hatly on Instagram', href: SOCIAL.instagram, Icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-site px-5 pb-10 pt-16 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="text-2xl font-bold">hatly</p>
            <p className="mt-3 max-w-xs text-white/65">
              Items from abroad, carried by verified travelers already flying your way.
            </p>
            <address className="mt-8 space-y-2 not-italic text-white/80">
              <p>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white hover:underline">
                  {CONTACT.email}
                </a>
              </p>
              <p>
                <a href={`tel:${CONTACT.phone}`} className="hover:text-white hover:underline">
                  {CONTACT.phone}
                </a>
              </p>
              <p>{CONTACT.city}</p>
              <p>Tax Registration No.: {CONTACT.taxNumber}</p>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="text-sm font-semibold text-white/50">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white hover:underline">
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="text-white/85 hover:text-white hover:underline">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-6 border-t border-white/15 pt-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Hatly. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/privacy-policy" className="hover:text-white hover:underline">Privacy policy</Link>
            <Link href="/terms-of-service" className="hover:text-white hover:underline">Terms of service</Link>
            <Link href="/refund-policy" className="hover:text-white hover:underline">Refund policy</Link>
            <span className="flex gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-indigo"
                >
                  <Icon size={15} aria-hidden />
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
