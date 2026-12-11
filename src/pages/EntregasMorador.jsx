
import React, { useEffect, useState } from "react"
import Header from "../components/Header"
import { Link, useParams } from "react-router"
import { CornerDownLeft, Search } from "lucide-react"
import Logotipo from "../components/Logotipo"
import StatusBadge from "../components/StatusBadge"
import { buscarEntregaPorMorador } from "../service/MoradorService"
import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"
import { formatarDataHora } from "../utils/MaskUtil"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemTitle,
  ItemActions,
} from "@/components/ui/item"

export default function EntregasMorador() {
  const { id } = useParams()

  const [entregas, setEntregas] = useState([])
  const [morador, setMorador] = useState(null)
  const [termo, setTermo] = useState("")
  const [pesquisa, setPesquisa] = useState("")

  useEffect(() => {
    let ativo = true

    const carregar = async () => {
      try {
        const data = await buscarEntregaPorMorador(id, pesquisa)

        if (!ativo) return

        setEntregas(data?.entregas?.content ?? [])
        setMorador(data?.morador ?? null)
      } catch (error) {
        if (!ativo) return

        notificacaoToast(
          "Ops, houve um erro ao consultar as entregas do morador",
          FEEDBACK_CODE.ERROR
        )

        console.error(error)
      }
    }

    carregar()

    return () => {
      ativo = false
    }
  }, [id, pesquisa])

  const pesquisar = () => setPesquisa(termo.trim())

  const limpar = () => {
    setTermo("")
    setPesquisa("")
  }

  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />

      <main className="flex-1 flex items-center justify-center bg-gray-100 p-3 sm:p-4">
        <div className="bg-white w-full max-w-xl border border-gray-300 rounded-md p-4 sm:p-6">

          {/* Cabeçalho */}
          <header>
            <div className="flex items-center justify-between gap-3 mb-3">
              <Logotipo />

              <Link
                to="/moradores"
                aria-label="Voltar para moradores"
                title="Voltar"
                className="shrink-0 font-extrabold text-gray-600 p-2 text-sm rounded-md hover:bg-gray-300 transition-colors"
              >
                <CornerDownLeft size={20} />
              </Link>
            </div>

            <h1 className="text-sm font-normal leading-snug wrap-break-words">
              <span className="font-bold text-neutral-900">
                {morador ? morador.nome : ""}
              </span>
            </h1>
          </header>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 mt-1 text-sm text-gray-600">
            <p>
              Bloco:{" "}
              <span className="font-bold text-neutral-900">
                {morador ? morador.bloco : ""}
              </span>
            </p>

            <p>
              Apartamento:{" "}
              <span className="font-bold text-neutral-900">
                {morador ? morador.apartamento : ""}
              </span>
            </p>
          </div>

          {/* Pesquisa */}
          <div className="mt-4">
            <div className="flex flex-col gap-2 mb-3">
              <label htmlFor="input-nome" className="text-sm font-medium">
                Entrega
              </label>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="input-nome"
                  type="text"
                  value={termo}
                  placeholder="Descrição, plataforma ou recebedor"
                  onChange={(e) => setTermo(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") pesquisar()
                  }}
                  className="w-full min-w-0 border p-2 rounded-md border-neutral-300 text-sm focus:outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-200"
                />

                <button
                  type="button"
                  onClick={pesquisar}
                  aria-label="Pesquisar entregas"
                  title="Pesquisar"
                  className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-700 text-white font-bold text-sm px-4 py-2 rounded-md transition-colors cursor-pointer"
                >
                  <Search size={16} />
                  Buscar
                </button>
              </div>

              {pesquisa && (
                <button
                  type="button"
                  onClick={limpar}
                  className="self-start text-sm text-gray-600 hover:underline cursor-pointer"
                >
                  Limpar filtro
                </button>
              )}
            </div>

            {/* Lista de entregas */}
            <ItemGroup className="w-full gap-2 max-h-96 overflow-y-auto pr-1 sm:pr-2">

              {entregas.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-6">
                  Nenhuma entrega encontrada.
                </p>
              )}

              {entregas.map((entrega) => (
                <Item
                  key={entrega.id}
                  role="listitem"
                  variant="outline"
                  size="sm"
                  className="w-full shrink-0 border-gray-200 flex flex-row flex-wrap items-center justify-between gap-3 py-3"
                >
                  <ItemContent className="flex-1 min-w-0 gap-1 items-start text-left">
                    <ItemTitle className="w-full text-neutral-900 font-bold text-sm sm:text-base text-left wrap-break-words">
                      {entrega.plataforma ?? "Não informado"}
                    </ItemTitle>

                    <ItemDescription className="text-xs text-gray-500 text-left">
                      Chegou em{" "}
                      {entrega.recebidoEm
                        ? formatarDataHora(entrega.recebidoEm)
                        : "data não informada"}
                    </ItemDescription>
                  </ItemContent>

                  <ItemActions className="shrink-0 flex items-center justify-end">
                    <StatusBadge
                      status={
                        entrega.status ??
                        (entrega.dataRetirada ? "Entregue" : "Aguardando")
                      }
                    />
                  </ItemActions>

                  {entrega.dataRetirada && (
                    <ItemFooter className="w-full flex flex-row flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-2 text-xs text-gray-500 text-left">
                      <span className="wrap-break-words">
                        Retirada por{" "}
                        <span className="font-semibold text-neutral-900">
                          {entrega.retiradaPor ?? "não informado"}
                        </span>
                      </span>

                      <span className="shrink-0">
                        {formatarDataHora(entrega.dataRetirada)}
                      </span>
                    </ItemFooter>
                  )}
                </Item>
              ))}

            </ItemGroup>
          </div>
        </div>
      </main>
    </main>
  )
}
