export interface TimeRemaining {
  hours: number
  minutes: number
  seconds: number
  isOvertime: boolean
}

export function calcTimeRemaining(startTime: string, durationHours: number): TimeRemaining {
  const endMs = new Date(startTime).getTime() + durationHours * 3_600_000
  const diffMs = endMs - Date.now()

  const abs = Math.abs(diffMs)
  return {
    hours: Math.floor(abs / 3_600_000),
    minutes: Math.floor((abs % 3_600_000) / 60_000),
    seconds: Math.floor((abs % 60_000) / 1_000),
    isOvertime: diffMs < 0,
  }
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function endTime(startTime: string, durationHours: number): string {
  const end = new Date(new Date(startTime).getTime() + durationHours * 3_600_000)
  return formatDateTime(end.toISOString())
}
