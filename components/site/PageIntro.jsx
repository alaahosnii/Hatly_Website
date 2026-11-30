/** Standard heading block for inner pages. */
export default function PageIntro({ title, children }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-site px-5 pb-14 pt-14 md:px-8 lg:pb-20 lg:pt-20">
        <h1 className="max-w-3xl text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[3.2rem]">
          {title}
        </h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">{children}</div>}
      </div>
    </section>
  );
}
