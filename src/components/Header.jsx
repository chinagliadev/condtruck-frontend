import React from "react"
import { Truck, User } from "lucide-react"
import { useAuth } from "../service/AuthContexto"

export default function Header() {

  const {usuario, logout} = useAuth();

  return (
    <header className=" py-1 px-4 md:px-14 flex justify-between items-center gap-2 border-b border-gray-300">
      <h1 className="font-bold text-orange-600 text-2xl md:text-md flex items-center gap-1">
        Condo<span className="text-blue-950">Track</span>
      </h1>

      <div className=" p-1 rounded-sm flex items-center gap-3 min-w-0">
        <div className="hidden sm:flex flex-col min-w-0 text-sm">
          <p className="text-black font-bold uppercase">{usuario.nome}</p>
          <span className="text-sm text-gray-500 truncate">{usuario.email}</span>
        </div>
      </div>
    </header>
  )
}