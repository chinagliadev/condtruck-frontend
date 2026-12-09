import React, { useEffect, useState } from "react"
import { Search, X } from "lucide-react"
import { buscarBloco } from "../service/MoradorService"
import FiltroPeriodo from "./FiltroPeriodo"
import { hojeIso } from "../utils/DataUtil"

// função (e não constante) pra "hoje" ser calculado na hora, não no load do módulo
const filtrosIniciais = () => ({
  pesquisa: "",
  bloco: "",
  apartamento: "",
  status: "",
  dataInicio: hojeIso(),
  dataFim: hojeIso(),
})

// value = nome exato do enum StatusEntrega no backend
const OPCOES_STATUS = [
  { value: "AGUARDANDO_RETIRADA", label: "Aguardando" },
  { value: "ENTREGUE", label: "Entregue" },
  { value: "DEVOLVIDO", label: "Devolvido" },
  { value: "RECEBIDO", label: "Recebido" },
]

export default function FiltroTabela({ onBuscar, extras = [] }) {
  const [filtros, setFiltros] = useState(filtrosIniciais)
  const [blocos, setBlocos] = useState([])

  function handleChange(e) {
    const { name, value } = e.target
    setFiltros((prev) => ({ ...prev, [name]: value }))
  }

  function pesquisar(e) {
    e.preventDefault()
    onBuscar?.(filtros)
  }

  function limpar() {
    const iniciais = filtrosIniciais()
    setFiltros(iniciais)
    onBuscar?.(iniciais)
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
    "w-full border border-gray-300 p-2 lg:p-1 rounded-md focus:border-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-200"

  return (
    <form
      onSubmit={pesquisar}
      className="mt-5 grid grid-cols-1 gap-3 bg-white p-3 rounded-sm sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center"
    >
      <input
        name="pesquisa"
        type="text"
        value={filtros.pesquisa}
        onChange={handleChange}
        className={`${campo} sm:col-span-2 lg:flex-1 lg:min-w-60`}
        placeholder="Pesquisar por nome ou CPF"
        autoComplete="off"
      />

      <select
        name="bloco"
        value={filtros.bloco}
        onChange={handleChange}
        className={`${campo} lg:w-44`}
      >
        <option value="">Todos os blocos</option>
        {blocos.map((b) => (
          <option key={b.bloco} value={b.bloco}>{b.bloco}</option>
        ))}
      </select>

      <input
        name="apartamento"
        type="text"
        value={filtros.apartamento}
        onChange={handleChange}
        className={`${campo} lg:w-32`}
        placeholder="Apto"
        autoComplete="off"
      />

      {/* Filtros específicos de tela */}
      {extras.includes("periodo") && (
        <FiltroPeriodo
          dataInicio={filtros.dataInicio}
          dataFim={filtros.dataFim}
          onChange={(periodo) => setFiltros((prev) => ({ ...prev, ...periodo }))}
          className="sm:col-span-2 lg:w-60"
        />
      )}

      {extras.includes("status") && (
        <select
          name="status"
          value={filtros.status}
          onChange={handleChange}
          className={`${campo} lg:w-44`}
        >
          <option value="">Todos os status</option>
          {OPCOES_STATUS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      )}

      <button
        type="submit"
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-blue-950 py-2 px-3 font-medium text-white transition-colors hover:bg-blue-800 sm:col-span-2 lg:w-auto lg:py-1"
      >
        <Search size={18} />
        Buscar
      </button>

      <button
        type="button"
        onClick={limpar}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-gray-300 py-2 px-3 text-gray-700 transition-colors hover:bg-gray-100 sm:col-span-2 lg:w-auto lg:py-1"
      >
        <X size={18} />
        Limpar
      </button>
    </form>
  )
}