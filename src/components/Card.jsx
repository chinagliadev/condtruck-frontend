import React from "react"
import { AlertCircle, Flower2, Truck } from "lucide-react"

export default function Card({
  titulo,
  valor = 0,
  rodape,
  Icone = AlertCircle,
  IconeDecorativo = Truck, 
}) {
  return (
    <div
      className="
        relative overflow-hidden
        bg-orange-600 rounded-2xl p-5 text-white
        shadow-sm hover:shadow-lg transition-all duration-300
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
          text-white opacity-20
        "
      />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <h2 className="font-medium text-base">{titulo}</h2>
        </div>

        <p className="mt-6 text-4xl font-bold tracking-tight">{valor}</p>

        <span className="mt-4 inline-block text-xs text-orange-50">
          {rodape}
        </span>
      </div>
    </div>
  )
}