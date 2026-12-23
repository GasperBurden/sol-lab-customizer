'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import { BoardStage } from '@/components/board-stage'
import { CartDrawer } from '@/components/cart-drawer'
import { CheckoutBar } from '@/components/checkout-bar'
import { CheckoutPanel } from '@/components/checkout-panel'
import { CompatibilityAlerts } from '@/components/compatibility-alerts'
import { Header } from '@/components/header'
import { LoadingOverlay } from '@/components/loading-overlay'
import { MobileActionBar } from '@/components/mobile-action-bar'
import { PartsPicker, type SlotId } from '@/components/parts-picker'
import {
  DEFAULT_SETUP,
  buildSetupItems,
  computeStats,
  getCompatibility,
  setupTotal,
  type SetupState,
  type ViewSide,
} from '@/lib/catalog'

const LOADER_MS = 900

export function Customizer() {
  const [setup, setSetup] = useState<SetupState>(DEFAULT_SETUP)
  const [side, setSide] = useState<ViewSide>('bottom')
  const [activeSlot, setActiveSlot] = useState<SlotId>('deck')
  const [cartOpen, setCartOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [announcement, setAnnouncement] = useState('')
  const [showMobileBar, setShowMobileBar] = useState(false)
  const checkoutRef = useRef<HTMLDivElement>(null)

  // Estado de carga breve con el isotipo SOL.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), LOADER_MS)
    return () => window.clearTimeout(timer)
  }, [])

  // La barra inferior móvil aparece cuando el resumen de compra no está en pantalla.
  useEffect(() => {
    const node = checkoutRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => setShowMobileBar(!entry.isIntersecting),
      { threshold: 0.08 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const stats = useMemo(() => computeStats(setup), [setup])
  const compatibility = useMemo(() => getCompatibility(setup), [setup])
  const items = useMemo(() => buildSetupItems(setup), [setup])
  const total = useMemo(() => setupTotal(setup), [setup])

  function updateSetup(patch: Partial<SetupState>) {
    setSetup((previous) => ({ ...previous, ...patch }))
  }

  function handleAddRisers() {
    updateSetup({ risers: true })
    setAnnouncement('Risers 1/4" agregados al setup.')
  }

  function handleUse180() {
    updateSetup({ trucks: '180' })
    setAnnouncement('Trucks de 180 mm seleccionados.')
  }

  function handleFlip() {
    setSide((previous) => (previous === 'bottom' ? 'top' : 'bottom'))
  }

  function handleReset() {
    setSetup(DEFAULT_SETUP)
    setSide('bottom')
    setActiveSlot('deck')
    setAnnouncement('Armado restablecido al setup inicial.')
  }

  function handleOpenCart() {
    setCartOpen(true)
  }

  return (
    <div
      className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden"
      aria-busy={loading}
    >
      {loading && <LoadingOverlay />}

      <Header />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-28 pt-4 sm:px-6 sm:pt-5 lg:min-h-0 lg:overflow-hidden lg:px-8 lg:pb-6 lg:pt-6">
        <h1 className="sr-only">
          SOL Lab — Customizer de longboards SOL Rideshop
        </h1>

        <div className="grid flex-1 gap-4 lg:min-h-0 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-6">
          <div className="min-w-0 lg:col-span-7 lg:min-h-0">
            <BoardStage
              setup={setup}
              stats={stats}
              side={side}
              onFlip={handleFlip}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-3 lg:col-span-5 lg:min-h-0 lg:gap-4">
            <CompatibilityAlerts
              compatibility={compatibility}
              onAddRisers={handleAddRisers}
              onUse180={handleUse180}
            />

            <div className="sol-scroll flex flex-1 flex-col gap-4 lg:min-h-0 lg:overflow-y-auto lg:pr-1.5">
              <PartsPicker
                setup={setup}
                onChange={updateSetup}
                activeSlot={activeSlot}
                onActiveSlot={setActiveSlot}
              />

              <div ref={checkoutRef} className="lg:hidden">
                <CheckoutPanel
                  items={items}
                  total={total}
                  onOpenCart={handleOpenCart}
                  onReset={handleReset}
                />
              </div>

              <p className="px-1 pb-1 text-center text-[11px] leading-relaxed text-sol-muted lg:hidden">
                Demo interactiva de SOL Lab · Sin cobros ni pedidos reales.
              </p>
            </div>

            <div className="hidden lg:block">
              <CheckoutBar
                total={total}
                count={items.length}
                onOpenCart={handleOpenCart}
                onReset={handleReset}
              />
            </div>
          </div>
        </div>
      </main>

      {showMobileBar && (
        <MobileActionBar total={total} onOpenCart={handleOpenCart} />
      )}

      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={items}
        total={total}
      />
    </div>
  )
}
