import React from "react"
import { Truck, User } from "lucide-react"
import { useAuth } from "../service/AuthContexto"
import nechi from "../assets/img/logotipo-nechi-remover-fundo.png"

export default function Header() {

  const {usuario, logout} = useAuth();

  return (
    <header className=" py-1 px-4 md:px-14 flex justify-between items-center gap-2 border-b border-gray-300">
      <img src={nechi} alt="Logotipo Netchi" className="h-12" />

      <div className=" p-1 rounded-sm flex items-center gap-3 min-w-0">
        <div className="hidden sm:flex flex-col min-w-0 text-sm">
          <p className="text-black font-bold uppercase">{usuario.nome}</p>
          <span className="text-sm text-gray-500 truncate">{usuario.email}</span>
        </div>
      </div>
    </header>
  )
}