const ITEMS = [
  { color: 'bg-emerald-500', label: 'Available', hint: 'click to book' },
  { color: 'bg-yellow-400',  label: 'Booked',    hint: 'reserved' },
  { color: 'bg-red-500',     label: 'Occupied',  hint: 'in use' },
]

export function MapLegend() {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {ITEMS.map(({ color, label, hint }) => (
        <div key={label} className="flex items-center gap-2">
          <span className={`h-3 w-3 rounded-sm ${color}`} />
          <span className="text-sm text-slate-300">
            {label}
            <span className="ml-1 text-xs text-slate-500">({hint})</span>
          </span>
        </div>
      ))}
    </div>
  )
}
