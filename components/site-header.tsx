import { ShoppingBag } from 'lucide-react'

const links = [
  { href: '#shop', label: 'Shop' },
  { href: '#about', label: 'Our Story' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#newsletter', label: 'Join' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#" className="font-serif text-xl font-semibold tracking-tight">
          Blush &amp; Bloom
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#shop"
          className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors hover:bg-secondary"
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          <span>Shop now</span>
        </a>
      </div>
    </header>
  )
}
