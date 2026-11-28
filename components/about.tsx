import { Leaf, Rabbit, Sparkles } from 'lucide-react'

const values = [
  {
    icon: Leaf,
    title: 'Clean ingredients',
    text: 'Free from parabens, sulfates and synthetic fragrance — kind to sensitive skin.',
  },
  {
    icon: Rabbit,
    title: 'Never tested on animals',
    text: 'Certified cruelty-free and 100% vegan, from formula to packaging.',
  },
  {
    icon: Sparkles,
    title: 'Shades for everyone',
    text: 'Developed and tested across a wide range of skin tones and undertones.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl">
          <h2 className="text-balance font-serif text-4xl">
            Beauty that starts with care.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Blush &amp; Bloom began in a small studio with one idea: makeup
            should make you feel good, inside and out. Every product is
            thoughtfully formulated, ethically made and designed to be worn
            every day.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary">
                <Icon className="size-5 text-primary" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
