import { useEffect, useRef, useState } from 'react'
import { Stage, Layer, Rect, Text } from 'react-konva'
import { useNavigate } from 'react-router-dom'
import { ParkingSlot } from '../../types/parking'
import { ParkingSlotShape } from './ParkingSlotShape'

const SLOT_W   = 70
const SLOT_H   = 88
const GAP      = 12
const COLS     = 5
const ZONE_H   = 30
const ZONE_PAD = 22
const MARGIN_X = 16

interface Props {
  slots: ParkingSlot[]
}

type ZoneMap = Record<string, ParkingSlot[]>

function groupByZone(slots: ParkingSlot[]): ZoneMap {
  return slots.reduce<ZoneMap>((acc, s) => {
    const z = s.slotNumber[0]
    if (!acc[z]) acc[z] = []
    acc[z].push(s)
    return acc
  }, {})
}

export function ParkingMap({ slots }: Props) {
  const navigate = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const [containerW, setContainerW] = useState(640)

  useEffect(() => {
    const update = () => {
      if (ref.current) setContainerW(ref.current.offsetWidth)
    }
    update()
    const ro = new ResizeObserver(update)
    if (ref.current) ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const zones = groupByZone(slots)
  const zoneKeys = Object.keys(zones).sort()

  // Content natural width
  const naturalW = COLS * (SLOT_W + GAP) - GAP + MARGIN_X * 2
  const scale = Math.min(1, (containerW - 8) / naturalW)

  // Calculate total canvas height
  let totalH = MARGIN_X
  for (const key of zoneKeys) {
    const rows = Math.ceil(zones[key].length / COLS)
    totalH += ZONE_H + rows * (SLOT_H + GAP) + ZONE_PAD
  }
  totalH += MARGIN_X

  const stageH = totalH * scale

  let currentY = MARGIN_X

  return (
    <div ref={ref} className="w-full overflow-hidden rounded-2xl bg-[#0d1425] ring-1 ring-white/8">
      <Stage
        width={containerW}
        height={stageH}
        scaleX={scale}
        scaleY={scale}
        x={(containerW - naturalW * scale) / 2}
      >
        <Layer>
          {zoneKeys.map((zoneKey) => {
            const zoneSlots = zones[zoneKey]
            const rows = Math.ceil(zoneSlots.length / COLS)
            const zoneY = currentY
            currentY += ZONE_H + rows * (SLOT_H + GAP) + ZONE_PAD

            return (
              <ZoneGroup
                key={zoneKey}
                zoneKey={zoneKey}
                slots={zoneSlots}
                y={zoneY}
                onSlotClick={(id) => navigate(`/booking/${id}`)}
              />
            )
          })}
        </Layer>
      </Stage>
    </div>
  )
}

function ZoneGroup({
  zoneKey, slots, y: offsetY, onSlotClick,
}: {
  zoneKey: string
  slots: ParkingSlot[]
  y: number
  onSlotClick: (id: string) => void
}) {
  return (
    <>
      {/* Zone pill */}
      <Rect x={MARGIN_X} y={offsetY} width={72} height={22} fill="rgba(14,165,233,0.12)" cornerRadius={6} />
      <Text
        x={MARGIN_X} y={offsetY + 3}
        text={`Zone ${zoneKey}`}
        width={72} align="center"
        fontSize={10} fontStyle="bold"
        fontFamily="DM Mono, monospace"
        fill="#38bdf8"
      />

      {slots.map((slot, i) => {
        const col = i % COLS
        const row = Math.floor(i / COLS)
        const sx = MARGIN_X + col * (SLOT_W + GAP)
        const sy = offsetY + ZONE_H + row * (SLOT_H + GAP)

        return (
          <ParkingSlotShape
            key={slot.id}
            slot={slot}
            x={sx} y={sy}
            w={SLOT_W} h={SLOT_H}
            onClick={() => onSlotClick(slot.id)}
          />
        )
      })}
    </>
  )
}
