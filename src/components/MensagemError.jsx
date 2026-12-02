import React from "react"

export default function MensagemError({mensagem}){

  if(!mensagem) return null;

  return(
    <span className="px-1 text-sm rounded-sm font-semibold text-red-600">
      {mensagem}
    </span>
  )

}