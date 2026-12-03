export function SectionHead({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="reveal mb-10 max-w-2xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {text && <p className="mt-3 text-lg text-muted">{text}</p>}
    </div>
  );
}

export function PageHero({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <section className="hero-bg border-b border-line">
      <div className="wrap py-14 md:py-20">
        {children}
        <h1 className="font-display text-4xl leading-tight text-ink md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>}
      </div>
    </section>
  );
}
