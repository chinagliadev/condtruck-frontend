import React from "react"
import { AlertCircle, Truck } from "lucide-react"

export default function Card({
  titulo,
  valor = 0,
  Icone = AlertCircle,
  IconeDecorativo = Truck,
}) {
  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl p-5 text-black
        border border-neutral-200 bg-white                
      "
    >
      <IconeDecorativo
        aria-hidden="true"
        strokeWidth={1}
        className="
          pointer-events-none absolute
          -bottom-8 -right-8
          h-40 w-40
          rotate-12
          text-black opacity-15
        "
      />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-medium text-neutral-400">{titulo}</h2>
        </div>

        <p className="mt-1 text-7xl tracking-tight">
          {valor}
        </p>

      </div>
    </div>
  )
}