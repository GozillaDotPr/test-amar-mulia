import { InputHTMLAttributes } from 'react'

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function InputField({ label, error, id, ...props }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-xl bg-slate-700/60 px-4 py-2.5 text-sm text-white
          placeholder-slate-500 ring-1 transition-all focus:outline-none
          ${error ? 'ring-red-500/60 focus:ring-red-500' : 'ring-white/10 focus:ring-sky-500/60'}`}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}
