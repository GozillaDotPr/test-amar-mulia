export type SlotStatus = 'available' | 'occupied' | 'booked'
export type SlotSize = 'small' | 'medium' | 'large'

export interface ParkingSlot {
  id: string
  slotNumber: string
  status: SlotStatus
  size: SlotSize
  bookingId?: string
}
