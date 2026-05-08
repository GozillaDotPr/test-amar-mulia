import { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-slate-800/50 ring-1 ring-white/8 ${className}`}>
      {children}
    </div>
  )
}
