import React, { useEffect, useState } from "react"
import { Search } from "lucide-react"
import { buscarBloco } from "../service/MoradorService"

export default function FiltroTabela({ onBuscar }) {
  const [pesquisa, setPesquisa] = useState("")
  const [bloco, setBloco] = useState("")
  const [apartamento, setApartamento] = useState("")
  const [blocos, setBlocos] = useState([])

  function pesquisarMorador(e) {
    e.preventDefault()
    onBuscar?.({ pesquisa, bloco, apartamento })
  }

  useEffect(() => {
    async function carregarBloco() {
      try {
        const response = await buscarBloco()
        setBlocos(response ?? [])
      } catch (err) {
        console.error("Erro ao carregar blocos:", err)
        setBlocos([])
      }
    }
    carregarBloco()
  }, [])

  const campo =
    "border border-gray-300 py-2 px-3 rounded-md focus:border-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-200"

  return (
    <form onSubmit={pesquisarMorador} className="mt-5 flex flex-wrap items-center gap-3">
      <input
        id="input-pesquisa"
        type="text"
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
        className={`${campo} min-w-55 flex-1`}
        placeholder="Pesquisar por nome ou CPF"
        autoComplete="off"
      />

      <select
        id="select-bloco"
        value={bloco}
        onChange={(e) => setBloco(e.target.value)}
        className={`${campo} w-44`}
      >
        <option value="">Todos os blocos</option>
        {blocos.map((b) => (
          <option key={b.bloco} value={b.bloco}>{b.bloco}</option>
        ))}
      </select>

      <input
        id="input-apartamento"
        type="text"
        value={apartamento}
        onChange={(e) => setApartamento(e.target.value)}
        className={`${campo} w-32`}
        placeholder="Apto"
        autoComplete="off"
      />

      <button
        type="submit"
        className="flex cursor-pointer items-center gap-2 rounded-md bg-blue-950 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-800"
      >
        <Search size={18} />
        Buscar
      </button>
    </form>
  )
}