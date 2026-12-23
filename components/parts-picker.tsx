'use client'

import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { Check } from 'lucide-react'

import {
  DECKS,
  DECK_ORDER,
  FINISHES,
  FINISH_ORDER,
  GRIPS,
  GRIP_ORDER,
  RISERS,
  TRUCKS,
  TRUCK_ORDER,
  WHEELS,
  WHEEL_ORDER,
  formatCLP,
  type SetupState,
} from '@/lib/catalog'
import { cn } from '@/lib/utils'

export type SlotId = 'deck' | 'trucks' | 'wheels' | 'grip' | 'finish' | 'risers'

const SLOTS: { id: SlotId; index: string; label: string }[] = [
  { id: 'deck', index: '01', label: 'Tabla' },
  { id: 'trucks', index: '02', label: 'Trucks' },
  { id: 'wheels', index: '03', label: 'Ruedas' },
  { id: 'grip', index: '04', label: 'Lija' },
  { id: 'finish', index: '05', label: 'Acabado' },
  { id: 'risers', index: '06', label: 'Risers' },
]

const SLOT_COPY: Record<SlotId, { title: string; hint: string }> = {
  deck: {
    title: 'Elige tu tabla',
    hint: 'La forma y el largo definen el carácter del longboard.',
  },
  trucks: {
    title: 'Elige tus trucks',
    hint: 'El ancho del eje cambia el carving, el apoyo y la estabilidad.',
  },
  wheels: {
    title: 'Elige tus ruedas',
    hint: 'Diámetro y dureza según dónde y cómo quieres rodar.',
  },
  grip: {
    title: 'Elige tu lija',
    hint: 'La textura de la cara superior donde apoyas los pies.',
  },
  finish: {
    title: 'Elige tu acabado',
    hint: 'Diseño de la cara inferior; se ve bajo la lija transparente.',
  },
  risers: {
    title: 'Elige tus risers',
    hint: 'Las alzas levantan la tabla sobre los trucks y dan más despeje.',
  },
}

function slotValue(id: SlotId, setup: SetupState): string {
  switch (id) {
    case 'deck':
      return `${DECKS[setup.deck].lengthIn}"`
    case 'trucks':
      return TRUCKS[setup.trucks].name
    case 'wheels':
      return WHEELS[setup.wheels].shortName
    case 'grip':
      return setup.grip === 'sol' ? 'Transparente' : 'Negra'
    case 'finish':
      return FINISHES[setup.finish].name
    case 'risers':
      return setup.risers ? 'Risers 1/4"' : 'Sin risers'
  }
}

interface SlotProps {
  setup: SetupState
  onChange: (patch: Partial<SetupState>) => void
}

function CheckBadge({ checked }: { checked: boolean }) {
  if (!checked) return null
  return (
    <span
      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-sol-surface bg-sol-ink text-sol-cream"
      aria-hidden="true"
    >
      <Check size={11} strokeWidth={3.4} />
    </span>
  )
}

interface TileProps {
  name: string
  checked: boolean
  onSelect: () => void
  children: ReactNode
}

function Tile({ name, checked, onSelect, children }: TileProps) {
  return (
    <label
      className={cn(
        'sol-tile relative flex min-h-[60px] items-center gap-2.5 rounded-lg border p-2.5 transition-colors duration-150',
        checked
          ? 'border-sol-ink bg-sol-cream/75'
          : 'border-sol-ink/10 bg-sol-surface hover:border-sol-ink/25 hover:bg-sol-cream/35',
      )}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />
      {children}
    </label>
  )
}

function Price({ value }: { value: number }) {
  return (
    <span className="shrink-0 font-display text-[13px] font-extrabold leading-none tabular-nums text-sol-ink">
      {formatCLP(value)}
    </span>
  )
}

function DeckOptions({ setup, onChange }: SlotProps) {
  return (
    <div className="space-y-2">
      {DECK_ORDER.map((id) => {
        const deck = DECKS[id]
        const checked = setup.deck === id
        return (
          <Tile
            key={id}
            name="sol-deck"
            checked={checked}
            onSelect={() => onChange({ deck: id })}
          >
            <CheckBadge checked={checked} />
            <span
              className="flex h-10 w-14 shrink-0 items-center justify-center rounded-md bg-sol-cream"
              aria-hidden="true"
            >
              <svg viewBox="-246 -72 492 144" className="h-5 w-12">
                <path d={deck.geo.path} fill="var(--sol-ink)" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold leading-snug text-sol-ink">
                {deck.name}
              </span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-sol-muted">
                {deck.lengthIn}&quot; · {deck.mount}
              </span>
            </span>
            <Price value={deck.price} />
          </Tile>
        )
      })}
    </div>
  )
}

