import { Booking } from '../../types/booking'
import { Badge } from '../UI/Badge'
import { formatDateTime, endTime } from '../../utils/timer'

interface Props {
  booking: Booking
}

const vehicleLabels: Record<string, string> = {
  motorcycle: '🏍 Motorcycle',
  sedan:      '🚗 Sedan',
  suv:        '🚙 SUV',
  truck:      '🚚 Truck',
}

export function BookingCard({ booking }: Props) {
  const rows: { label: string; value: string }[] = [
    { label: 'Customer',     value: booking.customerName },
    { label: 'Vehicle No.',  value: booking.vehicleNumber },
    { label: 'Vehicle Type', value: vehicleLabels[booking.vehicleType] ?? booking.vehicleType },
    { label: 'Slot',         value: booking.slotNumber },
    { label: 'Start',        value: formatDateTime(booking.startTime) },
    { label: 'End (est.)',   value: endTime(booking.startTime, booking.durationHours) },
    { label: 'Duration',     value: `${booking.durationHours} hour${booking.durationHours > 1 ? 's' : ''}` },
  ]

  return (
    <div className="divide-y divide-white/6">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs text-slate-500">Booking ID</p>
          <p className="font-mono text-xs text-slate-400">{booking.id}</p>
        </div>
        <Badge label="Active" variant="active" />
      </div>

      <dl className="grid grid-cols-1 gap-px sm:grid-cols-2">
        {rows.map(({ label, value }) => (
          <div key={label} className="px-6 py-3">
            <dt className="text-xs text-slate-500">{label}</dt>
            <dd className="mt-0.5 text-sm font-medium text-white">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
