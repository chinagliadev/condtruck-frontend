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

const classeInput = (erro) => `border p-2 rounded-md ${erro ? "border-red-400 border-2" : "border-blue-950"}`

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
      notificacaoToast(mensagemApi || "Erro ao salvar o morador", FEEDBACK_CODE.ERROR)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center bg-gray-100 p-4">
        <form
          onSubmit={handleSubmit(onSubmitFormMoradores)}
          noValidate
          className="w-full max-w-lg bg-white border border-gray-300 rounded-md p-6"
        >
          <div className="mb-2">
            <div className="flex items-center justify-between">
              <Logotipo />

              <Link
                to="/moradores"
                aria-label="Voltar para moradores"
                title="Voltar"
                className="font-extrabold  text-gray-600 p-1 text-sm rounded-md hover:bg-gray-300 transition-colors"
              >
                <CornerDownLeft />
              </Link>
            </div>

            <h1 className="text-3xl font-medium">{isEditar ? "Editar morador" : "Morador"}</h1>
          </div>

          <div className="mb-2 mt-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="input-nome">Nome Completo</label>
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
              <label htmlFor="input-cpf">CPF</label>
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
              <label htmlFor="input-telefone">Telefone</label>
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
              <label htmlFor="input-bloco">Bloco</label>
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
              <label htmlFor="input-apartamento">Apartamento</label>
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
            className={`w-full font-extrabold text-white py-2 px-3 rounded-md transition-colors cursor-pointer mt-2 ${
              isEditar ? "bg-blue-950 hover:bg-blue-900" : "bg-orange-600 hover:bg-orange-700"
            }`}
          >
            {isEditar ? "EDITAR" : "CADASTRAR"}
          </button>
        </form>
      </main>
    </div>
  )
}