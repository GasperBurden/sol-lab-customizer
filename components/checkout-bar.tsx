import { RotateCcw, ShoppingCart, Store } from 'lucide-react'

import { formatCLP } from '@/lib/catalog'

interface CheckoutBarProps {
  total: number
  count: number
  onOpenCart: () => void
  onReset: () => void
}

/** Barra de compra fija para escritorio (columna derecha). */
export function CheckoutBar({
  total,
  count,
  onOpenCart,
  onReset,
}: CheckoutBarProps) {
  return (
    <section
      aria-label="Total y compra"
      className="shrink-0 rounded-xl border border-sol-ink/10 bg-sol-surface p-4 shadow-card"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium leading-none text-sol-muted">
            Total del setup · {count} piezas
          </p>
          <p
            key={total}
            className="sol-price-pop mt-2 font-display text-[32px] font-extrabold leading-none tracking-[-0.02em] tabular-nums text-sol-ink"
          >
            {formatCLP(total)}
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-sol-ink/15 bg-sol-surface px-3 text-[12.5px] font-semibold text-sol-ink transition-colors duration-150 hover:border-sol-ink/35 hover:bg-sol-cream"
        >
          <RotateCcw size={14} strokeWidth={2.25} aria-hidden="true" />
          Restablecer armado
        </button>
      </div>

      <button
        type="button"
        onClick={onOpenCart}
        className="sol-btn-primary mt-3.5 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-lg px-4 font-display text-[15px] font-extrabold leading-tight transition-transform duration-150 active:scale-[0.99]"
      >
        <ShoppingCart size={18} strokeWidth={2.5} aria-hidden="true" />
        Agregar Setup Completo al Carrito
      </button>

      <p className="mt-2.5 flex items-start gap-2 text-[11.5px] leading-snug text-sol-muted">
        <Store
          size={14}
          className="mt-px shrink-0 text-sol-orange"
          aria-hidden="true"
        />
        Se conecta directo al carrito de Shopify en la tienda oficial.
      </p>
    </section>
  )
}
