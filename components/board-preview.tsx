import { useId } from 'react'

import { SOL_LOGO_PATH, SOL_LOGO_VIEWBOX } from '@/lib/sol-logo'
import {
  DECKS,
  FINISHES,
  GRIPS,
  TRUCKS,
  WHEELS,
  getCompatibility,
  type Deck,
  type Finish,
  type SetupState,
  type ViewSide,
  type Wheel,
} from '@/lib/catalog'

const CX = 400
const CY = 184

const CREAM = '#F3E0D7'
const INK = '#161A18'
const ORANGE = '#CA5D36'
const YELLOW = '#EAC466'
const MUTED = '#5C5C57'

const VIEWBOX = '130 44 540 322'

interface BoardPreviewProps {
  setup: SetupState
  side: ViewSide
}

/** Posición del lockup de marca: vive en la zona libre entre ambos trucks. */
const EMBLEM_X = -56
const EMBLEM_SIZE = 86
const WORDMARK_X = 46

/** Geometría compartida del montaje (proporción física ~2 mm por unidad). */
const BOLT_X = 9.5
const BOLT_Y = 13.5
const BASEPLATE = { x: -20, y: -19, width: 40, height: 38, rx: 9 }
const RISER = { x: -24, y: -23, width: 48, height: 46, rx: 10 }
const DROP_SLOT_HALF_LEN = 25
const DROP_SLOT_HALF_W = 9.5

function SolEmblem({
  x,
  size = EMBLEM_SIZE,
  fill,
  opacity = 1,
}: {
  x: number
  size?: number
  fill: string
  opacity?: number
}) {
  return (
    <svg
      x={x - size / 2}
      y={-size / 2}
      width={size}
      height={size}
      viewBox={SOL_LOGO_VIEWBOX}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={SOL_LOGO_PATH}
        fill={fill}
        fillRule="evenodd"
        opacity={opacity}
      />
    </svg>
  )
}

/** Gráfica de la cara inferior (y base bajo la lija transparente). */
function DeckGraphic({ deck, finish }: { deck: Deck; finish: Finish }) {
  const { halfLen, halfW } = deck.geo

  return (
    <g>
      <rect
        x={-halfLen - 12}
        y={-halfW - 12}
        width={(halfLen + 12) * 2}
        height={(halfW + 12) * 2}
        fill={finish.base}
      />

      {/* Brillo diagonal muy sutil sobre el color base */}
      <path
        d="M -138 104 L -6 104 L 176 -104 L 44 -104 Z"
        fill={finish.band}
        opacity={0.14}
      />
      <path
        d="M 66 104 L 84 104 L 266 -104 L 248 -104 Z"
        fill={finish.band2}
        opacity={0.22}
      />

      {/* Isotipo oficial SOL Rideshop */}
      <SolEmblem x={EMBLEM_X} fill={finish.text} />

      {/* Wordmark */}
      <text
        x={WORDMARK_X}
        y={13}
        textAnchor="middle"
        fontSize={38}
        fontWeight={900}
        letterSpacing="1.5"
        fill={finish.text}
        style={{ fontFamily: 'var(--sol-font-display)' }}
      >
        SOL
      </text>

      {/* Líneas de rail */}
      <path
        d={`M ${-halfLen + 74} ${-halfW + 10} L ${halfLen - 82} ${-halfW + 10}`}
        stroke={finish.band2}
        strokeWidth={1.5}
        strokeLinecap="round"
        opacity={0.7}
      />
      <path
        d={`M ${-halfLen + 74} ${halfW - 10} L ${halfLen - 82} ${halfW - 10}`}
        stroke={finish.band2}
        strokeWidth={1.5}
        strokeLinecap="round"
        opacity={0.7}
      />
    </g>
  )
}

function wheelTransform(x: number, y: number) {
  return {
    transform: `translate(${x}px, ${y}px)`,
    transition: 'transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1)',
  } as const
}

