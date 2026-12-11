import React from "react"
import nechi from "../assets/img/logotipo-nechi-remover-fundo.png"

export default function Logotipo(){
  return(
    <img
      src={nechi}
      alt="Logotipo Nechi"
      className="h-8 w-auto object-contain"
    />
  )
}