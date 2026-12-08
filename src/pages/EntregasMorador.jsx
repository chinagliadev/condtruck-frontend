import React, { useEffect, useState } from "react"
import Header from "../components/Header"
import { Link, useParams } from "react-router"
import { CornerDownLeft, TruckIcon, Search } from "lucide-react"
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
  ItemMedia,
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
        notificacaoToast("Ops, houve um erro ao consultar as entregas do morador", FEEDBACK_CODE.ERROR)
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

      <main className="flex-1 flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white max-w-xl w-full border border-gray-300 rounded-md p-6">
          <header>
            <div className="flex items-center justify-between">
              <Logotipo />

              <Link
                to="/moradores"
                aria-label="Voltar para moradores"
                title="Voltar"
                className="font-extrabold text-gray-600 p-1 text-sm rounded-md hover:bg-gray-300 transition-colors"
              >
                <CornerDownLeft />
              </Link>
            </div>

            <h1 className="text-xl font-normal">
              Entregas do Morador <span className="font-bold">{morador ? morador.nome : ""}</span>
            </h1>
          </header>

          <div className="flex items-center justify-between gap-0.5 mt-1 text-x">
            <p>Bloco: <span className="font-bold">{morador ? morador.bloco : ""}</span></p>
            <span>Apartamento: <span className="font-bold">{morador ? morador.apartamento : ""}</span></span>
          </div>

          <div className="mt-2">
            <div className="flex flex-col gap-1 mb-2">
              <label htmlFor="input-nome">Entrega</label>
              <div className="flex gap-2">
                <input
                  id="input-nome"
                  type="text"
                  value={termo}
                  placeholder="Descrição, plataforma ou recebedor"
                  onChange={(e) => setTermo(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") pesquisar()
                  }}
                  className="flex-1 border p-1 rounded-md border-blue-950"
                />
                <button
                  type="button"
                  onClick={pesquisar}
                  aria-label="Pesquisar entregas"
                  title="Pesquisar"
                  className="flex items-center gap-1 bg-blue-950 hover:bg-blue-900 text-white font-bold text-sm px-3 rounded-md transition-colors cursor-pointer"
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

            <ItemGroup className="gap-2 max-h-96 overflow-y-auto pr-2">
              {entregas.length === 0 && (
                <p className="text-sm text-gray-500 text-center">Nenhuma entrega encontrada.</p>
              )}

              {entregas.map((entrega) => (
                <Item
                  key={entrega.id}
                  role="listitem"
                  variant="outline"
                  size="sm"
                  className="shrink-0 border-gray-200"
                >
                  <ItemMedia >
                    <TruckIcon size={12} />
                  </ItemMedia>

                  <ItemContent className="min-w-0">
                    <ItemTitle className="text-blue-950 font-bold">
                      {entrega.plataforma ?? "Não informado"}
                    </ItemTitle>
                    <ItemDescription className="text-xs text-gray-500">
                      Chegou em{" "}
                      {entrega.recebidoEm ? formatarDataHora(entrega.recebidoEm) : "data não informada"}
                    </ItemDescription>
                  </ItemContent>

                  <ItemActions className="text-xs">
                    <StatusBadge
                      status={entrega.status ?? (entrega.dataRetirada ? "Entregue" : "Aguardando")}
                    />
                  </ItemActions>

                  {entrega.dataRetirada && (
                    <ItemFooter className="border-t border-gray-100 pt-2 text-xs text-gray-500">
                      <span>
                        Retirada por{" "}
                        <span className="font-semibold text-blue-950">
                          {entrega.retiradaPor ?? "não informado"}
                        </span>
                      </span>
                      <span>{formatarDataHora(entrega.dataRetirada)}</span>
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