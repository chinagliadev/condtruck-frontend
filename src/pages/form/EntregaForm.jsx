import React, { useEffect, useRef, useState } from "react"
import Header from "../../components/Header"
import Logotipo from "../../components/Logotipo"
import { CornerDownLeft, Check, ChevronDown, X, ImagePlus } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router"
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import MensagemError from "../../components/MensagemError"
import { notificacaoToast } from "../../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../../constants/TipoErro"
import { buscarMorador, buscarMoradorPorId } from "../../service/MoradorService"
import { buscarEntregaPorId, criarEntrega, atualizarEntrega } from "../../service/EntregaService"
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react"
import { mascaraCPFCensurado } from "../../utils/MaskUtil"

const PLATAFORMAS = [
  { valor: "MERCADO_LIVRE", rotulo: "Mercado Livre" },
  { valor: "SHOPEE", rotulo: "Shopee" },
  { valor: "AMAZON", rotulo: "Amazon" },
  { valor: "SHEIN", rotulo: "Shein" },
  { valor: "ALIEXPRESS", rotulo: "AliExpress" },
  { valor: "TEMU", rotulo: "Temu" },
  { valor: "MAGALU", rotulo: "Magazine Luiza" },
  { valor: "CASAS_BAHIA", rotulo: "Casas Bahia" },
  { valor: "AMERICANAS", rotulo: "Americanas" },
  { valor: "NETSHOES", rotulo: "Netshoes" },
  { valor: "KABUM", rotulo: "KaBuM!" },
  { valor: "LOJAS_MODA", rotulo: "Lojas de Moda (Renner/C&A/Riachuelo)" },
  { valor: "IFOOD", rotulo: "iFood" },
  { valor: "RAPPI", rotulo: "Rappi" },
  { valor: "SUPERMERCADO", rotulo: "Supermercado Online" },
  { valor: "FARMACIA", rotulo: "Farmácia" },
  { valor: "PETSHOP", rotulo: "Pet Shop" },
  { valor: "CORREIOS_DIRETO", rotulo: "Correios / Envio Direto" },
  { valor: "OUTROS", rotulo: "Outros" },
]

const resolverPlataforma = (valorApi) =>
  PLATAFORMAS.find((p) => p.valor === valorApi || p.rotulo === valorApi)?.valor ?? "OUTROS"

const schema = yup
  .object({
    moradorId: yup.string().required("Selecione o morador"),
    plataforma: yup.string().required("Selecione a plataforma"),
    descricao: yup.string().max(255, "Máximo de 255 caracteres"),
  })
  .required()

const classeInput = (erro) =>
  `border p-2 rounded-md ${erro ? "border-red-400 border-2" : "border-blue-950"}`

