import { ArrowRight, Check, Info, TriangleAlert } from 'lucide-react'

import type { Compatibility } from '@/lib/catalog'

interface CompatibilityAlertsProps {
  compatibility: Compatibility
  onAddRisers: () => void
  onUse180: () => void
}

export function CompatibilityAlerts({
  compatibility,
  onAddRisers,
  onUse180,
}: CompatibilityAlertsProps) {
  const { wheelbiteRisk, truckSuggestion } = compatibility
  const allGood = !wheelbiteRisk && !truckSuggestion

  return (
    <div aria-live="polite" className="space-y-2">
      {wheelbiteRisk && (
        <div className="flex items-start gap-3 rounded-xl bg-sol-yellow p-3.5 text-sol-ink">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sol-ink text-sol-yellow"
            aria-hidden="true"
          >
            <TriangleAlert size={18} strokeWidth={2.25} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold leading-snug">
              Riesgo de Wheelbite: Ruedas grandes en montaje Top Mount sin
              alzas.
            </p>
            <button
              type="button"
              onClick={onAddRisers}
              className="mt-2.5 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-sol-ink px-3.5 text-[12.5px] font-bold leading-none text-sol-cream transition-colors duration-150 hover:bg-sol-ink/85 active:scale-[0.98]"
            >
              Agregar Risers 1/4&quot;
              <ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {truckSuggestion && (
        <div className="flex items-start gap-3 rounded-xl border border-sol-orange/30 bg-sol-surface p-3.5">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sol-cream text-sol-orange"
            aria-hidden="true"
          >
            <Info size={18} strokeWidth={2.25} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] leading-snug text-sol-ink">
              <span className="font-semibold">Sugerencia de ancho:</span> en
              una Drop-Through de 39&quot; los trucks de 180 mm son el ancho
              recomendado.
            </p>
            <button
              type="button"
              onClick={onUse180}
              className="-ml-2 mt-1 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-[12.5px] font-bold text-sol-red transition-colors duration-150 hover:bg-sol-cream"
            >
              Usar 180 mm
              <ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {allGood && (
        <p className="flex items-center gap-2.5 rounded-xl border border-sol-olive/45 bg-sol-olive/15 px-3.5 py-2.5 text-[12.5px] font-semibold leading-snug text-sol-ink">
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sol-olive text-sol-ink"
            aria-hidden="true"
          >
            <Check size={14} strokeWidth={3} />
          </span>
          Compatibilidad verificada: las piezas calzan entre sí.
        </p>
      )}
    </div>
  )
}
