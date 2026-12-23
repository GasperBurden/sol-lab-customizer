'use client'

import { ArrowLeft, Store } from 'lucide-react'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { formatCLP, type SetupItem } from '@/lib/catalog'
import { cn } from '@/lib/utils'

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: SetupItem[]
  total: number
}

export function CartDrawer({ open, onOpenChange, items, total }: CartDrawerProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="inset-x-0 bottom-0 max-h-[90dvh] rounded-t-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:max-h-none sm:w-full sm:max-w-[440px] sm:rounded-t-none sm:rounded-l-2xl"
        aria-describedby="cart-drawer-desc"
      >
        <div
          className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-sol-ink/15 sm:hidden"
          aria-hidden="true"
        />

        <div className="sol-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4 pt-3.5 sm:px-6 sm:pb-5 sm:pt-6">
          <div className="pr-11">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sol-cream px-2.5 py-1.5 text-[11px] font-bold leading-none text-sol-ink">
              <Store size={13} strokeWidth={2.25} aria-hidden />
              Carrito · Shopify
            </span>
            <DialogTitle className="mt-3 text-[26px] leading-[1.08] tracking-[-0.01em]">
              Tu setup está listo
            </DialogTitle>
            <DialogDescription id="cart-drawer-desc" className="mt-2 text-sm leading-relaxed">
              Revisa las piezas, sus SKUs y el total antes de enviar el armado a la
              tienda oficial.
            </DialogDescription>
          </div>

          <div className="mt-5 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-[13px] font-extrabold text-sol-ink">
              Piezas del setup
            </h3>
            <span className="text-[11.5px] font-medium text-sol-muted">
              {items.length} {items.length === 1 ? 'pieza' : 'piezas'}
            </span>
          </div>

          <ul className="mt-2 overflow-hidden rounded-xl border border-sol-ink/10">
            {items.map((item, index) => (
              <li
                key={item.sku}
                className={cn(
                  'flex items-start gap-3 p-3',
                  index > 0 && 'border-t border-sol-ink/10',
                )}
              >
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-sol-cream font-display text-[11px] font-extrabold leading-none text-sol-ink"
                  aria-hidden="true"
                >
                  {item.index}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-semibold leading-none text-sol-muted">
                    {item.slot}
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-sol-ink">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-sol-muted">
                    {item.detail}
                  </p>
                  <p className="mt-1.5 font-mono text-[10.5px] leading-none text-sol-muted">
                    SKU {item.sku}
                  </p>
                </div>
                <span className="shrink-0 pt-5 text-sm font-bold tabular-nums text-sol-ink">
                  {formatCLP(item.price)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-end justify-between gap-3 border-t border-sol-ink/10 pt-4">
            <div>
              <p className="font-display text-[13px] font-extrabold text-sol-ink">
                Total del setup
              </p>
              <p className="mt-0.5 text-[11.5px] text-sol-muted">
                Precios en pesos chilenos (CLP)
              </p>
            </div>
            <p className="font-display text-[30px] font-extrabold leading-none tracking-[-0.02em] tabular-nums text-sol-ink">
              {formatCLP(total)}
            </p>
          </div>

          <div className="mt-4 flex gap-3 rounded-xl bg-sol-cream p-4">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sol-red text-white"
              aria-hidden="true"
            >
              <Store size={18} strokeWidth={2.25} />
            </span>
            <div>
              <p className="text-[13.5px] font-bold leading-snug text-sol-ink">
                Conexión directa con la tienda oficial
              </p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-sol-muted">
                Este setup se conecta directo al carrito de Shopify en la tienda
                oficial de SOL Rideshop. Cada pieza se agrega con su SKU y precio en
                CLP.
              </p>
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t border-sol-ink/10 bg-sol-surface px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 sm:px-6">
          <DialogClose asChild>
            <button
              type="button"
              className="sol-btn-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-4 font-display text-[15px] font-extrabold transition-transform duration-150 active:scale-[0.99]"
            >
              <ArrowLeft size={17} strokeWidth={2.5} aria-hidden />
              Seguir armando
            </button>
          </DialogClose>
          <p className="mt-2 text-center text-[11px] leading-snug text-sol-muted">
            Simulación de demo · No se realiza ningún cobro.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
