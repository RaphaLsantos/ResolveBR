import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react"

type FormFieldProps = {
  label: string
  error?: string
  hint?: string
  required?: boolean
} & (InputHTMLAttributes<HTMLInputElement> | TextareaHTMLAttributes<HTMLTextAreaElement>)

export default function FormField({ label, error, hint, required, ...props }: FormFieldProps) {
  const isTextarea = props.name === "description"
  const className = `mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${error ? "border-red-400" : "border-slate-200"}`

  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}{required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
      {isTextarea ? <textarea {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)} className={className} /> : <input {...(props as InputHTMLAttributes<HTMLInputElement>)} className={className} />}
      {hint && !error && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
      {error && <span role="alert" className="mt-1 block text-xs font-normal text-red-600">{error}</span>}
    </label>
  )
}
