'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="newsletter" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center md:px-6">
        <h2 className="text-balance font-serif text-4xl">
          Get 15% off your first order
        </h2>
        <p className="mt-3 text-muted-foreground">
          Join our list for new shade drops, makeup tips and members-only offers.
        </p>
        {submitted ? (
          <p role="status" className="mt-8 font-medium text-primary">
            Thank you! Check your inbox for your welcome code.
          </p>
        ) : (
          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(true)
            }}
          >
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="h-11 flex-1 rounded-full border bg-card px-5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" size="lg" className="h-11 rounded-full px-6">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
