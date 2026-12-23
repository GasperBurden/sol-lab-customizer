export function Header() {
  return (
    <header className="shrink-0 border-b border-sol-ink/10 bg-sol-cream">
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/sol-rideshop-logo.svg"
            alt="SOL Rideshop"
            width={612}
            height={474}
            className="h-9 w-auto shrink-0 sm:h-10"
          />
          <span
            className="h-8 w-px shrink-0 bg-sol-ink/15"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full bg-sol-ink px-2.5 py-1 font-display text-xs font-extrabold leading-none text-sol-cream">
              SOL Lab
            </span>
            <p className="mt-1 truncate text-[12px] font-medium leading-tight text-sol-muted sm:text-[12.5px]">
              Arma tu longboard a medida
            </p>
          </div>
        </div>

        <p className="hidden items-center gap-2 text-xs font-medium text-sol-muted md:flex">
          <span
            className="h-1.5 w-1.5 rounded-full bg-sol-olive"
            aria-hidden="true"
          />
          Demo interactiva · Precios en CLP
        </p>
      </div>
    </header>
  )
}
