import { RotateCcw, ShoppingCart, Store } from 'lucide-react'

import { formatCLP, type SetupItem } from '@/lib/catalog'

interface CheckoutPanelProps {
  items: SetupItem[]
  total: number
  onOpenCart: () => void
  onReset: () => void
}

export function CheckoutPanel({
  items,
  total,
  onOpenCart,
  onReset,
}: CheckoutPanelProps) {
  return (
    <section
      aria-labelledby="checkout-title"
      className="rounded-xl border border-sol-ink/10 bg-sol-surface p-4 shadow-card"
    >
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <h2
          id="checkout-title"
          className="font-display text-[17px] font-extrabold leading-tight text-sol-ink"
        >
          Resumen del setup
        </h2>
        <span className="rounded-full bg-sol-cream px-2.5 py-1 text-[11px] font-bold leading-none text-sol-ink">
          {items.length} piezas
        </span>
      </div>

      <ul className="mb-3 space-y-1.5">
        {items.map((item) => (
          <li
            key={item.sku}
            className="flex items-baseline gap-2 text-[12.5px] leading-snug"
          >
            <span className="w-[46px] shrink-0 text-sol-muted">{item.slot}</span>
            <span
              className="min-w-0 flex-1 truncate font-medium text-sol-ink"
              title={item.name}
            >
              {item.short}
            </span>
            <span className="shrink-0 font-bold tabular-nums text-sol-ink">
              {formatCLP(item.price)}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-end justify-between gap-3 border-t border-sol-ink/10 pt-3">
        <div>
          <p className="font-display text-[13px] font-extrabold text-sol-ink">
            Total
          </p>
          <p className="mt-0.5 text-[11.5px] text-sol-muted">
            Precios en pesos chilenos (CLP)
          </p>
        </div>
        <p
          key={total}
          className="sol-price-pop font-display text-[30px] font-extrabold leading-none tracking-[-0.02em] tabular-nums text-sol-ink sm:text-[32px]"
        >
          {formatCLP(total)}
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenCart}
        className="sol-btn-primary mt-3.5 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-lg px-4 font-display text-[15px] font-extrabold leading-tight transition-transform duration-150 active:scale-[0.99]"
      >
        <ShoppingCart size={18} strokeWidth={2.5} aria-hidden="true" />
        Agregar Setup Completo al Carrito
      </button>

      <button
        type="button"
        onClick={onReset}
        className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-sol-ink/15 bg-sol-surface px-4 text-sm font-semibold text-sol-ink transition-colors duration-150 hover:border-sol-ink/35 hover:bg-sol-cream"
      >
        <RotateCcw size={16} strokeWidth={2.25} aria-hidden="true" />
        Restablecer armado
      </button>

      <p className="mt-3 flex items-start gap-2 text-[11.5px] leading-snug text-sol-muted">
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