function WheelShape({ wheel, risk }: { wheel: Wheel; risk: boolean }) {
  const r = wheel.radius
  const c = wheel.colors

  return (
    <g>
      {risk && (
        <circle
          r={r + 5.5}
          fill="none"
          stroke={YELLOW}
          strokeWidth={1.8}
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
      )}
      <circle r={r} fill={c.outer} stroke={INK} strokeOpacity={0.4} strokeWidth={1.6} />
      <circle
        r={r * 0.84}
        fill="none"
        stroke={c.coreStroke}
        strokeWidth={0.9}
        opacity={0.55}
      />
      <circle r={r * 0.58} fill={c.core} stroke={c.coreStroke} strokeWidth={1.2} />
      <circle
        r={r * 0.36}
        fill="none"
        stroke={c.hubDot}
        strokeOpacity={0.22}
        strokeWidth={0.9}
      />
      <circle r={r * 0.27} fill={c.hub} />
      <circle r={r * 0.12} fill={c.hubDot} />
      <path
        d={`M ${-r * 0.74} ${-r * 0.46} A ${r * 0.87} ${r * 0.87} 0 0 1 ${-r * 0.12} ${-r * 0.86}`}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={0.55}
        strokeWidth={Math.max(1.7, r * 0.11)}
        strokeLinecap="round"
      />
    </g>
  )
}

interface TruckAssemblyProps {
  truckX: number
  hangerHalf: number
  risers: boolean
  topView: boolean
  showBaseplate: boolean
}

function TruckAssembly({
  truckX,
  hangerHalf,
  risers,
  topView,
  showBaseplate,
}: TruckAssemblyProps) {
  const hh = hangerHalf
  const hangerEnd = hh - 4
  const axleEnd = hh + 3
  const bolts: [number, number][] = [
    [-BOLT_X, -BOLT_Y],
    [BOLT_X, -BOLT_Y],
    [-BOLT_X, BOLT_Y],
    [BOLT_X, BOLT_Y],
  ]

  return (
    <g transform={`translate(${CX + truckX} ${CY})`}>
      {risers && !topView && (
        <rect
          x={RISER.x}
          y={RISER.y}
          width={RISER.width}
          height={RISER.height}
          rx={RISER.rx}
          fill={YELLOW}
          stroke={INK}
          strokeOpacity={0.4}
          strokeWidth={1.3}
        />
      )}

      {showBaseplate && !topView && (
        <g>
          <rect
            x={BASEPLATE.x}
            y={BASEPLATE.y}
            width={BASEPLATE.width}
            height={BASEPLATE.height}
            rx={BASEPLATE.rx}
            fill={MUTED}
            stroke={CREAM}
            strokeOpacity={0.38}
            strokeWidth={1.3}
          />
          {bolts.map(([bx, by]) => (
            <g key={`${bx}-${by}`}>
              <circle cx={bx} cy={by} r={2.5} fill={CREAM} stroke={INK} strokeOpacity={0.5} strokeWidth={0.8} />
              <circle cx={bx} cy={by} r={1} fill={INK} />
            </g>
          ))}
        </g>
      )}

      {/* Eje / axle */}
      <line
        x1={0}
        y1={-axleEnd}
        x2={0}
        y2={axleEnd}
        stroke={CREAM}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* Hanger */}
      <rect
        x={-9}
        y={-hangerEnd}
        width={18}
        height={2 * hangerEnd}
        rx={8}
        fill={CREAM}
        stroke={INK}
        strokeOpacity={0.25}
        strokeWidth={1.3}
      />
      {!topView && (
        <rect
          x={-3.5}
          y={-(hangerEnd - 8)}
          width={7}
          height={2 * (hangerEnd - 8)}
          rx={3.5}
          fill={INK}
          opacity={0.08}
        />
      )}

      {/* Kingpin / bujes */}
      <circle r={7} fill={ORANGE} stroke={INK} strokeWidth={1.8} />
      <circle r={3} fill={INK} />
      <circle cx={-2.2} cy={-2.4} r={1.1} fill={CREAM} opacity={0.8} />
    </g>
  )
}

