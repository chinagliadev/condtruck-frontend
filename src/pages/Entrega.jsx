import React, { useEffect, useState } from "react"
import { BoxIcon, ImageOff, PackageCheck, Pencil, X } from "lucide-react"
import Header from "../components/Header"
import Menu from "../components/Menu"
import SessaoMenu from "../components/SessaoMenu"
import Tabela from "../components/Tabela"
import { useNavigate } from "react-router"
import { buscarEntregas, exportarEntregas, retirarEntrega } from "../service/EntregaService"
import { formatarDataHora } from "../utils/MaskUtil"
import { hojeIso } from "../utils/DataUtil"
import StatusBadge from "../components/StatusBadge"
import ModalRetiradaEntrega from "./form/ModalRetiradaEntrega"
import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"

const filtrosIniciais = () => ({
  pesquisa: "",
  bloco: "",
  apartamento: "",
  status: "",
  dataInicio: hojeIso(),
  dataFim: hojeIso(),
})

function baixarArquivo(blob, nomeArquivo) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = nomeArquivo
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export default function Entrega() {
  const [entregas, setEntregas] = useState([])
  const [modalRetirada, setModalRetirada] = useState(false)
  const [entregaSelecionada, setEntregaSelecionada] = useState(null)
  const [filtros, setFiltros] = useState(filtrosIniciais)
  const [fotoAberta, setFotoAberta] = useState(null)
  const [pagina, setPagina] = useState(0)
  const [totalPaginas, setTotalPaginas] = useState(0)
  const [carregando, setCarregando] = useState(false)

  const navigate = useNavigate()

  const colunas = [
    {
      titulo: "Foto",
      chave: "fotoUrl",
      render: (entrega) => (
        <div className="flex justify-center">
          {entrega.fotoUrl ? (
            <button
              type="button"
              onClick={() => setFotoAberta(entrega.fotoUrl)}
              aria-label="Ampliar foto da entrega"
            >
              <img
                src={entrega.fotoUrl}
                alt="Foto da entrega"
                className="w-12 h-12 object-cover rounded-md border border-gray-200 hover:opacity-80 transition-opacity cursor-pointer"
              />
            </button>
          ) : (
            <div
              className="w-7 h-7 flex items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 text-gray-400"
              title="Não possui foto"
            >
              <ImageOff size={20} />
            </div>
          )}
        </div>
      ),
    },
    {
      titulo: "Destinatário",
      chave: "destinatario",
      render: (entrega) => <span className="font-bold">{entrega.destinatario}</span>,
    },
    { titulo: "Plataforma", chave: "plataforma" },
    { titulo: "Descrição", chave: "descricao" },
    { titulo: "Recebido(a) em", chave: "recebidoEm" },
    { titulo: "Recebido(a) por", chave: "recebidoPor" },
    { titulo: "Data da retirada", chave: "dataRetirada" },
    {
      titulo: "Status",
      chave: "status",
      render: (entrega) => <StatusBadge status={entrega.status} />,
    },
    { titulo: "Retirado por", chave: "retiradaPor" },
  ]

  const fetchData = async () => {
    setCarregando(true)
    try {
      const data = await buscarEntregas({ ...filtros, page: pagina })
      const entregasFormatadas = (data?.content ?? []).map((entrega) => ({
        ...entrega,
        recebidoEm: formatarDataHora(entrega.recebidoEm),
        dataRetirada: formatarDataHora(entrega.dataRetirada),
      }))
      setEntregas(entregasFormatadas)
      setTotalPaginas(data?.totalPages ?? 0)
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar as entregas", FEEDBACK_CODE.ERROR)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [filtros, pagina])

  useEffect(() => {
    const fecharComEsc = (e) => {
      if (e.key === "Escape") setFotoAberta(null)
    }
    document.addEventListener("keydown", fecharComEsc)
    return () => document.removeEventListener("keydown", fecharComEsc)
  }, [])

  const handleRetiradaEntrega = async (moradorId) => {
    if (!entregaSelecionada?.id || entregaSelecionada.id <= 0) return

    try {
      await retirarEntrega(entregaSelecionada.id, moradorId)

      notificacaoToast("Retirada realizada com sucesso", FEEDBACK_CODE.SUCCESS)
      fecharModal()
      await fetchData()
    } catch (error) {
      notificacaoToast("Ops houve um erro ao registrar a retirada da entrega", FEEDBACK_CODE.ERROR)
    }
  }

  const abrirModal = (entrega) => {
    setEntregaSelecionada(entrega)
    setModalRetirada(true)
  }

  const fecharModal = () => {
    setEntregaSelecionada(null)
    setModalRetirada(false)
  }

  const handleBuscar = (novosFiltros) => {
    setFiltros(novosFiltros)
    setPagina(0)
  }

  const handleExportar = async (filtrosAtuais) => {
    try {
      const blob = await exportarEntregas(filtrosAtuais)
      baixarArquivo(blob, `entregas_${hojeIso()}.xlsx`)
      notificacaoToast("Exportação concluída", FEEDBACK_CODE.SUCCESS)
    } catch (error) {
      notificacaoToast("Ops houve um erro ao exportar as entregas", FEEDBACK_CODE.ERROR)
    }
  }

  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />

      <div className="grid grid-cols-12 gap-4 py-4 px-4 md:px-14">
        <Menu />

        <SessaoMenu
          titulo="Entrega"
          textoButton="Entrega"
          icon={BoxIcon}
          rotaCadastro="/entrega/cadastro"
          isBackground={false}
        >
          <Tabela
            colunas={colunas}
            itens={entregas}
            isFilter
            extras={["status", "periodo"]}
            onBuscar={handleBuscar}
            onExportar={handleExportar}
            carregando={carregando}
            paginaAtual={pagina}
            totalPaginas={totalPaginas}
            aoMudarPagina={setPagina}
            acoes={(entrega) =>
              entrega.status === "Aguardando" && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Editar entrega"
                    className="bg-neutral-900 text-white p-2 rounded-md cursor-pointer hover:bg-neutral-700 transition-colors"
                    onClick={() => navigate(`/entrega/cadastro/${entrega.id}`)}
                    title="Editar Entrega"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    aria-label="Registrar retirada"
                    className="flex items-center gap-1 bg-neutral-700 text-white text-sm p-2 rounded-md cursor-pointer hover:bg-neutral-600 transition-colors"
                    onClick={() => abrirModal(entrega)}
                    title="Retirada"
                  >
                    <PackageCheck size={16} />
                  </button>
                </div>
              )
            }
          />
        </SessaoMenu>
      </div>

      <ModalRetiradaEntrega
        open={modalRetirada}
        onClose={fecharModal}
        onConfirm={handleRetiradaEntrega}
        nome={entregaSelecionada?.destinatario}
      />

      {fotoAberta && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setFotoAberta(null)}
        >
          <button
            type="button"
            onClick={() => setFotoAberta(null)}
            aria-label="Fechar"
            className="absolute top-4 right-4 text-white hover:text-gray-300"
          >
            <X size={32} />
          </button>
          <img
            src={fotoAberta}
            alt="Foto da entrega em tamanho real"
            className="max-w-full max-h-full rounded-md"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}