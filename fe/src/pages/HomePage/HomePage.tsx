import { useState } from 'react'
import { ParkingMap } from '../../components/ParkingMap/ParkingMap'
import { MapLegend } from '../../components/ParkingMap/MapLegend'
import { SearchBar } from '../../components/SearchBar/SearchBar'
import { useBooking } from '../../hooks/useBooking'
import { filterSlots, slotStats } from '../../utils/parkingHelpers'

export function HomePage() {
  const { slots } = useBooking()
  const [query, setQuery]             = useState('')
  const [filterSize, setFilterSize]   = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const filtered = filterSlots(slots, query, filterSize, filterStatus)
  const stats    = slotStats(slots)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">Parking Map</h1>
        <p className="mt-1 text-sm text-slate-400">
          {stats.available} available · {stats.booked} booked · {stats.occupied} occupied
        </p>
      </div>

      {/* Stats row */}
      <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
        <StatCard value={stats.available} label="Available" color="text-emerald-400" ring="ring-emerald-500/20" />
        <StatCard value={stats.booked}    label="Booked"    color="text-yellow-400"  ring="ring-yellow-500/20" />
        <StatCard value={stats.occupied}  label="Occupied"  color="text-red-400"     ring="ring-red-500/20" />
      </div>

      {/* Search */}
      <div className="mb-5">
        <SearchBar
          query={query}
          filterSize={filterSize}
          filterStatus={filterStatus}
          onQueryChange={setQuery}
          onSizeChange={setFilterSize}
          onStatusChange={setFilterStatus}
        />
      </div>

      {/* Legend */}
      <div className="mb-4">
        <MapLegend />
      </div>

      {/* Map */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-800/40 py-20 ring-1 ring-white/8">
          <span className="text-4xl">🔍</span>
          <p className="mt-3 text-slate-400">No slots match your filter</p>
        </div>
      ) : (
        <ParkingMap slots={filtered} />
      )}
    </main>
  )
}

function StatCard({
  value, label, color, ring,
}: { value: number; label: string; color: string; ring: string }) {
  return (
    <div className={`rounded-xl bg-slate-800/50 p-4 text-center ring-1 ${ring}`}>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="mt-0.5 text-xs text-slate-400">{label}</p>
    </div>
  )
}
