
import React, { useEffect, useState } from "react"
import { Link } from "react-router"
import {
  Package,
  PackagePlus,
  PackageCheck,
  Clock,
  HomeIcon,
  CalendarDays,
  TrendingUp,
  Box
} from "lucide-react"

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  LabelList,
} from "recharts"

import Header from "../components/Header"
import Menu from "../components/Menu"
import SessaoMenu from "../components/SessaoMenu"
import Card from "../components/Card"

import {
  dashboardEntregas,
  plataformaPorEntregas,
  ultimasMovimentacoes,
  entregasPorDia,
  entregasParadasHaMaisTempo,
} from "../service/EntregaService"

import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"
import { formatarDataHora } from "../utils/MaskUtil"

const coresCinza = [
  "#171717",
  "#404040",
  "#737373",
  "#a3a3a3",
  "#d4d4d4",
]

function agruparPlataformas(lista) {
  const ehOutros = (item) =>
    /^outr[oa]s?$/i.test(item.plataforma ?? "")

  const ordenadas = lista
    .map((item) => ({
      ...item,
      quantidade: Number(item.quantidade),
    }))
    .sort((a, b) => b.quantidade - a.quantidade)

  const principais = ordenadas
    .filter((item) => !ehOutros(item))
    .slice(0, 4)

  const totalOutros = ordenadas
    .filter((item) => !principais.includes(item))
    .reduce((soma, item) => soma + item.quantidade, 0)

  if (totalOutros > 0) {
    principais.push({
      plataforma: "Outros",
      quantidade: totalOutros,
    })
  }

  return principais.map((item, index) => ({
    ...item,
    fill: coresCinza[index],
  }))
}

function corAtraso(dias) {
  if (dias > 7) return "text-neutral-950 bg-neutral-200"
  if (dias > 3) return "text-neutral-700 bg-neutral-100"
  return "text-neutral-600 bg-neutral-50"
}

