import React, { useEffect, useState } from "react"
import { BoxIcon, PackageCheck, Pencil } from "lucide-react"
import Header from "../components/Header"
import Menu from "../components/Menu"
import SessaoMenu from "../components/SessaoMenu"
import Tabela from "../components/Tabela"
import { useNavigate } from "react-router"
import { buscarEntregas, retirarEntrega } from "../service/EntregaService"
import { formatarDataHora } from "../utils/MaskUtil"
import StatusBadge from "../components/StatusBadge"
import ModalRetiradaEntrega from "./form/ModalRetiradaEntrega"
import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"

const colunas = [
  {
    titulo: "Destinatário",
    chave: "destinatario",
    render: (entrega) => <span className="font-bold">{entrega.destinatario}</span>
  },
  { titulo: "Plataforma", chave: "plataforma" },
  { titulo: "Descrição", chave: "descricao" },
  { titulo: "Recebido(a) em", chave: "recebidoEm" },
  { titulo: "Recebido(a) por", chave: "recebidoPor" },
  { titulo: "Data da retirada", chave: "dataRetirada" },
  {
    titulo: "Status",
    chave: "status",
    render: (entrega) => <StatusBadge status={entrega.status} />
  },
  { titulo: "Retirado por", chave: "retiradaPor" },
]


export default function Entrega() {

  const [entregas, setEntregas] = useState([]);
  const [modalRetirada, setModalRetirada] = useState(false);
  const [entregaSelecionada, setEntregaSelecionada] = useState(null);
  const [filtros, setFiltros] = useState({ pesquisa: "", bloco: "", apartamento: "" });

  const navigate = useNavigate();

  const fetchData = async (filtroAtuais = filtros) => {
    try {
      const data = await buscarEntregas(filtroAtuais);
      const entregasFormatadas = (data?.content ?? []).map((entrega) => ({
        ...entrega,
        recebidoEm: formatarDataHora(entrega.recebidoEm),
        dataRetirada: formatarDataHora(entrega.dataRetirada),
      }));
      setEntregas(entregasFormatadas);
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar as entregas", FEEDBACK_CODE.ERROR)
    }
  }

  useEffect(() => {
    fetchData();
  }, [])

  const handleRetiradaEntrega = async (moradorId) => {
    if (!entregaSelecionada?.id || entregaSelecionada.id <= 0) return;

    try {
      await retirarEntrega(entregaSelecionada.id, moradorId);

      notificacaoToast("Retirada realizada com sucesso", FEEDBACK_CODE.SUCCESS);
      fecharModal();
      await fetchData();
    } catch (error) {
      notificacaoToast("Ops houve um erro ao registrar a retirada da entrega", FEEDBACK_CODE.ERROR);
    }
  };

  const abrirModal = (entrega) => {
    setEntregaSelecionada(entrega)
    setModalRetirada(true)
  }

  const fecharModal = () => {
    setEntregaSelecionada(null)
    setModalRetirada(false)
  }

  const handleBuscar = (novosFiltros) => {
    setFiltros(novosFiltros);
    fetchData(novosFiltros);
  };

  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />

      <div className="grid grid-cols-12 gap-4 py-4 px-4 md:px-14">
        <Menu />

        <SessaoMenu titulo="Entrega" textoButton="Entrega" icon={BoxIcon} rotaCadastro="/entrega/cadastro">
          <Tabela
            colunas={colunas}
            itens={entregas}
            isFilter
            onBuscar={handleBuscar}
            acoes={(entrega) =>
              entrega.status === "Aguardando" && (
                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    aria-label="Registrar retirada"
                    className="bg-blue-950 text-white p-2  rounded-md cursor-pointer hover:bg-blue-800 transition-colors"
                    onClick={() => navigate(`/entrega/cadastro/${entrega.id}`)}
                    title="Editar Entrega"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    aria-label="Registrar retirada"
                    className="flex items-center gap-1 bg-green-600 text-white text-sm p-2  rounded-md cursor-pointer hover:bg-green-700 transition-colors"
                    onClick={() => (setModalRetirada(true), setEntregaSelecionada(entrega))}
                    title="Retirarada"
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
    </main>
  )
}