function Bolt({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={2.8} fill={CREAM} stroke={INK} strokeOpacity={0.55} strokeWidth={1.1} />
      <circle r={1.05} fill={INK} />
    </g>
  )
}

function DimensionLine({ deck }: { deck: Deck }) {
  const y = 352
  const { lengthIn, lengthMm, geo } = deck
  const { halfLen } = geo

  return (
    <g aria-hidden="true">
      <line
        x1={CX - halfLen}
        y1={CY + 18}
        x2={CX - halfLen}
        y2={y}
        stroke={CREAM}
        strokeOpacity={0.15}
        strokeWidth={1}
        strokeDasharray="2 5"
      />
      <line
        x1={CX + halfLen}
        y1={CY + 18}
        x2={CX + halfLen}
        y2={y}
        stroke={CREAM}
        strokeOpacity={0.15}
        strokeWidth={1}
        strokeDasharray="2 5"
      />
      <line
        x1={CX - halfLen}
        y1={y}
        x2={CX + halfLen}
        y2={y}
        stroke={CREAM}
        strokeOpacity={0.45}
        strokeWidth={1.2}
      />
      <line
        x1={CX - halfLen}
        y1={y - 6}
        x2={CX - halfLen}
        y2={y + 6}
        stroke={CREAM}
        strokeOpacity={0.6}
        strokeWidth={1.6}
      />
      <line
        x1={CX + halfLen}
        y1={y - 6}
        x2={CX + halfLen}
        y2={y + 6}
        stroke={CREAM}
        strokeOpacity={0.6}
        strokeWidth={1.6}
      />
      <text
        x={CX}
        y={y - 10}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={800}
        letterSpacing="0.9"
        fill={CREAM}
        fillOpacity={0.72}
        style={{ fontFamily: 'var(--sol-font-display)' }}
      >
        {lengthIn}&quot; · {lengthMm} mm
      </text>
    </g>
  )
}

