import React, { useEffect, useState } from "react"
import { Import, Loader2, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { buscarBloco } from "../service/MoradorService"
import FiltroPeriodo from "./FiltroPeriodo"
import { hojeIso } from "../utils/DataUtil"

const filtrosIniciais = () => ({
  pesquisa: "",
  bloco: "",
  apartamento: "",
  status: "",
  dataInicio: hojeIso(),
  dataFim: hojeIso(),
})

const OPCOES_STATUS = [
  { value: "AGUARDANDO_RETIRADA", label: "Aguardando" },
  { value: "ENTREGUE", label: "Entregue" },
]

export const CAMPO =
  "h-9 w-full rounded-md border border-gray-300 bg-white px-2 " +
  "focus:border-blue-950 focus:outline-none focus:ring-2 focus:ring-blue-200"

const BOTAO_DESABILITADO = "disabled:cursor-not-allowed disabled:opacity-60"

/**
 * @param {Object} props
 * @param {(filtros: Object) => void} [props.onBuscar] - Chamada ao buscar ou limpar
 * @param {(filtros: Object) => Promise<void>} [props.onExportar] - Se passada, exibe o botão "Exportar Excel"
 * @param {string[]} [props.extras=[]] - Filtros extras ("status", "periodo")
 * @param {Object} [props.valoresIniciais] - Valores iniciais do formulário
 * @param {boolean} [props.carregando=false] - true enquanto a página busca os dados; trava Buscar e Limpar
 */
export default function FiltroTabela({
  onBuscar,
  onExportar,
  extras = [],
  valoresIniciais,
  carregando = false,
}) {
  const [filtros, setFiltros] = useState(() => valoresIniciais ?? filtrosIniciais())
  const [blocos, setBlocos] = useState([])
  const [exportando, setExportando] = useState(false)

  const ocupado = carregando || exportando

  function handleChange(e) {
    const { name, value } = e.target
    setFiltros((prev) => ({ ...prev, [name]: value }))
  }

  function montarFiltros() {
    const hoje = hojeIso()
    const periodoPadrao = filtros.dataInicio === hoje && filtros.dataFim === hoje
    const buscandoPorNome = filtros.pesquisa.trim() !== ""

    return buscandoPorNome && periodoPadrao
      ? { ...filtros, dataInicio: "", dataFim: "" }
      : filtros
  }

  function pesquisar(e) {
    e.preventDefault()
    if (ocupado) return
    onBuscar?.(montarFiltros())
  }

  async function exportar() {
    if (!onExportar || ocupado) return

    setExportando(true)
    try {
      await onExportar(montarFiltros())
    } finally {
      setExportando(false)
    }
  }

  function limpar() {
    if (ocupado) return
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

  return (
    <form
      onSubmit={pesquisar}
      className="mt-5 grid grid-cols-1 gap-3 rounded-sm bg-white p-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center"
    >
      <input
        name="pesquisa"
        type="text"
        value={filtros.pesquisa}
        onChange={handleChange}
        className={`${CAMPO} sm:col-span-2 lg:min-w-60 lg:flex-1`}
        placeholder="Pesquisar por nome ou CPF"
        autoComplete="off"
      />

      <select
        name="bloco"
        value={filtros.bloco}
        onChange={handleChange}
        className={`${CAMPO} lg:w-44`}
      >
        <option value="">Todos os blocos</option>
        {blocos.map((b) => (
          <option key={b.bloco} value={b.bloco}>
            {b.bloco}
          </option>
        ))}
      </select>

      <input
        name="apartamento"
        type="text"
        value={filtros.apartamento}
        onChange={handleChange}
        className={`${CAMPO} lg:w-32`}
        placeholder="Apto"
        autoComplete="off"
      />

      {extras.includes("periodo") && (
        <FiltroPeriodo
          dataInicio={filtros.dataInicio}
          dataFim={filtros.dataFim}
          onChange={(periodo) => setFiltros((prev) => ({ ...prev, ...periodo }))}
          className={`${CAMPO} sm:col-span-2 lg:w-60`}
        />
      )}

      {extras.includes("status") && (
        <select
          name="status"
          value={filtros.status}
          onChange={handleChange}
          className={`${CAMPO} lg:w-44`}
        >
          <option value="">Todos os status</option>
          {OPCOES_STATUS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      )}

      <Button
        type="submit"
        disabled={ocupado}
        className={`h-9 w-full cursor-pointer gap-2 bg-blue-950 text-white hover:bg-blue-800 sm:col-span-2 lg:w-auto ${BOTAO_DESABILITADO}`}
      >
        {carregando ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
        {carregando ? "Buscando..." : "Buscar"}
      </Button>

      <Button
        type="button"
        variant="outline"
        onClick={limpar}
        disabled={ocupado}
        className={`h-9 w-full cursor-pointer gap-2 border-gray-300 text-gray-700 hover:bg-gray-100 sm:col-span-2 lg:w-auto ${BOTAO_DESABILITADO}`}
      >
        <X size={18} />
        Limpar
      </Button>

      {onExportar && (
        <Button
          type="button"
          onClick={exportar}
          disabled={ocupado}
          className={`h-9 w-full cursor-pointer gap-2 bg-green-800 text-white hover:bg-green-700 sm:col-span-2 lg:w-auto ${BOTAO_DESABILITADO}`}
        >
          {exportando ? <Loader2 size={18} className="animate-spin" /> : <Import size={18} />}
          {exportando ? "Exportando..." : "Exportar Excel"}
        </Button>
      )}
    </form>
  )
}