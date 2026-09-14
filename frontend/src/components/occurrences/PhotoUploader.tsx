import { useEffect, useRef, useState } from "react"
import { ImagePlus, X } from "lucide-react"

type PhotoUploaderProps = {
  files: File[]
  onChange: (files: File[]) => void
  error?: string
}

const MAX_FILES = 5
const MAX_SIZE = 5 * 1024 * 1024
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"]

export default function PhotoUploader({ files, onChange, error }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [previews, setPreviews] = useState<{ file: File; url: string }[]>([])

  useEffect(() => {
    const nextPreviews = files.map((file) => ({ file, url: URL.createObjectURL(file) }))
    setPreviews(nextPreviews)
    return () => nextPreviews.forEach(({ url }) => URL.revokeObjectURL(url))
  }, [files])

  const handleFiles = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return
    setMessage(null)
    const validFiles: File[] = []
    for (const file of Array.from(selectedFiles)) {
      if (!ACCEPTED_TYPES.includes(file.type)) {
        setMessage("Use apenas imagens JPG, PNG ou WebP.")
        continue
      }
      if (file.size > MAX_SIZE) {
        setMessage("Cada imagem deve ter no máximo 5 MB.")
        continue
      }
      if (files.length + validFiles.length >= MAX_FILES) {
        setMessage(`Você pode adicionar no máximo ${MAX_FILES} fotos.`)
        break
      }
      validFiles.push(file)
    }
    if (validFiles.length > 0) onChange([...files, ...validFiles])
    if (inputRef.current) inputRef.current.value = ""
  }

  const removeFile = (fileToRemove: File) => onChange(files.filter((file) => file !== fileToRemove))

  return <div><div className="flex items-center justify-between"><div><p className="text-sm font-medium text-slate-700">Fotos</p><p className="mt-1 text-xs text-slate-500">Opcional · até 5 imagens de 5 MB cada</p></div><span className="text-xs text-slate-400">{files.length}/{MAX_FILES}</span></div><div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">{previews.map(({ file, url }) => <div key={`${file.name}-${file.lastModified}`} className="group relative aspect-square overflow-hidden rounded-lg border bg-slate-100"><img src={url} alt={`Pré-visualização de ${file.name}`} className="size-full object-cover" /><button type="button" onClick={() => removeFile(file)} className="absolute right-1.5 top-1.5 rounded-full bg-slate-900/75 p-1.5 text-white opacity-100 transition-opacity hover:bg-red-600 sm:opacity-0 sm:group-hover:opacity-100" aria-label={`Remover ${file.name}`}><X className="size-3.5" /></button></div>)}{files.length < MAX_FILES && <button type="button" onClick={() => inputRef.current?.click()} className="flex aspect-square flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-500 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"><ImagePlus className="size-6" aria-hidden="true" /><span className="mt-2 text-xs font-medium">Adicionar foto</span></button>}</div><input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(event) => handleFiles(event.target.files)} />{(message || error) && <p role="alert" className="mt-2 text-xs text-red-600">{message || error}</p>}</div>
}
