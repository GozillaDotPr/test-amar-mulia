import { useContext } from 'react'
import { ParkingContext } from '../context/ParkingContext'

export function useBooking() {
  const ctx = useContext(ParkingContext)
  if (!ctx) throw new Error('useBooking must be used inside ParkingProvider')
  return ctx
}
