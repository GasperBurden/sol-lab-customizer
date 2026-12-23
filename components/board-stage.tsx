import { ArrowUpDown } from 'lucide-react'

import { BoardPreview } from '@/components/board-preview'
import { StageStats } from '@/components/stage-stats'
import {
  DECKS,
  type SetupState,
  type Stats,
  type ViewSide,
} from '@/lib/catalog'

interface BoardStageProps {
  setup: SetupState
  stats: Stats
  side: ViewSide
  onFlip: () => void
}

export function BoardStage({ setup, stats, side, onFlip }: BoardStageProps) {
  const deck = DECKS[setup.deck]
  const isBottom = side === 'bottom'

  const faceHint = isBottom
    ? 'Gráfica, trucks, risers y ruedas'
    : setup.grip === 'sol'
      ? 'Lija transparente SOL, silueta y perforaciones'
      : 'Lija negra, silueta y perforaciones'

  return (
    <section
      aria-label="Vista previa de tu longboard"
      className="sol-stage flex flex-col overflow-hidden rounded-xl shadow-card lg:h-full"
    >
      {/* Tira de marca */}
      <div className="flex h-1.5 w-full shrink-0" aria-hidden="true">
        <span className="flex-1 bg-sol-red" />
        <span className="flex-1 bg-sol-orange" />
        <span className="flex-1 bg-sol-yellow" />
        <span className="flex-1 bg-sol-olive" />
      </div>

      <div className="flex shrink-0 items-start justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full bg-sol-cream/10 px-3 py-1.5 text-xs font-semibold leading-none text-sol-cream">
            <span
              className="h-1.5 w-1.5 rounded-full bg-sol-yellow"
              aria-hidden="true"
            />
            {isBottom ? 'Vista inferior' : 'Vista superior'}
          </p>
          <p className="mt-2 text-[11.5px] leading-tight text-sol-cream/60">
            {faceHint}
          </p>
        </div>
        <p className="hidden shrink-0 text-right text-[11.5px] font-medium leading-relaxed text-sol-cream/60 sm:block">
          {deck.name}
          <br />
          {deck.mount} · {deck.lengthMm} mm
        </p>
      </div>

      <div className="relative flex h-[246px] shrink-0 items-center justify-center px-1 sm:h-[312px] lg:h-auto lg:min-h-0 lg:flex-1 lg:shrink lg:px-2">
        <BoardPreview setup={setup} side={side} />
      </div>

      <StageStats stats={stats} />

      <div className="flex shrink-0 items-center justify-center px-4 pb-4 pt-3.5 sm:pb-5">
        <button
          type="button"
          onClick={onFlip}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-sol-cream/25 bg-sol-cream/[0.08] px-4 text-[13px] font-bold leading-none text-sol-cream transition-colors duration-150 hover:bg-sol-cream hover:text-sol-ink active:scale-[0.98]"
        >
          <ArrowUpDown size={16} strokeWidth={2.5} aria-hidden="true" />
          Voltear tabla (Arriba / Abajo)
        </button>
      </div>

      <span className="sr-only" aria-live="polite">
        {isBottom
          ? 'Mostrando la cara inferior de la tabla.'
          : 'Mostrando la cara superior de la tabla.'}
      </span>
    </section>
  )
}