function TruckOptions({ setup, onChange }: SlotProps) {
  return (
    <div className="space-y-2">
      {TRUCK_ORDER.map((id) => {
        const truck = TRUCKS[id]
        const checked = setup.trucks === id
        const recommended = id === '180' && setup.deck === 'drop'
        return (
          <Tile
            key={id}
            name="sol-trucks"
            checked={checked}
            onSelect={() => onChange({ trucks: id })}
          >
            <CheckBadge checked={checked} />
            <span
              className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-md bg-sol-cream font-display leading-none text-sol-ink"
              aria-hidden="true"
            >
              <span className="text-[17px] font-extrabold tracking-[-0.02em]">
                {truck.id}
              </span>
              <span className="mt-0.5 text-[9px] font-bold tracking-[0.08em] text-sol-muted">
                MM
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                <span className="text-[13.5px] font-semibold leading-snug text-sol-ink">
                  {truck.name}
                </span>
                {recommended && (
                  <span className="inline-flex items-center rounded-full bg-sol-olive px-2 py-0.5 text-[10px] font-bold leading-none text-sol-ink">
                    Recomendado
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-sol-muted">
                {truck.sub}
              </span>
            </span>
            <Price value={truck.price} />
          </Tile>
        )
      })}
    </div>
  )
}

function WheelOptions({ setup, onChange }: SlotProps) {
  return (
    <div className="space-y-2">
      {WHEEL_ORDER.map((id) => {
        const wheel = WHEELS[id]
        const checked = setup.wheels === id
        return (
          <Tile
            key={id}
            name="sol-wheels"
            checked={checked}
            onSelect={() => onChange({ wheels: id })}
          >
            <CheckBadge checked={checked} />
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-sol-cream"
              aria-hidden="true"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full ring-1 ring-sol-ink/15"
                style={{ backgroundColor: wheel.swatch[0] }}
              >
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: wheel.swatch[1] }}
                />
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold leading-snug text-sol-ink">
                {wheel.name}
              </span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-sol-muted">
                {wheel.use}
              </span>
            </span>
            <Price value={wheel.price} />
          </Tile>
        )
      })}
    </div>
  )
}

function GripOptions({ setup, onChange }: SlotProps) {
  return (
    <div className="space-y-2">
      {GRIP_ORDER.map((id) => {
        const grip = GRIPS[id]
        const checked = setup.grip === id
        return (
          <Tile
            key={id}
            name="sol-grip"
            checked={checked}
            onSelect={() => onChange({ grip: id })}
          >
            <CheckBadge checked={checked} />
            {id === 'black' ? (
              <span
                className="h-10 w-10 shrink-0 rounded-md bg-sol-ink"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(243,224,215,0.36) 1px, transparent 1.3px)',
                  backgroundSize: '5px 5px',
                }}
                aria-hidden="true"
              />
            ) : (
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-sol-cream ring-1 ring-inset ring-sol-ink/10"
                aria-hidden="true"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sol-orange">
                  <span className="h-2.5 w-2.5 rounded-full bg-sol-yellow" />
                </span>
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold leading-snug text-sol-ink">
                {grip.name}
              </span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-sol-muted">
                {grip.sub}
              </span>
            </span>
            <Price value={grip.price} />
          </Tile>
        )
      })}
    </div>
  )
}

function FinishOptions({ setup, onChange }: SlotProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {FINISH_ORDER.map((id) => {
        const finish = FINISHES[id]
        const checked = setup.finish === id
        return (
          <label
            key={id}
            className={cn(
              'sol-tile relative flex flex-col gap-2 rounded-lg border p-2 transition-colors duration-150',
              checked
                ? 'border-sol-ink bg-sol-cream/75'
                : 'border-sol-ink/10 bg-sol-surface hover:border-sol-ink/25 hover:bg-sol-cream/35',
            )}
          >
            <input
              type="radio"
              name="sol-finish"
              checked={checked}
              onChange={() => onChange({ finish: id })}
              className="sr-only"
            />
            <span
              className="relative flex h-9 w-full overflow-hidden rounded-md ring-1 ring-inset ring-sol-ink/10"
              aria-hidden="true"
            >
              <span
                className="flex-1"
                style={{ backgroundColor: finish.base }}
              />
              <span
                className="w-1/4"
                style={{ backgroundColor: finish.band2 }}
              />
              <span
                className="w-1/4"
                style={{ backgroundColor: finish.band }}
              />
              {checked && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-sol-ink text-sol-cream ring-2 ring-sol-surface">
                  <Check size={9} strokeWidth={3.6} />
                </span>
              )}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12.5px] font-semibold leading-tight text-sol-ink">
                {finish.name}
              </span>
              <span className="mt-0.5 block text-[10.5px] leading-none text-sol-muted">
                Sin costo
              </span>
            </span>
          </label>
        )
      })}
    </div>
  )
}

