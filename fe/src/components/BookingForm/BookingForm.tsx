import { useState, FormEvent } from 'react'
import { BookingFormData, VehicleType } from '../../types/booking'
import { InputField } from '../UI/InputField'
import { SelectField } from '../UI/SelectField'
import { Button } from '../UI/Button'

interface Props {
  onSubmit: (data: BookingFormData) => void
  isLoading?: boolean
}

interface Errors {
  customerName?: string
  vehicleNumber?: string
  vehicleType?: string
  durationHours?: string
}

const VEHICLE_OPTIONS = [
  { value: 'motorcycle', label: '🏍 Motorcycle' },
  { value: 'sedan',      label: '🚗 Sedan' },
  { value: 'suv',        label: '🚙 SUV' },
  { value: 'truck',      label: '🚚 Truck' },
]

function validate(data: Partial<BookingFormData>): Errors {
  const errors: Errors = {}
  if (!data.customerName?.trim()) errors.customerName = 'Name is required'
  if (!data.vehicleNumber?.trim()) errors.vehicleNumber = 'Vehicle number is required'
  else if (data.vehicleNumber.trim().length < 5) errors.vehicleNumber = 'Minimum 5 characters'
  if (!data.vehicleType) errors.vehicleType = 'Vehicle type is required'
  if (!data.durationHours || data.durationHours < 1) errors.durationHours = 'Minimum 1 hour'
  return errors
}

export function BookingForm({ onSubmit, isLoading }: Props) {
  const [form, setForm] = useState({
    customerName: '',
    vehicleNumber: '',
    vehicleType: '' as VehicleType | '',
    durationHours: 1,
  })
  const [errors, setErrors] = useState<Errors>({})

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    onSubmit({ ...form, vehicleType: form.vehicleType as VehicleType })
  }

  function field<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <InputField
        id="customerName"
        label="Full Name"
        placeholder="e.g. Budi Santoso"
        value={form.customerName}
        onChange={(e) => field('customerName', e.target.value)}
        error={errors.customerName}
      />

      <InputField
        id="vehicleNumber"
        label="Vehicle Number"
        placeholder="e.g. B 1234 ABC"
        value={form.vehicleNumber}
        onChange={(e) => field('vehicleNumber', e.target.value.toUpperCase())}
        error={errors.vehicleNumber}
      />

      <SelectField
        id="vehicleType"
        label="Vehicle Type"
        value={form.vehicleType}
        options={VEHICLE_OPTIONS}
        onChange={(e) => field('vehicleType', e.target.value as VehicleType)}
        error={errors.vehicleType}
      />

      <InputField
        id="durationHours"
        label="Duration (hours)"
        type="number"
        min={1}
        max={24}
        value={form.durationHours}
        onChange={(e) => field('durationHours', Number(e.target.value))}
        error={errors.durationHours}
      />

      <Button type="submit" size="lg" disabled={isLoading} className="mt-2 w-full">
        {isLoading ? 'Processing…' : 'Confirm Booking'}
      </Button>
    </form>
  )
}
