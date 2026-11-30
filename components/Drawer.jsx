'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { STORE_LINKS } from './site/content';

// Site navigation. Add routes here.
const pages = [
  { name: 'How it works', path: '/#how-it-works' },
  { name: 'Safety', path: '/#safety' },
  { name: 'FAQs', path: '/frequently-asked' },
  { name: 'About', path: '/about-us' },
  { name: 'Contact', path: '/contact-us' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (path) => !path.includes('#') && pathname === path;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open ? 'border-line bg-white/95 backdrop-blur' : 'border-transparent bg-white/80 backdrop-blur'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-site items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="Hatly home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/mainLogo.png" alt="Hatly" className="h-14 w-auto -ml-3" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {pages.map((p) => (
            <Link
              key={p.path}
              href={p.path}
              aria-current={isActive(p.path) ? 'page' : undefined}
              className={`text-[15px] transition-colors hover:text-indigo ${
                isActive(p.path) ? 'font-semibold text-indigo' : 'text-ink-muted'
              }`}
            >
              {p.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#download"
            className="hidden rounded-full bg-indigo px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-deep sm:inline-block"
          >
            Get the app
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-indigo-soft lg:hidden"
          >
            {open ? <HiX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-white px-5 pb-6 pt-2 lg:hidden">
          <ul>
            {pages.map((p) => (
              <li key={p.path}>
                <Link
                  href={p.path}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 text-lg text-ink"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-3">
            <a href={STORE_LINKS.appStore} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-xl bg-ink py-3 text-center text-sm font-semibold text-white">
              App Store
            </a>
            <a href={STORE_LINKS.googlePlay} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-xl bg-ink py-3 text-center text-sm font-semibold text-white">
              Google Play
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
