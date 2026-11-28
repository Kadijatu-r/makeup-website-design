import Image from 'next/image'

const products = [
  {
    name: 'Velvet Rose Lipstick',
    category: 'Lips',
    price: 24,
    image: '/images/lipstick.png',
    alt: 'Deep rose satin lipstick in a gold case',
  },
  {
    name: 'Peach Petal Blush',
    category: 'Cheeks',
    price: 28,
    image: '/images/blush.png',
    alt: 'Open peach pink powder blush compact',
  },
  {
    name: 'Second Skin Foundation',
    category: 'Face',
    price: 38,
    image: '/images/foundation.png',
    alt: 'Frosted glass foundation bottle with a nude swatch',
  },
  {
    name: 'Golden Hour Palette',
    category: 'Eyes',
    price: 42,
    image: '/images/palette.png',
    alt: 'Eyeshadow palette of nine warm neutral shades',
  },
]

export function ProductGrid() {
  return (
    <section id="shop" className="scroll-mt-20 bg-card py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-4xl">Bestsellers</h2>
            <p className="mt-2 text-muted-foreground">
              The essentials our community can&apos;t stop reaching for.
            </p>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {products.map((product) => (
            <li key={product.name}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
                  {product.category}
                </p>
                <h3 className="mt-1 font-medium">{product.name}</h3>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <span className="text-sm">${product.price}</span>
                  <button
                    type="button"
                    className="rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    aria-label={`Add ${product.name} to bag`}
                  >
                    Add to bag
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
