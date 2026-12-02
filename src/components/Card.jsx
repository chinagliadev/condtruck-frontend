import React from "react"
import { AlertCircle } from "lucide-react"

export default function Card({
  titulo,
  subtitulo,
  valor = 0,
  rodape,
  Icone = AlertCircle,
  corIcone = "bg-orange-600",
}) {
  return (
    <div className="border rounded-md border-gray-300 p-2">
      <div className="flex gap-2 items-center">
        <Icone size={36} color="white" className={`${corIcone} rounded-lg p-1`} />

        <div>
          <h2 className="font-bold text-base">{titulo}</h2>
          <span className="font-light text-sm text-gray-400">{subtitulo}</span>
        </div>
      </div>

      <div className="text-6xl">
        <p className="font-bold">{valor}</p>
      </div>

      <div className="text-sm text-gray-400 py-2">{rodape}</div>
    </div>
  )
}