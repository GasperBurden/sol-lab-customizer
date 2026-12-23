export function LoadingOverlay() {
  return (
    <div
      className="sol-loader fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-sol-cream px-6"
      role="status"
      aria-live="polite"
    >
      <img
        src="/sol-logo-solo.svg"
        alt=""
        width={627}
        height={627}
        className="sol-spinner h-16 w-16 sm:h-20 sm:w-20"
      />
      <div className="text-center">
        <p className="font-display text-lg font-extrabold tracking-tight text-sol-ink">
          Preparando la mesa de armado
        </p>
        <p className="mt-1 text-sm text-sol-muted">
          Cargando piezas y compatibilidad…
        </p>
      </div>
      <div
        className="h-1.5 w-44 overflow-hidden rounded-full bg-sol-ink/10"
        aria-hidden="true"
      >
        <div className="sol-loader-bar h-full w-full rounded-full bg-sol-red" />
      </div>
    </div>
  )
}
