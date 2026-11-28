import { About } from '@/components/about'
import { Hero } from '@/components/hero'
import { Newsletter } from '@/components/newsletter'
import { ProductGrid } from '@/components/product-grid'
import { Reviews } from '@/components/reviews'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ProductGrid />
        <About />
        <Reviews />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}
