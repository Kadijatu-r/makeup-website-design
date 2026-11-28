export function SiteFooter() {
  return (
    <footer className="border-t bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
        <p className="font-serif text-lg">Blush &amp; Bloom</p>
        <p className="text-sm opacity-80">
          &copy; {new Date().getFullYear()} Blush &amp; Bloom. Clean beauty, made with care.
        </p>
      </div>
    </footer>
  )
}