export function BoardPreview({ setup, side }: BoardPreviewProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const maskId = `sol-deck-mask-${uid}`
  const gripPatternId = `sol-grip-grain-${uid}`
  const clearPatternId = `sol-clear-grain-${uid}`
  const shadowId = `sol-shadow-${uid}`

  const deck = DECKS[setup.deck]
  const finish = FINISHES[setup.finish]
  const truck = TRUCKS[setup.trucks]
  const wheel = WHEELS[setup.wheels]
  const grip = GRIPS[setup.grip]
  const { wheelbiteRisk } = getCompatibility(setup)

  const { halfLen, halfW, truckX, wheelWells, dropSlot, path } = deck.geo
  const wheelCenter = truck.hangerHalf + wheel.radius + 1.5

  const ariaLabel =
    `Vista ${side === 'bottom' ? 'inferior' : 'superior'} del longboard: ` +
    `tabla ${deck.name}, acabado ${finish.name}, trucks ${truck.name}, ` +
    `ruedas ${wheel.name}, lija ${grip.name}${setup.risers ? ', con risers de 1/4 de pulgada' : ', sin risers'}.`

  return (
    <div
      key={side}
      className="sol-flip-in flex h-full w-full items-center justify-center"
    >
      <svg
        viewBox={VIEWBOX}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={ariaLabel}
        className="block h-full w-full select-none"
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x={CX - 280}
            y={CY - 160}
            width={560}
            height={320}
          >
            <g transform={`translate(${CX} ${CY})`}>
              <path d={path} fill="#FFFFFF" />
              {dropSlot &&
                [-1, 1].map((dir) => (
                  <rect
                    key={dir}
                    x={dir * truckX - DROP_SLOT_HALF_LEN}
                    y={-DROP_SLOT_HALF_W}
                    width={DROP_SLOT_HALF_LEN * 2}
                    height={DROP_SLOT_HALF_W * 2}
                    rx={DROP_SLOT_HALF_W}
                    fill="#000000"
                  />
                ))}
              {wheelWells &&
                [-1, 1].flatMap((sx) =>
                  [-1, 1].map((sy) => (
                    <circle
                      key={`${sx}-${sy}`}
                      cx={sx * truckX}
                      cy={sy * (halfW + 12)}
                      r={28}
                      fill="#000000"
                    />
                  )),
                )}
            </g>
          </mask>

          <pattern
            id={gripPatternId}
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="2" r="0.85" fill={CREAM} opacity="0.28" />
            <circle cx="6" cy="1.2" r="0.55" fill={CREAM} opacity="0.2" />
            <circle cx="4.2" cy="5.8" r="0.9" fill={CREAM} opacity="0.22" />
            <circle cx="8" cy="7" r="0.6" fill={CREAM} opacity="0.18" />
            <circle cx="1" cy="7.6" r="0.5" fill={CREAM} opacity="0.16" />
          </pattern>

          <pattern
            id={clearPatternId}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.4" cy="1.8" r="0.9" fill="#FFFFFF" opacity="0.5" />
            <circle cx="5.2" cy="2.6" r="0.55" fill="#FFFFFF" opacity="0.4" />
            <circle cx="3" cy="6.2" r="0.8" fill="#FFFFFF" opacity="0.45" />
            <circle cx="7" cy="7" r="0.55" fill={INK} opacity="0.18" />
            <circle cx="0.8" cy="7.4" r="0.5" fill={INK} opacity="0.14" />
          </pattern>

          <filter id={shadowId} x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
        </defs>

        {/* Sombra de la mesa */}
        <ellipse
          cx={CX}
          cy={CY + 16}
          rx={halfLen + 28}
          ry={104}
          fill="#000000"
          opacity={0.55}
          filter={`url(#${shadowId})`}
        />

        {/* Línea de centro tipo plano técnico */}
        <line
          x1={CX - halfLen - 26}
          y1={CY}
          x2={CX + halfLen + 26}
          y2={CY}
          stroke={CREAM}
          strokeOpacity={0.16}
          strokeWidth={1}
          strokeDasharray="3 7"
        />

        {side === 'bottom' ? (
          <g key={deck.id} className="sol-swap-in">
            {/* Cara inferior de la tabla */}
            <g mask={`url(#${maskId})`}>
              <g transform={`translate(${CX} ${CY})`}>
                <DeckGraphic deck={deck} finish={finish} />
              </g>
            </g>

            {/* Canto de la tabla */}
            <g transform={`translate(${CX} ${CY})`}>
              <path
                d={path}
                fill="none"
                stroke={CREAM}
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {dropSlot &&
                [-1, 1].map((dir) => (
                  <rect
                    key={dir}
                    x={dir * truckX - DROP_SLOT_HALF_LEN}
                    y={-DROP_SLOT_HALF_W}
                    width={DROP_SLOT_HALF_LEN * 2}
                    height={DROP_SLOT_HALF_W * 2}
                    rx={DROP_SLOT_HALF_W}
                    fill="none"
                    stroke={CREAM}
                    strokeOpacity={0.32}
                    strokeWidth={1.4}
                  />
                ))}
            </g>

            {/* Risers, trucks y ruedas (de abajo hacia arriba) */}
            {[-1, 1].map((dir) => (
              <TruckAssembly
                key={dir}
                truckX={dir * truckX}
                hangerHalf={truck.hangerHalf}
                risers={setup.risers}
                topView={false}
                showBaseplate={deck.mountType === 'top'}
              />
            ))}
            {[-1, 1].flatMap((sx) =>
              [-1, 1].map((sy) => (
                <g
                  key={`${sx}-${sy}`}
                  style={wheelTransform(
                    CX + sx * truckX,
                    CY + sy * wheelCenter,
                  )}
                >
                  <WheelShape wheel={wheel} risk={wheelbiteRisk} />
                </g>
              )),
            )}
          </g>
        ) : (
          <>
            {/* Trenes y ruedas asomando bajo la tabla / por los cutouts */}
            {[-1, 1].map((dir) => (
              <TruckAssembly
                key={dir}
                truckX={dir * truckX}
                hangerHalf={truck.hangerHalf}
                risers={false}
                topView
                showBaseplate={false}
              />
            ))}
            {[-1, 1].flatMap((sx) =>
              [-1, 1].map((sy) => (
                <g
                  key={`${sx}-${sy}`}
                  style={wheelTransform(
                    CX + sx * truckX,
                    CY + sy * wheelCenter,
                  )}
                >
                  <WheelShape wheel={wheel} risk={false} />
                </g>
              )),
            )}

            <g key={`top-${deck.id}`} className="sol-swap-in">
              {/* Lija con el color / textura elegida */}
              <g mask={`url(#${maskId})`}>
                <g transform={`translate(${CX} ${CY})`}>
                  {setup.grip === 'black' ? (
                    <>
                      <rect
                        x={-halfLen - 12}
                        y={-halfW - 12}
                        width={(halfLen + 12) * 2}
                        height={(halfW + 12) * 2}
                        fill={finish.base}
                      />
                      <rect
                        x={-halfLen - 12}
                        y={-halfW - 12}
                        width={(halfLen + 12) * 2}
                        height={(halfW + 12) * 2}
                        fill={INK}
                      />
                      <rect
                        x={-halfLen - 12}
                        y={-halfW - 12}
                        width={(halfLen + 12) * 2}
                        height={(halfW + 12) * 2}
                        fill={`url(#${gripPatternId})`}
                      />
                      <path
                        d="M -250 110 L -30 -110 L 34 -110 L -176 110 Z"
                        fill={CREAM}
                        opacity={0.055}
                      />
                      <SolEmblem
                        x={EMBLEM_X}
                        size={76}
                        fill={CREAM}
                        opacity={0.38}
                      />
                      <text
                        x={WORDMARK_X}
                        y={12}
                        textAnchor="middle"
                        fontSize={34}
                        fontWeight={900}
                        letterSpacing="1.5"
                        fill={CREAM}
                        fillOpacity={0.55}
                        style={{ fontFamily: 'var(--sol-font-display)' }}
                      >
                        SOL
                      </text>
                    </>
                  ) : (
                    <>
                      <DeckGraphic deck={deck} finish={finish} />
                      <rect
                        x={-halfLen - 12}
                        y={-halfW - 12}
                        width={(halfLen + 12) * 2}
                        height={(halfW + 12) * 2}
                        fill={`url(#${clearPatternId})`}
                      />
                    </>
                  )}
                </g>
              </g>

              {/* Canto de la tabla + silueta de perforaciones */}
              <g transform={`translate(${CX} ${CY})`}>
                <path
                  d={path}
                  fill="none"
                  stroke={CREAM}
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                {dropSlot &&
                  [-1, 1].map((dir) => (
                    <rect
                      key={dir}
                      x={dir * truckX - 24}
                      y={-11}
                      width={48}
                      height={22}
                      rx={11}
                      fill="none"
                      stroke={CREAM}
                      strokeOpacity={0.32}
                      strokeWidth={1.5}
                    />
                  ))}
                {[-1, 1].map((dir) => (
                  <g key={dir} transform={`translate(${dir * truckX} 0)`}>
                    <Bolt x={-BOLT_X} y={-BOLT_Y} />
                    <Bolt x={BOLT_X} y={-BOLT_Y} />
                    <Bolt x={-BOLT_X} y={BOLT_Y} />
                    <Bolt x={BOLT_X} y={BOLT_Y} />
                  </g>
                ))}
              </g>
            </g>
          </>
        )}

        <DimensionLine deck={deck} />
      </svg>
    </div>
  )
}
