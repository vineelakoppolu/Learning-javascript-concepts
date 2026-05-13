const heroImage =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85&auto=format&fit=crop'

export function Hero() {
  return (
    <section className="bg-[var(--color-hero-bg)]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-12 sm:gap-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">
        <div className="order-2 text-left lg:order-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)] sm:mb-4 sm:text-sm">
            New collection
          </p>
          <h1 className="mb-4 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-[var(--color-ink)] sm:mb-5 sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
            Discover your style
          </h1>
          <p className="mb-8 max-w-md text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            Curated looks for every season. Shop the latest arrivals with free
            shipping on orders over $50.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="inline-flex min-h-12 min-w-[140px] items-center justify-center rounded-none bg-[var(--color-ink)] px-8 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90"
            >
              Shop now
            </a>
            <a
              href="#"
              className="text-sm font-semibold text-[var(--color-ink)] underline-offset-4 transition-colors hover:underline"
            >
              View lookbook
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 sm:aspect-[5/4] lg:aspect-[6/5]">
            <img
              src={heroImage}
              alt="Clothing racks in a bright retail store"
              className="h-full w-full object-cover"
              width={800}
              height={667}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
