import { Group, Rect, Text } from 'react-konva'
import { ParkingSlot } from '../../types/parking'
import { slotFillColor, slotStrokeColor } from '../../utils/parkingHelpers'

interface Props {
  slot: ParkingSlot
  x: number
  y: number
  w: number
  h: number
  onClick: () => void
}

export function ParkingSlotShape({ slot, x, y, w, h, onClick }: Props) {
  const clickable = slot.status === 'available'
  const fill = slotFillColor(slot.status)
  const stroke = slotStrokeColor(slot.status)

  return (
    <Group
      x={x} y={y}
      onClick={clickable ? onClick : undefined}
      onTap={clickable ? onClick : undefined}
      opacity={clickable ? 1 : 0.65}
    >
      {/* shadow */}
      <Rect x={2} y={3} width={w} height={h} fill="rgba(0,0,0,0.4)" cornerRadius={8} />
      {/* body */}
      <Rect
        width={w} height={h}
        fill={fill} stroke={stroke} strokeWidth={1.5}
        cornerRadius={8}
      />
      {/* slot number */}
      <Text
        text={slot.slotNumber}
        width={w} height={h * 0.5}
        y={h * 0.1}
        align="center" verticalAlign="middle"
        fontSize={11} fontStyle="bold"
        fontFamily="DM Mono, monospace"
        fill="white"
      />
      {/* size indicator */}
      <Text
        text={slot.size.charAt(0).toUpperCase()}
        width={w} height={h * 0.3}
        y={h * 0.58}
        align="center" verticalAlign="middle"
        fontSize={10}
        fontFamily="DM Sans, sans-serif"
        fill="rgba(255,255,255,0.65)"
      />
      {/* lock icon for non-available */}
      {!clickable && (
        <Text
          text="🔒"
          width={w} height={h * 0.25}
          y={h * 0.75}
          align="center" verticalAlign="middle"
          fontSize={9}
        />
      )}
    </Group>
  )
}
