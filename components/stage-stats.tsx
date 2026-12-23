import { STAT_META, type Stats } from '@/lib/catalog'

/** Barras de rendimiento integradas en la mesa de armado (fondo oscuro). */
export function StageStats({ stats }: { stats: Stats }) {
  return (
    <div
      role="group"
      aria-label="Rendimiento en vivo"
      className="shrink-0 border-t border-sol-cream/10 px-4 pb-1 pt-3.5 sm:px-6"
    >
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <p className="font-display text-xs font-extrabold leading-none text-sol-cream">
          Rendimiento en vivo
        </p>
        <p className="text-[11px] font-medium leading-none text-sol-cream/65">
          Escala 0–100
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">
        {STAT_META.map(({ key, label, color }) => {
          const value = stats[key]
          return (
            <li key={key} className="min-w-0">
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="truncate text-[11.5px] font-medium leading-none text-sol-cream/70">
                  {label}
                </span>
                <span className="shrink-0 font-display text-xs font-extrabold leading-none tabular-nums text-sol-cream">
                  {value}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={value}
                aria-valuetext={`${value} de 100`}
                className="h-1.5 w-full overflow-hidden rounded-full bg-sol-cream/15"
              >
                <div
                  className="h-full rounded-full transition-[width] duration-500 ease-out"
                  style={{ width: `${value}%`, backgroundColor: color }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
