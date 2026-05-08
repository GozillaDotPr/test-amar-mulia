type Variant = 'available' | 'occupied' | 'booked' | 'active' | 'overtime'

const styles: Record<Variant, string> = {
  available: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/25',
  occupied:  'bg-red-500/15 text-red-400 ring-red-500/25',
  booked:    'bg-yellow-500/15 text-yellow-400 ring-yellow-500/25',
  active:    'bg-sky-500/15 text-sky-400 ring-sky-500/25',
  overtime:  'bg-orange-500/15 text-orange-400 ring-orange-500/25',
}

interface BadgeProps {
  label: string
  variant: Variant
}

export function Badge({ label, variant }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[variant]}`}
    >
      {label}
    </span>
  )
}
