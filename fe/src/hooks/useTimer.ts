import { useState, useEffect } from 'react'
import { calcTimeRemaining, TimeRemaining } from '../utils/timer'

export function useTimer(startTime: string, durationHours: number): TimeRemaining {
  const [time, setTime] = useState<TimeRemaining>(() =>
    calcTimeRemaining(startTime, durationHours),
  )

  useEffect(() => {
    const id = setInterval(() => {
      setTime(calcTimeRemaining(startTime, durationHours))
    }, 1000)
    return () => clearInterval(id)
  }, [startTime, durationHours])

  return time
}
