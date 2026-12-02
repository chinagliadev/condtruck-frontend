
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
  Truck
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
import { dashboardEntregas, ultimasMovimentacoes } from "../service/EntregaService"
import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"

const movimentacoes = [
  { dia: "Seg", recebidas: 12, retiradas: 8 },
  { dia: "Ter", recebidas: 15, retiradas: 11 },
  { dia: "Qua", recebidas: 9, retiradas: 13 },
  { dia: "Qui", recebidas: 18, retiradas: 12 },
  { dia: "Sex", recebidas: 14, retiradas: 16 },
  { dia: "Sab", recebidas: 20, retiradas: 10 },
  { dia: "Dom", recebidas: 7, retiradas: 9 }
]

const plataformas = [
  { nome: "Shopee", quantidade: 35 },
  { nome: "Mercado Livre", quantidade: 25 },
  { nome: "Amazon", quantidade: 20 },
  { nome: "Outros", quantidade: 10 }
]

const cores = ["#ea580c", "#1e3a8a", "#16a34a", "#9ca3af"]

export default function Home() {

  const [dashboard, setDashboard] = useState(null)
  const [movimentacoes, setMovimentacoes] = useState([]);

  const fetchDataCardDashboar = async () =>{
    try {
      const response = await dashboardEntregas();
      setDashboard(response);
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar os dados das entregas", FEEDBACK_CODE.ERROR);     
    }
  }

  const fetchDataMovimentacoes = async () =>{
    try {
      const response = await ultimasMovimentacoes();
      setMovimentacoes(response);
      console.log(response);
    } catch (error) {
      notificacaoToast("Ops houve um erro ao consultar as ultimas movimentações das entregas", FEEDBACK_CODE.ERROR);     
    }
  }

  useEffect(() => {
    fetchDataCardDashboar();
    fetchDataMovimentacoes();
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

                <div className="bg-blue-50 p-2 rounded-lg">
                  <TrendingUp size={20} className="text-blue-950" />
                </div>
              </div>

              <div className="h-72">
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

                <div className="bg-orange-50 p-2 rounded-lg">
                  <Truck size={20} className="text-orange-600" />
                </div>
              </div>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>

                    <Pie
                      data={plataformas}
                      dataKey="quantidade"
                      nameKey="nome"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                    >

                      {plataformas.map((item, index) => (
                        <Cell
                          key={item.nome}
                          fill={cores[index]}
                        />
                      ))}

                    </Pie>

                    <Tooltip />
                    <Legend />

                  </PieChart>
                </ResponsiveContainer>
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

            </ul>

          </section>

        </SessaoMenu>

      </div>
    </main>
  )
}
