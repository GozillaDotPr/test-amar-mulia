export type VehicleType = 'motorcycle' | 'sedan' | 'suv' | 'truck'

export interface BookingFormData {
  customerName: string
  vehicleNumber: string
  vehicleType: VehicleType
  durationHours: number
}

export interface Booking extends BookingFormData {
  id: string
  slotId: string
  slotNumber: string
  startTime: string
  status: 'active' | 'completed'
}
