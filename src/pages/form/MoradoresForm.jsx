
import React, { useEffect } from "react"
import Header from "../../components/Header"
import Logotipo from "../../components/Logotipo"
import { CornerDownLeft } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router"
import { InputMask } from "@react-input/mask"
import * as yup from "yup"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { isCpfValido } from "../../utils/ValidadorUtil"
import MensagemError from "../../components/MensagemError"
import {
  criarMorador,
  buscarMoradorPorId,
  atualizarMorador,
} from "../../service/MoradorService"
import { notificacaoToast } from "../../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../../constants/TipoErro"
import { mascaraCPF, mascaraTelefone } from "../../utils/MaskUtil"

const limparNumero = (valor) => valor?.replace(/\D/g, "")

const schema = yup
  .object({
    nome: yup.string().required("Informe o nome completo"),
    cpf: yup
      .string()
      .transform(limparNumero)
      .required("Informe o CPF")
      .test("cpf-valido", "CPF inválido", isCpfValido),
    telefone: yup
      .string()
      .transform(limparNumero)
      .required("Informe o telefone")
      .matches(/^\d{11}$/, "Telefone incompleto"),
    bloco: yup.string().required("Informe o bloco"),
    apartamento: yup.string().required("Informe o apartamento"),
  })
  .required()

const classeInput = (erro) =>
  `border py-1 px-2 rounded-md placeholder:text-xs ${
    erro ? "border-red-400 border-2" : "border-blue-950"
  }`

const classeLabel = "text-sm text-gray-700 font-semibold"

/**
 * Cria o componente de cadastro e edição de moradores
 *
 * @returns {JSX.Element} Renderiza o formulário de moradores
 */
export default function MoradoresForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
    defaultValues: {
      nome: "",
      cpf: "",
      telefone: "",
      bloco: "",
      apartamento: "",
    },
  })

  const navigate = useNavigate()
  const { id } = useParams()
  const isEditar = Boolean(id)

  useEffect(() => {
    if (!isEditar) return

    const buscarMoradorEditar = async () => {
      try {
        const data = await buscarMoradorPorId(id)

        reset({
          nome: data.nome,
          cpf: mascaraCPF(data.cpf),
          telefone: mascaraTelefone(data.telefone),
          bloco: data.bloco,
          apartamento: data.apartamento,
        })
      } catch (error) {
        notificacaoToast("Erro ao buscar o morador", FEEDBACK_CODE.ERROR)
      }
    }

    buscarMoradorEditar()
  }, [id, isEditar, reset])

  const onSubmitFormMoradores = async (data) => {
    try {
      if (isEditar) {
        await atualizarMorador(id, data)
        notificacaoToast("Morador atualizado com sucesso", FEEDBACK_CODE.SUCCESS)
      } else {
        await criarMorador(data)
        notificacaoToast("Morador cadastrado com sucesso", FEEDBACK_CODE.SUCCESS)
      }

      navigate("/moradores")
    } catch (error) {
      const mensagemApi = error.response?.data?.errors?.[0]
      notificacaoToast(
        mensagemApi || "Erro ao salvar o morador",
        FEEDBACK_CODE.ERROR
      )
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleSubmit(onSubmitFormMoradores)}
          noValidate
          className="w-full max-w-lg bg-white border border-gray-300 rounded-4xl p-6"
        >
          <div className="mb-2">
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

            <h1 className="text-lg font-bold mt-2">
              {isEditar ? "Editar morador" : "Morador"}
            </h1>

            <span className="text-xs text-gray-500 ">
              {isEditar
                ? "Edite as informações do morador"
                : "Realize o cadastro do morador"}
            </span>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-nome" className={classeLabel}>
                Nome Completo
              </label>

              <input
                id="input-nome"
                type="text"
                placeholder="Ex: Maria Silva"
                className={classeInput(errors.nome)}
                {...register("nome")}
              />

              <MensagemError mensagem={errors.nome?.message} />
            </div>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-cpf" className={classeLabel}>
                CPF
              </label>

              <InputMask
                id="input-cpf"
                type="text"
                inputMode="numeric"
                mask="___.___.___-__"
                replacement={{ _: /\d/ }}
                placeholder="000.000.000-00"
                className={classeInput(errors.cpf)}
                {...register("cpf")}
              />

              <MensagemError mensagem={errors.cpf?.message} />
            </div>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-telefone" className={classeLabel}>
                Telefone
              </label>

              <InputMask
                id="input-telefone"
                type="tel"
                mask="(__) _____-____"
                replacement={{ _: /\d/ }}
                placeholder="(19) 99999-9999"
                className={classeInput(errors.telefone)}
                {...register("telefone")}
              />

              <MensagemError mensagem={errors.telefone?.message} />
            </div>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-bloco" className={classeLabel}>
                Bloco
              </label>

              <input
                id="input-bloco"
                type="text"
                placeholder="Ex: A"
                className={classeInput(errors.bloco)}
                {...register("bloco")}
              />

              <MensagemError mensagem={errors.bloco?.message} />
            </div>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-apartamento" className={classeLabel}>
                Apartamento
              </label>

              <input
                id="input-apartamento"
                type="text"
                placeholder="Ex: 101"
                className={classeInput(errors.apartamento)}
                {...register("apartamento")}
              />

              <MensagemError mensagem={errors.apartamento?.message} />
            </div>
          </div>

          <button
            type="submit"
            className="w-full text-xs font-extrabold text-white p-2 rounded-md transition-colors cursor-pointer mt-2 bg-neutral-900 hover:bg-neutral-700"
          >
            {isEditar ? "EDITAR" : "CADASTRAR"}
          </button>
        </form>
      </main>
    </div>
  )
}
