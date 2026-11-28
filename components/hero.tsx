import Image from 'next/image'
import { buttonVariants } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-6 md:py-20">
      <div className="flex flex-col gap-6">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          Clean &middot; Cruelty-free &middot; Vegan
        </p>
        <h1 className="text-balance font-serif text-5xl leading-tight md:text-6xl">
          Makeup that feels like your skin, only softer.
        </h1>
        <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Lightweight formulas in warm, wearable shades — made to enhance your
          natural glow from morning coffee to late dinners.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#shop"
            className={buttonVariants({ size: 'lg', className: 'h-11 rounded-full px-6' })}
          >
            Shop bestsellers
          </a>
          <a
            href="#about"
            className={buttonVariants({
              size: 'lg',
              variant: 'outline',
              className: 'h-11 rounded-full px-6',
            })}
          >
            Our story
          </a>
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:aspect-square">
        <Image
          src="/images/hero.png"
          alt="Flat lay of rose lipsticks, a blush compact and a makeup brush on cream linen"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
