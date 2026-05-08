import { ParkingSlot, SlotSize } from '../types/parking'

const sizePattern: SlotSize[] = ['medium', 'small', 'large', 'medium', 'small']

function buildSlots(): ParkingSlot[] {
  const slots: ParkingSlot[] = []

  // Zone A — 10 slots
  for (let i = 1; i <= 10; i++) {
    slots.push({
      id: `slot-a${i}`,
      slotNumber: `A${String(i).padStart(2, '0')}`,
      status: i === 3 || i === 8 ? 'occupied' : 'available',
      size: sizePattern[i % sizePattern.length],
    })
  }

  // Zone B — 10 slots
  for (let i = 1; i <= 10; i++) {
    slots.push({
      id: `slot-b${i}`,
      slotNumber: `B${String(i).padStart(2, '0')}`,
      status: i === 2 || i === 6 ? 'occupied' : 'available',
      size: sizePattern[(i + 1) % sizePattern.length],
    })
  }

  // Zone C — 5 slots (large only — truck/bus zone)
  for (let i = 1; i <= 5; i++) {
    slots.push({
      id: `slot-c${i}`,
      slotNumber: `C${String(i).padStart(2, '0')}`,
      status: 'available',
      size: 'large',
    })
  }

  return slots
}

export const INITIAL_PARKING_SLOTS: ParkingSlot[] = buildSlots()
