import { Loader2 } from "lucide-react"

export default function Loading({ texto = "Carregando..." }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-10">
      <Loader2 className="size-10 animate-spin text-neutral-700" />
      <span className="text-sm text-gray-500">{texto}</span>
    </div>
  )
}