
import React, { useState } from "react"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import MensagemError from "../components/MensagemError"
import { criarUsuario } from "../service/UsuarioService"
import { notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"
import nechi from "../../src/assets/img/logo-nechi.jpeg"

const schema = yup
  .object({
    nome: yup.string().required("Informe o nome completo"),
    email: yup
      .string()
      .email("Email no formato inválido")
      .required("Informe o email"),
    senha: yup
      .string()
      .required("Informe a senha")
      .min(8, "A senha deve ter no mínimo 8 caracteres"),
  })
  .required()

const classeInput = (erro) =>
  `border py-2 px-3 rounded-md text-sm placeholder:text-xs ${
    erro ? "border-red-400 border-2" : "border-blue-950"
  }`

const classeLabel = "text-sm text-gray-700 font-semibold"

export default function Cadastro() {
  const navigate = useNavigate()
  const [error, setError] = useState("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
  })

  const onSubmitFormCadastro = async (data) => {
    try {
      await criarUsuario(data)
      setError("")

      notificacaoToast(
        "Cadastro realizado com sucesso",
        FEEDBACK_CODE.SUCCESS
      )

      navigate("/")
    } catch (error) {
      let mensagemError = ""

      if (error.status === 409) {
        mensagemError = "Email já possui cadastro no sistema"
      }

      setError(mensagemError || "Não foi possível realizar o cadastro")
    }
  }

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-3">
      <div className="flex items-center justify-center p-6 lg:col-span-1">
        <form
          onSubmit={handleSubmit(onSubmitFormCadastro)}
          noValidate
          className="bg-white rounded-lg p-6 flex flex-col gap-4 w-full max-w-sm"
        >
          <div className="mb-2 text-start">
            <h1 className="font-bold text-black text-3xl">
              CADASTRO
            </h1>

            <span className="text-gray-500 text-xs">
              Crie sua conta para gerenciar as encomendas do condomínio
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="input-nome" className={classeLabel}>
              Nome Completo
            </label>

            <input
              id="input-nome"
              type="text"
              placeholder="Digite seu nome completo"
              autoComplete="name"
              className={classeInput(errors.nome)}
              {...register("nome")}
            />

            <MensagemError mensagem={errors.nome?.message} />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="input-email" className={classeLabel}>
              Email
            </label>

            <input
              id="input-email"
              type="email"
              placeholder="Digite seu email"
              autoComplete="email"
              className={classeInput(errors.email)}
              {...register("email")}
            />

            <MensagemError mensagem={errors.email?.message} />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="input-senha" className={classeLabel}>
              Senha
            </label>

            <input
              id="input-senha"
              type="password"
              placeholder="Digite sua senha"
              autoComplete="new-password"
              className={classeInput(errors.senha)}
              {...register("senha")}
            />

            <MensagemError mensagem={errors.senha?.message} />
          </div>

          <button
            type="submit"
            className="w-full text-xs font-extrabold bg-black text-white py-3 px-2 rounded-md hover:bg-gray-900 transition-colors cursor-pointer"
          >
            CADASTRAR
          </button>

          {error && (
            <div className="bg-red-100 text-red-700 text-xs p-3 rounded-md">
              {error}
            </div>
          )}

          <p className="text-center text-xs text-gray-600">
            Já possui cadastro?
            <Link to="/" className="text-black font-semibold ml-1">
              Faça login aqui
            </Link>
          </p>
        </form>
      </div>

      <div className="relative hidden lg:block lg:col-span-2 overflow-hidden background-main">
        <img
          src={nechi}
          alt="Ilustração de cadastro"
          className="absolute inset-0 w-full h-full object-contain object-center"
        />
      </div>
    </main>
  )
}
