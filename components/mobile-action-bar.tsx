import { ShoppingCart } from 'lucide-react'

import { formatCLP } from '@/lib/catalog'

interface MobileActionBarProps {
  total: number
  onOpenCart: () => void
}

/** Barra inferior fija en móvil: total + CTA principal siempre a mano. */
export function MobileActionBar({ total, onOpenCart }: MobileActionBarProps) {
  return (
    <div className="sol-bar-in fixed inset-x-0 bottom-0 z-40 border-t border-sol-ink/10 bg-sol-surface/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_32px_-20px_rgba(22,26,24,0.5)] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <div className="min-w-0 shrink-0">
          <p className="text-[11px] font-semibold leading-none text-sol-muted">
            Total
          </p>
          <p
            key={total}
            className="sol-price-pop mt-1 font-display text-[19px] font-extrabold leading-none tracking-[-0.01em] tabular-nums text-sol-ink"
          >
            {formatCLP(total)}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCart}
          className="sol-btn-primary inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 font-display text-[12.5px] font-extrabold leading-[1.15] transition-transform duration-150 active:scale-[0.99]"
        >
          <ShoppingCart
            size={16}
            strokeWidth={2.5}
            className="shrink-0"
            aria-hidden="true"
          />
          <span className="text-balance">
            Agregar Setup Completo al Carrito
          </span>
        </button>
      </div>
    </div>
  )
}
