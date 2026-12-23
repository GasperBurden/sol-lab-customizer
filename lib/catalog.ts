export type DeckId = 'cruiser' | 'drop' | 'freeride'
export type TruckId = '150' | '180'
export type WheelId = '60' | '70' | '66'
export type GripId = 'black' | 'sol'
export type FinishId = 'cobre' | 'noche' | 'hueso'
export type ViewSide = 'bottom' | 'top'
export type StatKey = 'stability' | 'agility' | 'speed' | 'slide'

export type Stats = Record<StatKey, number>

export interface SetupState {
  deck: DeckId
  trucks: TruckId
  wheels: WheelId
  grip: GripId
  risers: boolean
  finish: FinishId
}

export interface DeckGeo {
  /** Path local centrado en (0,0), con la tabla horizontal. */
  path: string
  halfLen: number
  halfW: number
  truckX: number
  wheelWells: boolean
  dropSlot: boolean
}

export interface Deck {
  id: DeckId
  name: string
  lengthIn: number
  lengthMm: number
  mount: 'Top Mount' | 'Drop-Through'
  mountType: 'top' | 'drop'
  price: number
  sku: string
  geo: DeckGeo
  baseStats: Stats
}

export interface Truck {
  id: TruckId
  name: string
  sub: string
  price: number
  sku: string
  /** Mitad del ancho visual del eje en unidades del SVG. */
  hangerHalf: number
}

export interface WheelColors {
  outer: string
  core: string
  coreStroke: string
  hub: string
  hubDot: string
}

export interface Wheel {
  id: WheelId
  name: string
  shortName: string
  duro: string
  use: string
  price: number
  sku: string
  radius: number
  colors: WheelColors
  swatch: [string, string]
}

export interface Grip {
  id: GripId
  name: string
  sub: string
  fullName: string
  price: number
  sku: string
}

export interface Finish {
  id: FinishId
  name: string
  code: string
  swatch: [string, string, string]
  base: string
  band: string
  band2: string
  emblemOuter: string
  emblemMid: string
  emblemInner: string
  emblemLine: string
  text: string
}

export interface Compatibility {
  wheelbiteRisk: boolean
  truckSuggestion: boolean
}

export interface SetupItem {
  slot: string
  index: string
  name: string
  /** Nombre compacto para el resumen de escritorio. */
  short: string
  detail: string
  sku: string
  price: number
}

export const DECK_ORDER: DeckId[] = ['cruiser', 'drop', 'freeride']
export const TRUCK_ORDER: TruckId[] = ['150', '180']
export const WHEEL_ORDER: WheelId[] = ['60', '70', '66']
export const GRIP_ORDER: GripId[] = ['black', 'sol']
export const FINISH_ORDER: FinishId[] = ['cobre', 'noche', 'hueso']

export const DECKS: Record<DeckId, Deck> = {
  cruiser: {
    id: 'cruiser',
    name: 'Cruiser Compact 32"',
    lengthIn: 32,
    lengthMm: 813,
    mount: 'Top Mount',
    mountType: 'top',
    price: 69990,
    sku: 'SOL-DK-CRU32',
    geo: {
      path: 'M -192 0 C -192 -30 -178 -54 -152 -54 C -92 -54 -44 -62 36 -62 L 136 -62 C 167 -62 192 -36 192 0 C 192 36 167 62 136 62 L 36 62 C -44 62 -92 54 -152 54 C -178 54 -192 30 -192 0 Z',
      halfLen: 192,
      halfW: 62,
      truckX: 140,
      wheelWells: false,
      dropSlot: false,
    },
    baseStats: { stability: 52, agility: 88, speed: 58, slide: 42 },
  },
  drop: {
    id: 'drop',
    name: 'Drop-Through Carve 39"',
    lengthIn: 39,
    lengthMm: 991,
    mount: 'Drop-Through',
    mountType: 'drop',
    price: 89990,
    sku: 'SOL-DK-DT39',
    geo: {
      path: 'M -234 0 C -234 -36 -214 -64 -186 -64 C -120 -64 -72 -60 0 -60 C 72 -60 120 -64 186 -64 C 214 -64 234 -36 234 0 C 234 36 214 64 186 64 C 120 64 72 60 0 60 C -72 60 -120 64 -186 64 C -214 64 -234 36 -234 0 Z',
      halfLen: 234,
      halfW: 63,
      truckX: 174,
      wheelWells: false,
      dropSlot: true,
    },
    baseStats: { stability: 78, agility: 74, speed: 72, slide: 55 },
  },
  freeride: {
    id: 'freeride',
    name: 'Freeride Downhill 36"',
    lengthIn: 36,
    lengthMm: 914,
    mount: 'Top Mount',
    mountType: 'top',
    price: 99990,
    sku: 'SOL-DK-FR36',
    geo: {
      path: 'M -218 0 C -218 -38 -202 -66 -180 -66 L -150 -66 C -90 -66 -50 -62 0 -62 C 50 -62 90 -66 150 -66 L 180 -66 C 202 -66 218 -38 218 0 C 218 38 202 66 180 66 L 150 66 C 90 66 50 62 0 62 C -50 62 -90 66 -150 66 L -180 66 C -202 66 -218 38 -218 0 Z',
      halfLen: 218,
      halfW: 64,
      truckX: 166,
      wheelWells: true,
      dropSlot: false,
    },
    baseStats: { stability: 86, agility: 62, speed: 78, slide: 88 },
  },
}

