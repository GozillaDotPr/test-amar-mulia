import { ParkingSlot } from '../types/parking'
import { Booking } from '../types/booking'

const KEYS = {
  SLOTS: 'parksmart_slots',
  BOOKINGS: 'parksmart_bookings',
} as const

export const storageService = {
  getSlots(): ParkingSlot[] | null {
    try {
      const raw = localStorage.getItem(KEYS.SLOTS)
      return raw ? (JSON.parse(raw) as ParkingSlot[]) : null
    } catch {
      return null
    }
  },

  saveSlots(slots: ParkingSlot[]): void {
    localStorage.setItem(KEYS.SLOTS, JSON.stringify(slots))
  },

  getBookings(): Booking[] {
    try {
      const raw = localStorage.getItem(KEYS.BOOKINGS)
      return raw ? (JSON.parse(raw) as Booking[]) : []
    } catch {
      return []
    }
  },

  saveBookings(bookings: Booking[]): void {
    localStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings))
  },
}
