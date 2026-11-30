import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { STORE_LINKS } from './content';

const STORES = [
  { href: STORE_LINKS.appStore, Icon: FaApple, small: 'Download on the', big: 'App Store' },
  { href: STORE_LINKS.googlePlay, Icon: FaGooglePlay, small: 'Get it on', big: 'Google Play' },
];

/**
 * App Store / Google Play buttons.
 * tone="dark" → black badges (for light backgrounds), tone="light" → white badges (for indigo/ink backgrounds).
 */
export default function StoreBadges({ tone = 'dark', className = '' }) {
  const skin =
    tone === 'light'
      ? 'bg-white text-ink hover:bg-indigo-soft'
      : 'bg-ink text-white hover:bg-indigo-deep';

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {STORES.map(({ href, Icon, small, big }) => (
        <a
          key={big}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${small} ${big} (opens in a new tab)`}
          className={`inline-flex h-14 items-center gap-3 rounded-xl px-5 transition-colors ${skin}`}
        >
          <Icon aria-hidden className="text-[26px]" />
          <span className="flex flex-col leading-none">
            <span className="text-[11px] opacity-80">{small}</span>
            <span className="mt-1 text-lg font-semibold">{big}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
