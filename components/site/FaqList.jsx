/** Accessible accordion built on native <details>, so it works without JavaScript. */
export default function FaqList({ items }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map(({ q, a }) => (
        <details key={q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {q}
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-soft text-indigo transition-transform group-open:rotate-45"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <p className="max-w-[42rem] pb-6 pr-12 leading-relaxed text-ink-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}