export default function EntregaForm() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
    defaultValues: { moradorId: "", plataforma: "OUTROS", descricao: "" },
  })

  const [moradores, setMoradores] = useState([])
  const [pesquisa, setPesquisa] = useState("")
  const [moradorSelecionado, setMoradorSelecionado] = useState(null)
  const [foto, setFoto] = useState(null)
  const [previewFoto, setPreviewFoto] = useState(null)
  const [fotoAtual, setFotoAtual] = useState(null) // foto que já está salva na entrega (modo editar)
  const [arrastando, setArrastando] = useState(false)
  const inputFotoRef = useRef(null)
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditar = Boolean(id)

  const fetchDataMorador = async () => {
    try {
      const data = await buscarMorador(pesquisa)
      setMoradores(data?.content ?? [])
    } catch (error) {
      console.log(error)
    }
  }

  const fetchDataPorId = async () => {
    try {
      const data = await buscarEntregaPorId(id)
      const morador = await buscarMoradorPorId(data.moradorId)

      setMoradorSelecionado(morador ?? null)
      // AJUSTE: troque "fotoUrl" pelo nome real do campo no EntregaResponse.
      // Se vier caminho relativo, prefixe com a base da API (ex.: `${import.meta.env.VITE_API_URL}${data.fotoUrl}`).
      setFotoAtual(data.fotoUrl ?? null)
      reset({
        moradorId: String(data.moradorId),
        plataforma: resolverPlataforma(data.plataforma),
        descricao: data.descricao ?? data.descricacao ?? "",
      })
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchDataMorador()
  }, [pesquisa])

  useEffect(() => {
    if (isEditar) fetchDataPorId()
  }, [id])

  useEffect(() => {
    if (!foto) {
      setPreviewFoto(null)
      return
    }

    const url = URL.createObjectURL(foto)
    setPreviewFoto(url)

    return () => URL.revokeObjectURL(url)
  }, [foto])

  const onSubmitFormEntrega = async (data) => {
    const entrega = {
      moradorId: Number(data.moradorId),
      plataforma: data.plataforma,
      descricao: data.descricao,
    }

    const formData = new FormData()
    formData.append("entrega", new Blob([JSON.stringify(entrega)], { type: "application/json" }))
    if (foto) {
      formData.append("foto", foto)
    }

    try {
      if (isEditar) {
        await atualizarEntrega(id, formData)
      } else {
        await criarEntrega(formData)
      }

      notificacaoToast(
        isEditar ? "Entrega atualizada com sucesso" : "Entrega cadastrada com sucesso",
        FEEDBACK_CODE.SUCCESS
      )
      navigate("/entrega")
    } catch (error) {
      const mensagemApi = error.response?.data?.message
      notificacaoToast(mensagemApi || "Erro ao salvar a entrega", FEEDBACK_CODE.ERROR)
    }
  }

  const selecionarFoto = (arquivo) => {
    if (!arquivo) return
    if (!arquivo.type.startsWith("image/")) {
      notificacaoToast("Selecione um arquivo de imagem", FEEDBACK_CODE.ERROR)
      return
    }
    setFoto(arquivo)
  }

  const removerFoto = () => {
    setFoto(null)
    if (inputFotoRef.current) inputFotoRef.current.value = ""
  }

  const aoSoltarFoto = (e) => {
    e.preventDefault()
    setArrastando(false)
    selecionarFoto(e.dataTransfer.files?.[0])
  }

  // Nova foto escolhida tem prioridade; senão mostra a foto que já está salva
  const imagemExibida = previewFoto ?? fotoAtual
  const exibindoFotoAtual = !previewFoto && Boolean(fotoAtual)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleSubmit(onSubmitFormEntrega)}
          noValidate
          className="w-full max-w-lg bg-white border border-gray-300 rounded-md p-6"
        >
          <div className="mb-2">
            <div className="flex items-center justify-between">
              <Logotipo />
              <Link
                to="/entrega"
                aria-label="Voltar para entregas"
                title="Voltar"
                className="font-extrabold text-gray-600 p-1 text-sm rounded-md hover:bg-gray-300 transition-colors"
              >
                <CornerDownLeft />
              </Link>
            </div>

            <h1 className="text-lg md:text-3xl font-medium">
              {isEditar ? "Editar entrega" : "Nova entrega"}
            </h1>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-morador">Morador</label>

              <Combobox
                value={moradorSelecionado ?? null}
                onChange={(morador) => {
                  setMoradorSelecionado(morador ?? null)
                  setValue("moradorId", morador ? String(morador.id) : "", {
                    shouldValidate: true,
                  })
                }}
                onClose={() => setPesquisa("")}
              >
                <div className="relative">
                  <ComboboxInput
                    id="input-morador"
                    placeholder="Digite o nome do morador..."
                    autoComplete="off"
                    className={`w-full bg-white text-black pr-8 ${classeInput(errors.moradorId)}`}
                    displayValue={(morador) =>
                      morador ? `${morador.nome} - Bloco ${morador.bloco}, Apto ${morador.apartamento}` : ""
                    }
                    onChange={(event) => setPesquisa(event.target.value)}
                  />
                  <ComboboxButton className="absolute inset-y-0 right-0 px-2.5">
                    <ChevronDown className="size-4" />
                  </ComboboxButton>
                </div>

                <ComboboxOptions
                  anchor="bottom"
                  className="w-(--input-width) rounded-md border border-gray-300 bg-white p-1 shadow-md empty:invisible z-10"
                >
                  {moradores.map((morador) => (
                    <ComboboxOption
                      key={morador.id}
                      value={morador}
                      className="group flex items-center gap-2 rounded-md px-3 py-1.5 cursor-pointer data-focus:bg-orange-50"
                    >
                      <Check className="invisible size-4 group-data-selected:visible" />
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900">{morador.nome}</span>
                        <span className="flex flex-wrap items-center gap-x-1.5 text-sm text-gray-500">
                          {morador.cpf && <span>{mascaraCPFCensurado(morador.cpf)}</span>}
                          {morador.cpf && <span className="text-gray-300">•</span>}
                          <span>Bloco {morador.bloco}</span>
                          <span className="text-gray-300">•</span>
                          <span>Apto {morador.apartamento}</span>
                        </span>
                      </div>
                    </ComboboxOption>
                  ))}
                </ComboboxOptions>
              </Combobox>

              <MensagemError mensagem={errors.moradorId?.message} />
            </div>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-plataforma">Plataforma</label>
              <select
                id="input-plataforma"
                className={classeInput(errors.plataforma)}
                {...register("plataforma")}
              >
                {PLATAFORMAS.map((plataforma) => (
                  <option key={plataforma.valor} value={plataforma.valor}>
                    {plataforma.rotulo}
                  </option>
                ))}
              </select>
              <MensagemError mensagem={errors.plataforma?.message} />
            </div>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-descricao">Descrição</label>
              <textarea
                id="input-descricao"
                rows={3}
                placeholder="Ex: Caixa média, frágil"
                className={classeInput(errors.descricao)}
                {...register("descricao")}
              />
              <MensagemError mensagem={errors.descricao?.message} />
            </div>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <span>Foto da entrega</span>

              <div className="relative">
                <label
                  htmlFor="input-foto"
                  onDragOver={(e) => {
                    e.preventDefault()
                    setArrastando(true)
                  }}
                  onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setArrastando(false)
                  }}
                  onDrop={aoSoltarFoto}
                  className={`flex flex-col items-center justify-center gap-2 w-full min-h-48 p-4 text-center rounded-md border-2 border-dashed cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-orange-500 ${
                    arrastando
                      ? "border-orange-600 bg-orange-50"
                      : "border-blue-950/40 bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <input
                    id="input-foto"
                    ref={inputFotoRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={(e) => selecionarFoto(e.target.files?.[0])}
                    className="sr-only"
                  />

                  {imagemExibida ? (
                    <>
                      <img
                        src={imagemExibida}
                        alt="Preview da foto da entrega"
                        className="max-h-40 rounded-md border border-gray-300 object-contain"
                      />
                      <span className="text-sm text-gray-500">
                        {exibindoFotoAtual ? "Foto atual. " : ""}Clique ou arraste para trocar
                      </span>
                    </>
                  ) : (
                    <>
                      <ImagePlus className="size-10 text-gray-400" />
                      <span className="font-semibold text-gray-700">
                        Arraste a foto da entrega aqui
                      </span>
                      <span className="text-sm text-gray-500">ou clique para selecionar</span>
                    </>
                  )}
                </label>

                {foto && (
                  <button
                    type="button"
                    onClick={removerFoto}
                    aria-label="Remover foto selecionada"
                    className="absolute top-2 right-2 bg-white border border-gray-300 rounded-full p-1 hover:bg-gray-100"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className={`w-full font-extrabold text-white py-2 px-3 rounded-md transition-colors cursor-pointer mt-2 ${isEditar ? "bg-blue-950 hover:bg-blue-900" : "bg-orange-600 hover:bg-orange-700"
              }`}
          >
            {isEditar ? "EDITAR" : "CADASTRAR"}
          </button>
        </form>
      </main>
    </div>
  )
}