export function Footer() {
  return (
    <footer className="relative border-t border-brass/30 bg-[#0b0a0c] px-6 py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-3">
          <p className="eyebrow">Exit · Thank you for visiting</p>
          <div className="brass-rule w-24" />
        </div>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-serif text-2xl text-foreground">Jeff Daren Rebote</p>
            <p className="text-sm text-muted-foreground">BSIT 3rd Year, Holy Cross of Davao College</p>
            <a
              href="mailto:jeffdaren.rebote@hcdc.edu.ph"
              className="mt-2 w-fit text-sm text-brass underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              jeffdaren.rebote@hcdc.edu.ph
            </a>
          </div>
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-muted-foreground">Davao Educational Trip, November 25, 2026</p>
        </div>
      </div>
    </footer>
  )
}
