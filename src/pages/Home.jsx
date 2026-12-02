
import React, { useEffect, useState } from "react"
import {
  Package,
  PackagePlus,
  PackageCheck,
  Clock,
  HomeIcon,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  Truck,
  TruckIcon
} from "lucide-react"

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts"

import Header from "../components/Header"
import Menu from "../components/Menu"
import SessaoMenu from "../components/SessaoMenu"
import Card from "../components/Card"
import { dashboardEntregas, plataformaPorEntregas, ultimasMovimentacoes } from "../service/EntregaService"
import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"
import { formatarDataHora } from "../utils/MaskUtil"

const cores = [
  "#ea580c",
  "#f97316", 
  "#1e3a8a",
  "#ec4899", 
  "#0ea5e9", 
  "#14b8a6",
  "#7c3aed",
  "#dc2626",
  "#2563eb", 
  "#0891b2", 
  "#eab308", 
  "#db2777", 
  "#16a34a", 
  "#84cc16", 
  "#06b6d4", 
  "#9333ea", 
  "#65a30d", 
  "#64748b", 
  "#9ca3af"  
];

export default function Home() {

  const [dashboard, setDashboard] = useState(null)
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [plataformas, setPlataformas] = useState([]);

  const fetchDataCardDashboar = async () => {
    try {
      const response = await dashboardEntregas();
      setDashboard(response);
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar os dados das entregas", FEEDBACK_CODE.ERROR);
    }
  }

  const fetchDataMovimentacoes = async () => {
    try {
      const response = await ultimasMovimentacoes();
      setMovimentacoes(response);
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar as ultimas movimentações das entregas", FEEDBACK_CODE.ERROR);
    }
  }

  const fetchPlataformaPorEntregas = async () => {
    try {
      const response = await plataformaPorEntregas();
      setPlataformas(response);
      console.log(response);
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar as plataformas por entrega", FEEDBACK_CODE.ERROR);
    }
  }

  useEffect(() => {
    fetchDataCardDashboar();
    fetchDataMovimentacoes();
    fetchPlataformaPorEntregas();
  }, [])

  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />

      <div className="grid grid-cols-12 gap-4 py-4 px-4 md:px-14">

        <Menu />

        <SessaoMenu titulo="Dashboard" icon={HomeIcon}>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-3">

            <Card
              titulo="Pendentes agora"
              subtitulo="aguardando retirada"
              valor={dashboard?.pendentesAgora ?? 0}
              rodape="na portaria neste momento"
              Icone={Package}
              corIcone="bg-orange-600"
            />

            <Card
              titulo="Recebidas hoje"
              subtitulo="chegaram hoje"
              valor={dashboard?.chegaramHoje ?? 0}
              rodape="novas encomendas"
              Icone={PackagePlus}
              corIcone="bg-blue-950"
            />

            <Card
              titulo="Entregues hoje"
              subtitulo="retiradas hoje"
              valor={dashboard?.entreguesHoje ?? 0}
              rodape="retiradas concluídas"
              Icone={PackageCheck}
              corIcone="bg-green-600"
            />

            <Card
              titulo="Paradas há mais de 3 dias"
              subtitulo="precisam de atenção"
              valor={dashboard?.pendentesMaisTresDias ?? 0}
              rodape="pendentes antigas"
              Icone={Clock}
              corIcone="bg-red-600"
            />

          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-5">

            <section className="bg-white border border-gray-200 rounded-lg p-4">

              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-gray-800">
                    Movimentações
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Encomendas recebidas e retiradas
                  </p>
                </div>

              </div>

              <div className="h-72">
                {movimentacoes && movimentacoes.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={movimentacoes}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e5e7eb"
                      />

                      <XAxis
                        dataKey="dia"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#6b7280", fontSize: 12 }}
                      />

                      <YAxis
                        allowDecimals={false}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#6b7280", fontSize: 12 }}
                      />

                      <Tooltip />
                      <Legend />

                      <Bar
                        dataKey="recebidas"
                        name="Recebidas"
                        fill="#1e3a8a"
                        radius={[4, 4, 0, 0]}
                      />

                      <Bar
                        dataKey="retiradas"
                        name="Retiradas"
                        fill="#16a34a"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <p className="text-sm">Nenhuma movimentação encontrada.</p>
                  </div>
                )}
              </div>

            </section>

            <section className="bg-white border border-gray-200 rounded-lg p-4">

              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-gray-800">
                    Encomendas por plataforma
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Distribuição das encomendas recebidas
                  </p>
                </div>
              </div>

              <div className="h-72">
                {plataformas && plataformas.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={plataformas}
                        dataKey="quantidade"
                        nameKey="plataforma"
                        cx="50%"
                        cy="50%"
                        innerRadius={65}
                        outerRadius={100}
                        paddingAngle={3}
                      >
                        {plataformas.map((item, index) => (
                          <Cell
                            key={item.plataforma}
                            fill={cores[index % cores.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p>Nenhuma plataforma encontrada.</p>
                )}
              </div>

            </section>

          </div>

          <section className="bg-white border border-gray-200 rounded-lg p-4 mt-5">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">

              <div>
                <h3 className="font-bold text-gray-800">
                  Últimas movimentações
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Acompanhe as últimas atividades do condomínio
                </p>
              </div>

              <span className="text-xs text-gray-500 flex items-center gap-1">
                <CalendarDays size={14} />
                {new Date().toLocaleDateString("pt-BR")}
              </span>

            </div>

            <ul className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
              {
                movimentacoes && movimentacoes.length > 0
                  ?
                  movimentacoes.map((movimentacao) => (
                    <li
                      key={movimentacao.chegada}
                      className="bg-gray-50 border border-gray-300 rounded-lg p-2 text-blue-950 font-semibold text-xs flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2 justify-between w-full">
                        <div className="flex flex-col gap-0.5">
                          <p className="font-bold text-xs">
                            Morador: {movimentacao.nome ? movimentacao.nome : ""}
                          </p>
                          <span>
                            {movimentacao.apartamento && movimentacao.bloco ? `Apartamento: ${movimentacao.apartamento},  Bloco: ${movimentacao.bloco}` : ""}
                          </span>
                        </div>

                        <div className="flex flex-col gap-0.5">
                          <p className="font-bold text-xs">
                            Plataforma: {movimentacao.plataforma ?? "Não informado"}
                          </p>
                          <span>
                            Data de Entrega:{" "}
                            {movimentacao.chegada ? formatarDataHora(movimentacao.chegada) : "Data não informada"}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))
                  : (<></>)
              }
            </ul>

          </section>

        </SessaoMenu>

      </div>
    </main>
  )
}
