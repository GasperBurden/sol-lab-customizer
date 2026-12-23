'use client'

import { RotateCcw } from 'lucide-react'

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-sol-cream px-4 py-10">
      <div className="w-full max-w-md rounded-xl border border-sol-ink/10 bg-sol-surface p-6 text-center shadow-card">
        <img
          src="/sol-logo-solo.svg"
          alt=""
          width={627}
          height={627}
          className="mx-auto h-14 w-14"
        />
        <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-sol-ink">
          Se nos cruzó una pieza
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-sol-muted">
          No pudimos cargar la mesa de armado. Reintenta para volver a armar
          tu longboard.
        </p>
        <button
          type="button"
          onClick={reset}
          className="sol-btn-primary mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 font-display text-sm font-extrabold transition-transform duration-150 active:scale-[0.99]"
        >
          <RotateCcw size={16} strokeWidth={2.5} aria-hidden="true" />
          Reintentar
        </button>
      </div>
    </main>
  )
}