export const TRUCKS: Record<TruckId, Truck> = {
  '150': {
    id: '150',
    name: '150 mm',
    sub: 'Cruiser y tablas angostas',
    price: 49990,
    sku: 'SOL-TK-150',
    hangerHalf: 37.5,
  },
  '180': {
    id: '180',
    name: '180 mm',
    sub: 'Estándar freeride y drop-through',
    price: 54990,
    sku: 'SOL-TK-180',
    hangerHalf: 45,
  },
}

export const WHEELS: Record<WheelId, Wheel> = {
  '60': {
    id: '60',
    name: '60 mm 78A',
    shortName: '60 mm',
    duro: '78A',
    use: 'Cruising / ciudad',
    price: 34990,
    sku: 'SOL-WH-6078',
    radius: 15,
    colors: {
      outer: '#F3E0D7',
      core: '#CA5D36',
      coreStroke: 'rgba(22,26,24,0.22)',
      hub: '#F3E0D7',
      hubDot: '#161A18',
    },
    swatch: ['#F3E0D7', '#CA5D36'],
  },
  '70': {
    id: '70',
    name: '70 mm 78A',
    shortName: '70 mm',
    duro: '78A',
    use: 'Grip y velocidad',
    price: 39990,
    sku: 'SOL-WH-7078',
    radius: 17.5,
    colors: {
      outer: '#3A5A70',
      core: '#C1251E',
      coreStroke: 'rgba(22,26,24,0.35)',
      hub: '#F3E0D7',
      hubDot: '#161A18',
    },
    swatch: ['#3A5A70', '#C1251E'],
  },
  '66': {
    id: '66',
    name: '66 mm 82A',
    shortName: '66 mm',
    duro: '82A',
    use: 'Slide / freeride',
    price: 42990,
    sku: 'SOL-WH-6682',
    radius: 16.5,
    colors: {
      outer: '#FFFFFF',
      core: '#EAC466',
      coreStroke: 'rgba(22,26,24,0.18)',
      hub: '#161A18',
      hubDot: '#F3E0D7',
    },
    swatch: ['#FFFFFF', '#EAC466'],
  },
}

export const GRIPS: Record<GripId, Grip> = {
  black: {
    id: 'black',
    name: 'Negra clásica',
    sub: 'Grano medio',
    fullName: 'Lija negra clásica, grano medio',
    price: 9990,
    sku: 'SOL-GR-NEG',
  },
  sol: {
    id: 'sol',
    name: 'Transparente / Diseño SOL',
    sub: 'Se ve el acabado de la tabla',
    fullName: 'Lija transparente con diseño SOL',
    price: 14990,
    sku: 'SOL-GR-SOL',
  },
}

export const FINISHES: Record<FinishId, Finish> = {
  cobre: {
    id: 'cobre',
    name: 'Cobre SOL',
    code: 'CB',
    swatch: ['#CA5D36', '#C1251E', '#F3E0D7'],
    base: '#CA5D36',
    band: '#F3E0D7',
    band2: '#C1251E',
    emblemOuter: '#C1251E',
    emblemMid: '#F3E0D7',
    emblemInner: '#161A18',
    emblemLine: '#F3E0D7',
    text: '#161A18',
  },
  noche: {
    id: 'noche',
    name: 'Noche',
    code: 'NC',
    swatch: ['#161A18', '#CA5D36', '#F3E0D7'],
    base: '#161A18',
    band: '#CA5D36',
    band2: '#F3E0D7',
    emblemOuter: '#CA5D36',
    emblemMid: '#161A18',
    emblemInner: '#F3E0D7',
    emblemLine: '#F3E0D7',
    text: '#F3E0D7',
  },
  hueso: {
    id: 'hueso',
    name: 'Hueso',
    code: 'HS',
    swatch: ['#F3E0D7', '#C1251E', '#EAC466'],
    base: '#F3E0D7',
    band: '#C1251E',
    band2: '#CA5D36',
    emblemOuter: '#161A18',
    emblemMid: '#EAC466',
    emblemInner: '#C1251E',
    emblemLine: '#F3E0D7',
    text: '#161A18',
  },
}

