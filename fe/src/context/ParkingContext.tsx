import { createContext, useCallback, ReactNode } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { ParkingSlot } from '../types/parking'
import { Booking, BookingFormData } from '../types/booking'
import { INITIAL_PARKING_SLOTS } from '../constants/parkingSlots'
import { useLocalStorage } from '../hooks/useLocalStorage'

interface ParkingContextValue {
  slots: ParkingSlot[]
  bookings: Booking[]
  getSlotById: (id: string) => ParkingSlot | undefined
  getBookingById: (id: string) => Booking | undefined
  createBooking: (slotId: string, data: BookingFormData) => Booking
  endParking: (bookingId: string) => void
}

export const ParkingContext = createContext<ParkingContextValue | null>(null)

export function ParkingProvider({ children }: { children: ReactNode }) {
  const [slots, setSlots] = useLocalStorage<ParkingSlot[]>(
    'parksmart_slots',
    INITIAL_PARKING_SLOTS,
  )
  const [bookings, setBookings] = useLocalStorage<Booking[]>('parksmart_bookings', [])

  const getSlotById = useCallback(
    (id: string) => slots.find((s) => s.id === id),
    [slots],
  )

  const getBookingById = useCallback(
    (id: string) => bookings.find((b) => b.id === id),
    [bookings],
  )

  const createBooking = useCallback(
    (slotId: string, formData: BookingFormData): Booking => {
      const slot = slots.find((s) => s.id === slotId)
      if (!slot) throw new Error(`Slot ${slotId} not found`)

      const booking: Booking = {
        id: uuidv4(),
        slotId,
        slotNumber: slot.slotNumber,
        startTime: new Date().toISOString(),
        status: 'active',
        ...formData,
      }

      setBookings((prev) => [...prev, booking])
      setSlots((prev) =>
        prev.map((s) =>
          s.id === slotId ? { ...s, status: 'booked', bookingId: booking.id } : s,
        ),
      )

      return booking
    },
    [slots, setBookings, setSlots],
  )

  const endParking = useCallback(
    (bookingId: string) => {
      const booking = bookings.find((b) => b.id === bookingId)
      if (!booking) return

      setBookings((prev) => prev.filter((b) => b.id !== bookingId))
      setSlots((prev) =>
        prev.map((s) =>
          s.id === booking.slotId
            ? { ...s, status: 'available', bookingId: undefined }
            : s,
        ),
      )
    },
    [bookings, setBookings, setSlots],
  )

  return (
    <ParkingContext.Provider
      value={{ slots, bookings, getSlotById, getBookingById, createBooking, endParking }}
    >
      {children}
    </ParkingContext.Provider>
  )
}