export default function Home() {
  const [dashboard, setDashboard] = useState(null)
  const [movimentacoes, setMovimentacoes] = useState([])
  const [plataformas, setPlataformas] = useState([])
  const [entregasDia, setEntregasDia] = useState([])
  const [entregaParadasHaMaisTempo, setEntregaParadasHaMaisTempo] = useState([])

  const fetchDataCardDashboard = async () => {
    try {
      const response = await dashboardEntregas()
      setDashboard(response)
    } catch (error) {
      notificacaoToast(
        "Ops houve um erro ao consultar os dados das entregas",
        FEEDBACK_CODE.ERROR
      )
    }
  }

  const fetchDataMovimentacoes = async () => {
    try {
      const response = await ultimasMovimentacoes()
      setMovimentacoes(response)
    } catch (error) {
      notificacaoToast(
        "Ops houve um erro ao consultar as últimas movimentações das entregas",
        FEEDBACK_CODE.ERROR
      )
    }
  }

  const fetchPlataformaPorEntregas = async () => {
    try {
      const response = await plataformaPorEntregas()
      setPlataformas(response)
    } catch (error) {
      notificacaoToast(
        "Ops houve um erro ao consultar as plataformas por entrega",
        FEEDBACK_CODE.ERROR
      )
    }
  }

  const fetchEntregaPorDia = async () => {
    try {
      const response = await entregasPorDia()
      setEntregasDia(response)
    } catch (error) {
      notificacaoToast(
        "Ops houve um erro ao consultar as entregas por dia",
        FEEDBACK_CODE.ERROR
      )
    }
  }

  const fetchEntregasParadasHaMaisTempo = async () => {
    try {
      const response = await entregasParadasHaMaisTempo()
      setEntregaParadasHaMaisTempo(response)
    } catch (error) {
      notificacaoToast(
        "Ops houve um erro ao consultar as entregas paradas há mais tempo",
        FEEDBACK_CODE.ERROR
      )
    }
  }

  useEffect(() => {
    fetchDataCardDashboard()
    fetchDataMovimentacoes()
    fetchPlataformaPorEntregas()
    fetchEntregaPorDia()
    fetchEntregasParadasHaMaisTempo()
  }, [])

  const dadosPizza = agruparPlataformas(plataformas ?? [])

  const totalEncomendas = dadosPizza.reduce(
    (soma, item) => soma + item.quantidade,
    0
  )

  const lider = dadosPizza[0]

  return (
    <main className="background-main min-h-screen pb-24 md:pb-0">

      <Header />

      <div className="grid grid-cols-12 gap-4 py-4 px-4 md:px-14">

        <Menu />

        <SessaoMenu
          titulo="Home"
          icon={HomeIcon}
          temBackgorund={false}
        >

          <div className="grid grid-cols-12 gap-4 mt-3">

            <div className="col-span-12 xl:col-span-8 flex flex-col gap-4 min-w-0">

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4">

                <Card
                  titulo="Pendentes agora"
                  subtitulo="aguardando retirada"
                  valor={dashboard?.pendentesAgora ?? 0}
                  Icone={Package}
                  corIcone="bg-neutral-800"
                />

                <Card
                  titulo="Recebidas hoje"
                  subtitulo="chegaram hoje"
                  valor={dashboard?.chegaramHoje ?? 0}
                  Icone={PackagePlus}
                  corIcone="bg-neutral-600"
                />

                <Card
                  titulo="Entregues hoje"
                  subtitulo="retiradas hoje"
                  valor={dashboard?.entreguesHoje ?? 0}
                  Icone={PackageCheck}
                  corIcone="bg-neutral-700"
                />

                <Card
                  titulo="Paradas há mais de 3 dias"
                  subtitulo="precisam de atenção"
                  valor={dashboard?.pendentesMaisTresDias ?? 0}
                  Icone={Clock}
                  corIcone="bg-neutral-500"
                />

              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                <section className="background-card border border-neutral-200 rounded-lg p-4 min-w-0 flex flex-col">

                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="font-bold text-neutral-900">
                        Evolução das entregas
                      </h3>

                      <p className="text-xs text-neutral-500 mt-1">
                        Entregas recebidas nos últimos 30 dias
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 min-h-72 bg-white rounded-md p-2">

                    {entregasDia && entregasDia.length > 0 ? (
                      <ResponsiveContainer
                        width="100%"
                        height="100%"
                        minHeight={272}
                      >
                        <AreaChart data={entregasDia}>

                          <defs>
                            <linearGradient
                              id="fillEntregas"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor="#404040"
                                stopOpacity={0.7}
                              />

                              <stop
                                offset="95%"
                                stopColor="#404040"
                                stopOpacity={0.05}
                              />
                            </linearGradient>
                          </defs>

                          <CartesianGrid
                            vertical={false}
                            stroke="#e5e5e5"
                          />

                          <XAxis
                            dataKey="dia"
                            axisLine={false}
                            tickLine={false}
                            tickMargin={8}
                            minTickGap={32}
                            tick={{
                              fill: "#737373",
                              fontSize: 11,
                            }}
                          />

                          <YAxis
                            allowDecimals={false}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                              fill: "#737373",
                              fontSize: 12,
                            }}
                          />

                          <Tooltip
                            cursor={false}
                            contentStyle={{
                              borderRadius: 8,
                              border: "1px solid #e5e5e5",
                              fontSize: 12,
                            }}
                          />

                          <Area
                            type="monotone"
                            dataKey="quantidade"
                            name="Entregas"
                            stroke="#171717"
                            strokeWidth={2}
                            fill="url(#fillEntregas)"
                          />

                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center text-center text-neutral-400">
                        <p className="text-sm">
                          Nenhuma entrega encontrada nos últimos 30 dias.
                        </p>
                      </div>
                    )}

                  </div>

                </section>

                {/* Encomendas por plataforma */}
                <section className="background-card border border-neutral-200 rounded-lg p-4 min-w-0 flex flex-col">

                  <div className="mb-5">
                    <h3 className="font-bold text-neutral-900">
                      Encomendas por plataforma
                    </h3>

                    <p className="text-xs text-neutral-500 mt-1">
                      Distribuição das encomendas recebidas
                    </p>
                  </div>

                  <div className="flex-1 bg-white rounded-md p-2 flex flex-col">

                    {dadosPizza.length > 0 ? (
                      <>
                        <div className="h-60">
                          <ResponsiveContainer
                            width="100%"
                            height="100%"
                          >
                            <PieChart>

                              <Pie
                                data={dadosPizza}
                                dataKey="quantidade"
                                nameKey="plataforma"
                                outerRadius="95%"
                                stroke="none"
                              >
                                <LabelList
                                  dataKey="plataforma"
                                  fill="#fff"
                                  stroke="none"
                                  fontSize={12}
                                />
                              </Pie>

                              <Tooltip
                                contentStyle={{
                                  borderRadius: 8,
                                  border: "1px solid #e5e5e5",
                                  fontSize: 12,
                                }}
                              />

                            </PieChart>
                          </ResponsiveContainer>
                        </div>

                        <div className="flex flex-col items-center gap-1 text-sm text-center mt-2">

                          <p className="flex items-center gap-2 font-medium text-neutral-900">
                            {lider.plataforma} lidera com{" "}
                            {Math.round(
                              (lider.quantidade / totalEncomendas) * 100
                            )}%

                            <TrendingUp size={16} />
                          </p>

                          <p className="text-neutral-500">
                            Total de encomendas: {totalEncomendas}
                          </p>

                        </div>
                      </>
                    ) : (
                      <div className="h-72 flex items-center justify-center text-center text-neutral-400">
                        <p className="text-sm">
                          Nenhuma plataforma encontrada.
                        </p>
                      </div>
                    )}

                  </div>

                </section>

              </div>

              {/* Últimas movimentações */}
              <div className="grid grid-cols-1 gap-4">

                <section className="background-card border border-neutral-200 rounded-lg p-4 min-w-0">

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">

                    <div>
                      <h3 className="font-bold text-neutral-900">
                        Últimas 10 movimentações
                      </h3>

                      <p className="text-xs text-neutral-500 mt-1">
                        Acompanhe as últimas atividades do condomínio
                      </p>
                    </div>

                    <span className="text-xs text-neutral-500 flex items-center gap-1">
                      <CalendarDays size={14} />
                      {new Date().toLocaleDateString("pt-BR")}
                    </span>

                  </div>

                  {movimentacoes && movimentacoes.length > 0 ? (
                    <ItemGroup className="gap-0 h-72 overflow-y-auto bg-white rounded-md px-2 no-scrollbar">

                      {movimentacoes.map((movimentacao, index) => (
                        <Item
                          key={`${movimentacao.chegada}-${index}`}
                          role="listitem"
                          size="sm"
                          className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 shrink-0 rounded-none border-b border-neutral-200 last:border-b-transparent py-3"
                        >

                          <ItemContent className="w-full min-w-0 gap-1">

                            <ItemTitle className="text-neutral-900 font-bold text-sm sm:text-base leading-snug wrap-break-words">
                              {movimentacao.nome || "Não informado"}
                            </ItemTitle>

                            <ItemDescription className="text-xs text-neutral-500 leading-relaxed">
                              {movimentacao.apartamento && movimentacao.bloco
                                ? `Bloco ${movimentacao.bloco} · Apto ${movimentacao.apartamento}`
                                : "Unidade não informada"}
                            </ItemDescription>

                          </ItemContent>

                          <ItemActions className="w-full sm:w-auto flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">

                            <span className="rounded-full border border-neutral-200 px-2 py-0.5 text-xs font-medium text-neutral-700 whitespace-nowrap">
                              {movimentacao.plataforma ?? "Não informado"}
                            </span>

                            <span className="text-xs text-neutral-500 whitespace-nowrap">
                              {movimentacao.chegada
                                ? formatarDataHora(movimentacao.chegada)
                                : "Data não informada"}
                            </span>

                          </ItemActions>

                        </Item>
                      ))}

                    </ItemGroup>
                  ) : (
                    <div className="h-72 flex items-center justify-center text-center text-neutral-400">
                      <p className="text-sm">
                        Nenhuma movimentação encontrada.
                      </p>
                    </div>
                  )}

                </section>

              </div>

            </div>

            <div className="col-span-12 xl:col-span-4 flex flex-col gap-4 min-w-0">

              <section className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-sm">
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100">
                    <Box size={20} className="text-neutral-900" />
                  </div>

                  <h3 className="mt-5 text-base font-medium text-neutral-900">
                    Chegou entrega?
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
                    Registre a encomenda para avisar o morador automaticamente.
                  </p>

                  <Link
                    to="/entrega/cadastro"
                    className="mt-5 inline-flex h-9 items-center justify-center rounded-full bg-neutral-900 px-4 text-xs font-semibold text-white transition hover:bg-neutral-800"
                  >
                    Registrar entrega
                  </Link>
                </div>
              </section>

              <section className="background-card border border-neutral-200 rounded-lg p-4 min-w-0 flex-1 flex flex-col">

                <div className="flex items-center justify-between mb-5">

                  <div>
                    <h3 className="font-bold text-neutral-900">
                      Entregas paradas há mais tempo
                    </h3>

                    <p className="text-xs text-neutral-500 mt-1">
                      Top 10 mais antigas aguardando retirada
                    </p>
                  </div>

                </div>

                <div className="relative flex-1 min-h-72">

                  <div className="absolute inset-0 overflow-y-auto pr-2 bg-white p-3 rounded-md no-scrollbar">

                    {entregaParadasHaMaisTempo &&
                      entregaParadasHaMaisTempo.length > 0 ? (
                      <ItemGroup className="gap-0">

                        {entregaParadasHaMaisTempo.map((entrega, index) => (
                          <Item
                            key={`${entrega.nome}-${entrega.chegada}-${index}`}
                            role="listitem"
                            size="sm"
                            className="rounded-none border-b border-neutral-200 px-3 last:border-b-transparent"
                          >

                            <ItemMedia className="w-5 text-sm font-bold text-neutral-400">
                              {index + 1}
                            </ItemMedia>

                            <ItemContent className="min-w-0">

                              <ItemTitle className="text-neutral-900 font-bold">
                                {entrega.nome}
                              </ItemTitle>

                              <ItemDescription className="text-xs text-neutral-500">
                                {entrega.bloco} · Apto {entrega.apartamento}
                              </ItemDescription>

                            </ItemContent>

                            <ItemActions>
                              <span
                                className={`rounded-full px-2 py-1 text-xs font-bold ${corAtraso(
                                  entrega.dias_passados
                                )}`}
                              >
                                {entrega.dias_passados}{" "}
                                {Number(entrega.dias_passados) === 1
                                  ? "dia"
                                  : "dias"}
                              </span>
                            </ItemActions>

                          </Item>
                        ))}

                      </ItemGroup>
                    ) : (
                      <div className="h-full flex items-center justify-center text-center text-neutral-400">
                        <p className="text-sm">
                          Nenhuma entrega encontrada.
                        </p>
                      </div>
                    )}

                  </div>

                </div>

              </section>

            </div>

          </div>

        </SessaoMenu>

      </div>

    </main>
  )
}
