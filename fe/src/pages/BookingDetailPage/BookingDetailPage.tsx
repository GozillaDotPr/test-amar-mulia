import { useState } from 'react'
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom'
import { TimerDisplay } from '../../components/TimerDisplay/TimerDisplay'
import { BookingCard } from '../../components/BookingCard/BookingCard'
import { Card } from '../../components/UI/Card'
import { Button } from '../../components/UI/Button'
import { useBooking } from '../../hooks/useBooking'

export function BookingDetailPage() {
  const { bookingId } = useParams<{ bookingId: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const { getBookingById, endParking } = useBooking()
  const [confirming, setConfirming] = useState(false)

  const booking = bookingId ? getBookingById(bookingId) : undefined
  const isFresh = (location.state as { fresh?: boolean } | null)?.fresh

  if (!booking) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-5xl">📋</p>
        <h2 className="mt-4 text-xl font-semibold text-white">Booking not found</h2>
        <p className="mt-2 text-sm text-slate-400">This booking may have already ended.</p>
        <Link to="/" className="mt-6 inline-block text-sm text-sky-400 hover:underline">
          ← Back to map
        </Link>
      </main>
    )
  }

  async function handleEndParking() {
    setConfirming(true)
    await new Promise((r) => setTimeout(r, 300))
    endParking(booking!.id)
    navigate('/', { replace: true })
  }

  return (
    <main className="mx-auto max-w-lg px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to map
      </Link>

      {/* Success banner (shown right after booking) */}
      {isFresh && (
        <div className="mb-5 flex items-start gap-3 rounded-xl bg-emerald-500/10 p-4 ring-1 ring-emerald-500/25">
          <span className="text-lg">✅</span>
          <div>
            <p className="text-sm font-medium text-emerald-400">Booking confirmed!</p>
            <p className="text-xs text-slate-400 mt-0.5">Your slot has been reserved. See details below.</p>
          </div>
        </div>
      )}

      <h1 className="mb-6 text-2xl font-semibold text-white">Booking Detail</h1>

      {/* Timer */}
      <div className="mb-5">
        <TimerDisplay startTime={booking.startTime} durationHours={booking.durationHours} />
      </div>

      {/* Info card */}
      <Card className="mb-6 overflow-hidden">
        <BookingCard booking={booking} />
      </Card>

      {/* End session */}
      <Button
        variant="danger"
        size="lg"
        className="w-full"
        onClick={handleEndParking}
        disabled={confirming}
      >
        {confirming ? 'Ending session…' : '🛑 End Parking Session'}
      </Button>

      <p className="mt-3 text-center text-xs text-slate-500">
        This will release the slot and delete booking data.
      </p>
    </main>
  )
}
