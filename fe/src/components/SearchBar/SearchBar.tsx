interface SearchBarProps {
  query: string
  filterSize: string
  filterStatus: string
  onQueryChange: (v: string) => void
  onSizeChange: (v: string) => void
  onStatusChange: (v: string) => void
}

export function SearchBar({
  query, filterSize, filterStatus,
  onQueryChange, onSizeChange, onStatusChange,
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      {/* Search */}
      <div className="relative flex-1">
        <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8"/><path strokeLinecap="round" d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Search slot…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="w-full rounded-xl bg-slate-800/60 py-2.5 pl-9 pr-4 text-sm text-white
            placeholder-slate-500 ring-1 ring-white/10 focus:outline-none focus:ring-sky-500/50 transition-all"
        />
      </div>

      <select value={filterSize} onChange={(e) => onSizeChange(e.target.value)}
        className="rounded-xl bg-slate-800/60 px-3 py-2.5 text-sm text-slate-300 ring-1 ring-white/10
          focus:outline-none focus:ring-sky-500/50 transition-all">
        <option value="all">All Sizes</option>
        <option value="small">Small</option>
        <option value="medium">Medium</option>
        <option value="large">Large</option>
      </select>

      <select value={filterStatus} onChange={(e) => onStatusChange(e.target.value)}
        className="rounded-xl bg-slate-800/60 px-3 py-2.5 text-sm text-slate-300 ring-1 ring-white/10
          focus:outline-none focus:ring-sky-500/50 transition-all">
        <option value="all">All Status</option>
        <option value="available">Available</option>
        <option value="booked">Booked</option>
        <option value="occupied">Occupied</option>
      </select>
    </div>
  )
}
