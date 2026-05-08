import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { BookingForm } from '../../components/BookingForm/BookingForm'
import { Card } from '../../components/UI/Card'
import { Badge } from '../../components/UI/Badge'
import { useBooking } from '../../hooks/useBooking'
import { BookingFormData } from '../../types/booking'

export function BookingPage() {
  const { slotId } = useParams<{ slotId: string }>()
  const navigate = useNavigate()
  const { getSlotById, createBooking } = useBooking()
  const [loading, setLoading] = useState(false)

  const slot = slotId ? getSlotById(slotId) : undefined

  if (!slot) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-5xl">🚫</p>
        <h2 className="mt-4 text-xl font-semibold text-white">Slot not found</h2>
        <p className="mt-2 text-sm text-slate-400">This parking slot doesn't exist.</p>
        <Link to="/" className="mt-6 inline-block text-sm text-sky-400 hover:underline">
          ← Back to map
        </Link>
      </main>
    )
  }

  if (slot.status !== 'available') {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-5xl">⛔</p>
        <h2 className="mt-4 text-xl font-semibold text-white">Slot unavailable</h2>
        <p className="mt-2 text-sm text-slate-400">
          Slot <span className="font-mono text-white">{slot.slotNumber}</span> is currently{' '}
          {slot.status}.
        </p>
        <Link to="/" className="mt-6 inline-block text-sm text-sky-400 hover:underline">
          ← Back to map
        </Link>
      </main>
    )
  }

  async function handleSubmit(data: BookingFormData) {
    setLoading(true)
    // small delay for UX feedback
    await new Promise((r) => setTimeout(r, 400))
    const booking = createBooking(slotId!, data)
    navigate(`/booking-detail/${booking.id}`, { state: { fresh: true } })
  }

  const sizeLabel: Record<string, string> = { small: 'S', medium: 'M', large: 'L' }

  return (
    <main className="mx-auto max-w-lg px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to map
      </Link>

      <h1 className="mb-6 text-2xl font-semibold text-white">Book a Slot</h1>

      {/* Slot info */}
      <Card className="mb-6 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Slot</p>
            <p className="font-mono text-2xl font-bold text-white">{slot.slotNumber}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-slate-700/60 px-2.5 py-1 text-xs font-medium text-slate-300">
              Size {sizeLabel[slot.size]}
            </span>
            <Badge label="Available" variant="available" />
          </div>
        </div>
      </Card>

      {/* Form */}
      <Card className="p-6">
        <BookingForm onSubmit={handleSubmit} isLoading={loading} />
      </Card>
    </main>
  )
}
