import { useTimer } from '../../hooks/useTimer'
import { pad2 } from '../../utils/timer'

interface Props {
  startTime: string
  durationHours: number
}

export function TimerDisplay({ startTime, durationHours }: Props) {
  const { hours, minutes, seconds, isOvertime } = useTimer(startTime, durationHours)

  return (
    <div className={`rounded-2xl p-6 text-center ring-1 ${
      isOvertime
        ? 'bg-orange-500/10 ring-orange-500/30'
        : 'bg-sky-500/10 ring-sky-500/30'
    }`}>
      <p className={`mb-2 text-xs font-semibold uppercase tracking-widest ${
        isOvertime ? 'text-orange-400' : 'text-sky-400'
      }`}>
        {isOvertime ? '⚠ Overtime' : 'Time Remaining'}
      </p>

      <div className="font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {pad2(hours)}
        <span className="mx-1 opacity-40">:</span>
        {pad2(minutes)}
        <span className="mx-1 opacity-40">:</span>
        {pad2(seconds)}
      </div>

      <p className="mt-2 text-xs text-slate-500">hh : mm : ss</p>
    </div>
  )
}
