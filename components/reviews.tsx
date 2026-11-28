import { Star } from 'lucide-react'

const reviews = [
  {
    quote:
      'The Velvet Rose lipstick is my everyday shade now. Creamy, long-lasting and never drying.',
    name: 'Amara J.',
  },
  {
    quote:
      'Finally a foundation that looks like real skin. I get compliments every time I wear it.',
    name: 'Sofia L.',
  },
  {
    quote:
      'The Golden Hour palette is so blendable. Every shade works together beautifully.',
    name: 'Priya K.',
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-center font-serif text-4xl">Loved by thousands</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.name}>
              <figure className="flex h-full flex-col rounded-2xl bg-card p-6">
                <div className="flex gap-1" role="img" aria-label="Rated 5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-primary text-primary"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-pretty leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  {review.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
