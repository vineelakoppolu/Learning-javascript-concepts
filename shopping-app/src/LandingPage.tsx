const IMG = {
  hero:
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&h=1100&fit=crop',
  cat1:
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=500&fit=crop',
  cat2:
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop',
  cat3:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop',
  cat4:
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
  p1: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop',
  p2: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=750&fit=crop',
  p3: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&h=750&fit=crop',
  p4: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=750&fit=crop',
  banner:
    'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&h=600&fit=crop',
} as const

const NAV = ['Home', 'Shop', 'Categories', 'Sale', 'About us']

const CATEGORIES = [
  { title: 'Women', img: IMG.cat1 },
  { title: 'Men', img: IMG.cat2 },
  { title: 'Accessories', img: IMG.cat3 },
  { title: 'Footwear', img: IMG.cat4 },
]

const PRODUCTS = [
  { name: 'Classic Tee', price: 49, tag: 'New', img: IMG.p1 },
  { name: 'Linen Shirt', price: 79, tag: null, img: IMG.p2 },
  { name: 'Leather Bag', price: 129, tag: 'Sale', img: IMG.p3 },
  { name: 'Warm Jacket', price: 189, tag: null, img: IMG.p4 },
]

function IconSearch(props: { className?: string }) {
  return (
    <svg
      className={props.className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  )
}

function IconCart(props: { className?: string }) {
  return (
    <svg
      className={props.className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    </svg>
  )
}

function IconHeart(props: { className?: string }) {
  return (
    <svg
      className={props.className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  )
}

function IconMenu(props: { className?: string }) {
  return (
    <svg
      className={props.className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Top bar */}
      <div className="bg-[#1a1a1a] px-4 py-2.5 text-center text-xs text-white sm:text-sm">
        Free shipping on orders over $50 · Spring sale — up to 40% off selected
        styles
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-lg p-2 text-zinc-700 lg:hidden"
              aria-label="Open menu"
            >
              <IconMenu className="h-6 w-6" />
            </button>
            <a href="#" className="text-xl font-bold tracking-tight text-zinc-900">
              SHOP<span className="text-rose-600">.</span>
            </a>
          </div>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3 lg:max-w-md lg:flex-initial">
            <div className="relative hidden min-w-0 flex-1 sm:block">
              <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                placeholder="Search products..."
                className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none ring-rose-500/20 focus:ring-2"
              />
            </div>
            <button
              type="button"
              className="rounded-full p-2 text-zinc-700 hover:bg-zinc-100 sm:hidden"
              aria-label="Search"
            >
              <IconSearch className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="rounded-full p-2 text-zinc-700 hover:bg-zinc-100"
              aria-label="Wishlist"
            >
              <IconHeart className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="relative rounded-full p-2 text-zinc-700 hover:bg-zinc-100"
              aria-label="Cart"
            >
              <IconCart className="h-6 w-6" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-semibold text-white">
                2
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:gap-12 md:py-16 lg:px-8 lg:py-20">
          <div className="order-2 md:order-1">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-rose-600">
              New collection
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              Style that fits{' '}
              <span className="text-rose-600">your life</span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-zinc-600 sm:text-lg">
              Discover curated pieces for every occasion. Quality fabrics, fair
              prices, and looks you will wear on repeat.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#shop"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Shop now
              </a>
              <a
                href="#categories"
                className="inline-flex items-center justify-center rounded-full border-2 border-zinc-900 px-8 py-3.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
              >
                View categories
              </a>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-zinc-100 pt-8 sm:max-w-md">
              <div>
                <dt className="text-2xl font-bold text-zinc-900">12k+</dt>
                <dd className="text-xs text-zinc-500 sm:text-sm">Happy customers</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-zinc-900">500+</dt>
                <dd className="text-xs text-zinc-500 sm:text-sm">Products</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-zinc-900">24/7</dt>
                <dd className="text-xs text-zinc-500 sm:text-sm">Support</dd>
              </div>
            </dl>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative mx-auto aspect-[4/5] max-h-[520px] w-full max-w-2xl overflow-hidden rounded-2xl bg-zinc-100 shadow-2xl shadow-zinc-200/50 md:max-h-none">
              <img
                src={IMG.hero}
                alt="Fashion store interior"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/90 p-4 shadow-lg backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
                <p className="text-sm font-semibold text-zinc-900">
                  Limited weekend offer
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  Extra 15% off with code SAVE15
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="border-t border-zinc-200/80 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
                Shop by category
              </h2>
              <p className="mt-2 text-zinc-600">
                Find what you&apos;re looking for in one place.
              </p>
            </div>
            <a
              href="#"
              className="mt-2 text-sm font-semibold text-rose-600 hover:underline sm:mt-0"
            >
              See all categories →
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {CATEGORIES.map((c) => (
              <a
                key={c.title}
                href="#"
                className="group relative overflow-hidden rounded-2xl bg-zinc-100 shadow-sm ring-1 ring-zinc-200/60 transition hover:shadow-md hover:ring-rose-200"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={c.img}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                <span className="absolute bottom-4 left-4 text-lg font-semibold text-white">
                  {c.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section id="shop" className="bg-[#fafafa] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
              Featured products
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-zinc-600">
              Hand-picked favorites from this week&apos;s drop.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p) => (
              <article
                key={p.name}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/60 transition hover:shadow-lg"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {p.tag && (
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        p.tag === 'Sale'
                          ? 'bg-rose-600 text-white'
                          : 'bg-white text-zinc-900 shadow'
                      }`}
                    >
                      {p.tag}
                    </span>
                  )}
                  <button
                    type="button"
                    className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md opacity-0 transition group-hover:opacity-100"
                    aria-label="Add to wishlist"
                  >
                    <IconHeart className="h-5 w-5 text-zinc-700" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-zinc-900">{p.name}</h3>
                  <p className="mt-1 text-lg font-bold text-zinc-900">
                    ${p.price}
                  </p>
                  <button
                    type="button"
                    className="mt-4 w-full rounded-full bg-zinc-900 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Promo banner */}
      <section className="relative mx-auto max-w-7xl px-4 pb-14 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={IMG.banner}
            alt=""
            className="h-64 w-full object-cover sm:h-80 lg:h-96"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
          <div className="absolute inset-0 flex flex-col items-start justify-center px-6 py-8 sm:px-12 lg:px-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-rose-300">
              Members only
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
              Join the club for early access &amp; exclusive drops
            </h2>
            <a
              href="#newsletter"
              className="mt-6 inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100"
            >
              Join now
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        id="newsletter"
        className="border-t border-zinc-200 bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
            Stay in the loop
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-zinc-600">
            Get new arrivals, offers, and style tips. Unsubscribe anytime.
          </p>
          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row sm:items-stretch"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="Your email address"
              className="min-h-12 flex-1 rounded-full border border-zinc-200 bg-zinc-50 px-5 text-sm outline-none ring-rose-500/20 focus:ring-2"
            />
            <button
              type="submit"
              className="rounded-full bg-rose-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-900 text-zinc-300">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-lg font-bold text-white">
                SHOP<span className="text-rose-500">.</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed">
                Modern essentials for everyday life. Designed with care, shipped
                worldwide.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white">
                Shop
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    New in
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Women
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Men
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Sale
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white">
                Help
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Shipping
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-white">
                Legal
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-zinc-800 pt-8 text-center text-xs text-zinc-500">
            © {new Date().getFullYear()} SHOP. Demo landing page — not affiliated
            with Figma file.
          </div>
        </div>
      </footer>
    </div>
  )
}