export const RISERS = {
  name: 'Risers 1/4"',
  detail: 'Alza entre la tabla y el baseplate',
  price: 8990,
  sku: 'SOL-RS-14',
}

export const STAT_META: {
  key: StatKey
  label: string
  color: string
}[] = [
  { key: 'stability', label: 'Estabilidad', color: '#B8B144' },
  { key: 'agility', label: 'Agilidad / Carving', color: '#CA5D36' },
  { key: 'speed', label: 'Velocidad / Grip', color: '#F3E0D7' },
  { key: 'slide', label: 'Slide / Freeride', color: '#EAC466' },
]

export const DEFAULT_SETUP: SetupState = {
  deck: 'drop',
  trucks: '180',
  wheels: '70',
  grip: 'sol',
  risers: false,
  finish: 'cobre',
}

/** Formato chileno: $199.960 */
export function formatCLP(value: number): string {
  const digits = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `$${digits}`
}

export function getCompatibility(setup: SetupState): Compatibility {
  const deck = DECKS[setup.deck]
  return {
    wheelbiteRisk:
      setup.wheels === '70' && deck.mountType === 'top' && !setup.risers,
    truckSuggestion: deck.id === 'drop' && setup.trucks === '150',
  }
}

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)))

export function computeStats(setup: SetupState): Stats {
  const deck = DECKS[setup.deck]
  const s: Stats = { ...deck.baseStats }

  if (setup.trucks === '150') {
    s.agility += 6
    s.stability -= 4
    s.slide += 1
  } else {
    s.stability += 6
    s.agility -= 2
    s.slide += 4
  }

  if (setup.wheels === '60') {
    s.agility += 8
    s.stability -= 2
    s.speed -= 4
    s.slide -= 6
  } else if (setup.wheels === '70') {
    s.speed += 10
    s.stability += 4
    s.agility -= 4
    s.slide -= 2
  } else {
    s.slide += 14
    s.speed += 2
    s.stability -= 2
    s.agility += 2
  }

  if (setup.risers) {
    s.agility += 4
    s.slide += 2
    s.stability -= 2
  }

  // Un montaje con riesgo de wheelbite pierde estabilidad real.
  if (setup.wheels === '70' && deck.mountType === 'top' && !setup.risers) {
    s.stability -= 12
  }

  return {
    stability: clamp(s.stability),
    agility: clamp(s.agility),
    speed: clamp(s.speed),
    slide: clamp(s.slide),
  }
}

export function buildSetupItems(setup: SetupState): SetupItem[] {
  const deck = DECKS[setup.deck]
  const finish = FINISHES[setup.finish]
  const truck = TRUCKS[setup.trucks]
  const wheel = WHEELS[setup.wheels]
  const grip = GRIPS[setup.grip]

  const items: SetupItem[] = [
    {
      slot: 'Tabla',
      index: '01',
      name: deck.name,
      short: deck.name,
      detail: `Acabado ${finish.name}`,
      sku: `${deck.sku}-${finish.code}`,
      price: deck.price,
    },
    {
      slot: 'Trucks',
      index: '02',
      name: `Trucks ${truck.name}`,
      short: `Trucks ${truck.name}`,
      detail: truck.sub,
      sku: truck.sku,
      price: truck.price,
    },
    {
      slot: 'Ruedas',
      index: '03',
      name: `Ruedas ${wheel.name}`,
      short: `Ruedas ${wheel.name}`,
      detail: wheel.use,
      sku: wheel.sku,
      price: wheel.price,
    },
    {
      slot: 'Lija',
      index: '04',
      name: grip.fullName,
      short: setup.grip === 'black' ? 'Negra clásica' : 'Transparente SOL',
      detail: grip.sub,
      sku: grip.sku,
      price: grip.price,
    },
  ]

  if (setup.risers) {
    items.push({
      slot: 'Risers',
      index: '05',
      name: RISERS.name,
      short: RISERS.name,
      detail: RISERS.detail,
      sku: RISERS.sku,
      price: RISERS.price,
    })
  }

  return items
}

export function setupTotal(setup: SetupState): number {
  return buildSetupItems(setup).reduce((sum, item) => sum + item.price, 0)
}
