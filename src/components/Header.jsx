import React from "react"
import { Truck, User } from "lucide-react"
import { useAuth } from "../service/AuthContexto"

export default function Header() {

  const {usuario, logout} = useAuth();

  return (
    <header className="bg-blue-950 p-3 px-4 md:px-14 flex justify-between items-center gap-2">
      <h1 className="font-bold text-orange-600 text-2xl md:text-4xl flex items-center gap-1">
        <Truck className="w-6 h-6 md:w-10 md:h-10" />
        Condo<span className="text-white">Track</span>
      </h1>

      <div className="cursor-pointer hover:bg-blue-800 transition p-1 rounded-sm flex items-center gap-3 min-w-0">
        <User className="w-6 h-6 md:w-8 md:h-8 shrink-0" color="white" />

        <div className="hidden sm:flex flex-col min-w-0">
          <p className="text-white font-bold">{usuario.nome}</p>
          <span className="text-sm text-white truncate">{usuario.email}</span>
        </div>
      </div>
    </header>
  )
}