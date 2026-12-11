import React, { useState, useEffect } from "react"
import { Pencil, Trash, Truck, UserGroup } from "lucide-react"
import Header from "../components/Header"
import Menu from "../components/Menu"
import SessaoMenu from "../components/SessaoMenu"
import Tabela from "../components/Tabela"
import { buscarMorador, remover } from "../service/MoradorService"
import { useNavigate } from "react-router"
import ModalRemover from "../components/ModalRemover"
import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"
import { mascaraCPF, mascaraCPFCensurado } from "../utils/MaskUtil"

const colunas = [
  {
    titulo: "Nome",
    chave: "nome",
    render: (morador) => <span className="font-bold">{morador.nome}</span>
  },
  { titulo: "CPF", chave: "cpf" },
  { titulo: "Telefone", chave: "telefone" },
  { titulo: "Bloco", chave: "bloco" },
  { titulo: "Apartamento", chave: "apartamento" },
]

export default function Moradores() {

  const [moradores, setMoradores] = useState([]);
  const [modalExcluir, setModalExcluir] = useState(false);
  const [moradorSelecionado, setMoradorSelecionado] = useState(null);
  const [filtros, setFiltros] = useState({ pesquisa: "", bloco: "", apartamento: "" });
  const [pagina, setPagina] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const data = await buscarMorador({ ...filtros, page: pagina });
      const moradoresFormatados = data.content.map((morador) => ({
        ...morador,
        cpf: mascaraCPFCensurado(morador.cpf),
        telefone: morador.telefone.replace(
          /^(\d{2})(\d{5})(\d{4})$/,
          "($1) $2-$3"
        ),
      }));

      setMoradores(moradoresFormatados);
      setTotalPaginas(data.totalPages);
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar os moradores", FEEDBACK_CODE.ERROR);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filtros, pagina]);

  const handleBuscar = (novosFiltros) => {
    setFiltros(novosFiltros);
    setPagina(0); // volta pra primeira página sempre que o filtro muda
  };

  const handleExcluir = async () => {
    if (!moradorSelecionado || !moradorSelecionado.id || moradorSelecionado.id <= 0) {
      return;
    }

    try {
      await remover(moradorSelecionado.id);
      const nome = moradorSelecionado?.nome;

      notificacaoToast(
        nome ? `Morador ${nome} removido com sucesso` : "Morador removido com sucesso",
        FEEDBACK_CODE.SUCCESS
      );

      fetchData();
      setModalExcluir(false);
    } catch (error) {
      notificacaoToast(error.response?.data, FEEDBACK_CODE.ERROR);
    }
  }

  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />

      <div className="grid grid-cols-12 gap-4 py-4 px-4 md:px-14">
        <Menu />

        <SessaoMenu titulo="Moradores" textoButton="Morador" icon={UserGroup} rotaCadastro="/moradores/cadastro" isBackground={false}>
          <Tabela
            colunas={colunas}
            itens={moradores}
            isFilter
            onBuscar={handleBuscar}
            paginaAtual={pagina}
            totalPaginas={totalPaginas}
            aoMudarPagina={setPagina}
            acoes={(morador) => (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Editar morador"
                  className="bg-neutral-900 text-white p-2 rounded-md cursor-pointer hover:bg-neutral-700 transition-colors"
                  onClick={() => navigate(`/moradores/cadastro/${morador.id}`)}
                  title="Editar morador"
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  aria-label="Excluir morador"
                  className="bg-red-800 text-white p-2 rounded-md cursor-pointer hover:bg-red-700 transition-colors"
                  onClick={() => { setMoradorSelecionado(morador), setModalExcluir(true) }}
                  title="Excluir morador"
                >
                  <Trash size={16} />
                </button>

                <button
                  type="button"
                  aria-label="Ver entregas do morador"
                  className="bg-neutral-700 text-white p-2 rounded-md cursor-pointer hover:bg-neutral-600 transition-colors"
                  onClick={() => navigate(`/moradores/${morador.id}/entrega`)}
                  title="Ver entrega do morador"
                >
                  <Truck size={16} />
                </button>

              </div>
            )}
          />
        </SessaoMenu>
      </div>

      <ModalRemover
        open={modalExcluir}
        onClose={() => {
          setModalExcluir(false);
          setMoradorSelecionado(null);
        }}
        onConfirm={handleExcluir}
        nome={moradorSelecionado?.nome}
      />

    </main>
  )
}