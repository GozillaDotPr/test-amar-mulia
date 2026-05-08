import { ParkingSlot, SlotStatus } from '../types/parking'

export function slotFillColor(status: SlotStatus): string {
  switch (status) {
    case 'available': return '#22c55e'
    case 'booked':    return '#eab308'
    case 'occupied':  return '#ef4444'
  }
}

export function slotStrokeColor(status: SlotStatus): string {
  switch (status) {
    case 'available': return '#16a34a'
    case 'booked':    return '#ca8a04'
    case 'occupied':  return '#dc2626'
  }
}

export function filterSlots(
  slots: ParkingSlot[],
  query: string,
  size: string,
  status: string,
): ParkingSlot[] {
  const q = query.toLowerCase()
  return slots.filter((s) => {
    const matchQ      = !q || s.slotNumber.toLowerCase().includes(q)
    const matchSize   = size === 'all'   || s.size === size
    const matchStatus = status === 'all' || s.status === status
    return matchQ && matchSize && matchStatus
  })
}

export function slotStats(slots: ParkingSlot[]) {
  return slots.reduce(
    (acc, s) => {
      acc[s.status]++
      return acc
    },
    { available: 0, booked: 0, occupied: 0 },
  )
}