function RiserOptions({ setup, onChange }: SlotProps) {
  return (
    <div className="space-y-2">
      {[false, true].map((value) => {
        const checked = setup.risers === value
        const title = value ? 'Risers 1/4"' : 'Sin risers'
        const sub = value
          ? 'Más despeje para ruedas grandes.'
          : 'Configuración original, sin alzas.'
        return (
          <Tile
            key={String(value)}
            name="sol-risers"
            checked={checked}
            onSelect={() => onChange({ risers: value })}
          >
            <CheckBadge checked={checked} />
            <span
              className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[3px] rounded-md bg-sol-cream"
              aria-hidden="true"
            >
              <span className="h-1.5 w-6 rounded-full bg-sol-ink/80" />
              {value && (
                <span className="h-1.5 w-5 rounded-full bg-sol-yellow ring-1 ring-sol-ink/60" />
              )}
              <span className="h-1.5 w-4 rounded-full bg-sol-muted/50" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold leading-snug text-sol-ink">
                {title}
              </span>
              <span className="mt-0.5 block text-[11.5px] leading-snug text-sol-muted">
                {sub}
              </span>
            </span>
            <Price value={value ? RISERS.price : 0} />
          </Tile>
        )
      })}
    </div>
  )
}

function SlotPanel({ slot, setup, onChange }: SlotProps & { slot: SlotId }) {
  const copy = SLOT_COPY[slot]
  return (
    <div
      key={slot}
      id={`slot-panel-${slot}`}
      role="tabpanel"
      aria-labelledby={`slot-tab-${slot}`}
      tabIndex={0}
      className="sol-swap-in mt-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sol-orange"
    >
      <h3 className="font-display text-[15px] font-extrabold leading-none text-sol-ink">
        {copy.title}
      </h3>
      <p className="mb-3 mt-1.5 text-[12px] leading-snug text-sol-muted">
        {copy.hint}
      </p>
      {slot === 'deck' && <DeckOptions setup={setup} onChange={onChange} />}
      {slot === 'trucks' && <TruckOptions setup={setup} onChange={onChange} />}
      {slot === 'wheels' && <WheelOptions setup={setup} onChange={onChange} />}
      {slot === 'grip' && <GripOptions setup={setup} onChange={onChange} />}
      {slot === 'finish' && <FinishOptions setup={setup} onChange={onChange} />}
      {slot === 'risers' && <RiserOptions setup={setup} onChange={onChange} />}
    </div>
  )
}

interface PartsPickerProps {
  setup: SetupState
  onChange: (patch: Partial<SetupState>) => void
  activeSlot: SlotId
  onActiveSlot: (slot: SlotId) => void
}

export function PartsPicker({
  setup,
  onChange,
  activeSlot,
  onActiveSlot,
}: PartsPickerProps) {
  const tabRefs = useRef<Partial<Record<SlotId, HTMLButtonElement | null>>>({})

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const current = SLOTS.findIndex((s) => s.id === activeSlot)
    let next = current
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (current + 1) % SLOTS.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (current - 1 + SLOTS.length) % SLOTS.length
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = SLOTS.length - 1
    } else {
      return
    }
    event.preventDefault()
    const nextId = SLOTS[next].id
    onActiveSlot(nextId)
    tabRefs.current[nextId]?.focus()
  }

  return (
    <section
      aria-labelledby="parts-title"
      className="rounded-xl border border-sol-ink/10 bg-sol-surface p-4 shadow-card"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2
          id="parts-title"
          className="font-display text-[17px] font-extrabold leading-tight text-sol-ink"
        >
          Piezas del setup
        </h2>
        <span className="hidden text-[11.5px] font-medium text-sol-muted sm:inline">
          Toca un slot para cambiarlo
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Piezas del longboard"
        className="sol-no-scrollbar -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {SLOTS.map((slot) => {
          const selected = slot.id === activeSlot
          return (
            <button
              key={slot.id}
              ref={(node) => {
                tabRefs.current[slot.id] = node
              }}
              id={`slot-tab-${slot.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`slot-panel-${slot.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onActiveSlot(slot.id)}
              onKeyDown={handleKeyDown}
              className={cn(
                'flex min-h-[54px] min-w-[128px] shrink-0 snap-start flex-col items-start justify-center rounded-lg border px-3 py-2 text-left transition-colors duration-150 sm:min-w-0',
                selected
                  ? 'border-sol-ink bg-sol-ink text-sol-cream'
                  : 'border-sol-ink/10 bg-sol-surface text-sol-ink hover:border-sol-ink/25 hover:bg-sol-cream/50',
              )}
            >
              <span className="flex items-baseline gap-1.5">
                <span
                  className={cn(
                    'font-mono text-[10px] font-semibold leading-none',
                    selected ? 'text-sol-yellow' : 'text-sol-red',
                  )}
                >
                  {slot.index}
                </span>
                <span className="font-display text-[13px] font-extrabold leading-none">
                  {slot.label}
                </span>
              </span>
              <span
                className={cn(
                  'mt-1.5 max-w-full truncate text-[11.5px] leading-none',
                  selected ? 'text-sol-cream/70' : 'text-sol-muted',
                )}
              >
                {slotValue(slot.id, setup)}
              </span>
            </button>
          )
        })}
      </div>

      <SlotPanel slot={activeSlot} setup={setup} onChange={onChange} />
    </section>
  )
}
