import React, { useState } from "react"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import MensagemError from "../components/MensagemError"
import { useAuth } from "../service/AuthContexto"
import capaLogin from "../../src/assets/img/capa-login.png"

const schema = yup
  .object({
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

/**
 * Cria o componente Login do Sistema
 *
 * @returns {JSX.Element} Renderiza o componente Login
 */
export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
  })

  const navigate = useNavigate()
  const [erro, setError] = useState("")
  const { login } = useAuth()

  const onSubmitFormLogin = async (data) => {
    try {
      await login(data)
      navigate("/home")
    } catch (error) {
      setError(error.response?.data?.message || "Email ou senha inválidos")
    }
  }

  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-3">

      {/* Coluna do formulário */}
      <div className="flex items-center justify-center p-6 lg:col-span-1">
        <form
          onSubmit={handleSubmit(onSubmitFormLogin)}
          noValidate
          className="bg-white rounded-lg p-6 flex flex-col gap-4 w-full max-w-sm"
        >
          <div className="mb-2 text-center">
            <h1 className="font-bold text-orange-600 text-4xl">
              Condo<span className="text-blue-950">Track</span>
            </h1>
            <span className="text-gray-400 text-sm">
              Faça login para gerenciar as encomendas do condomínio
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="input-email">Email</label>
            <input
              id="input-email"
              type="email"
              className={`border p-2 rounded-md ${
                errors.email ? "border-red-400 border-2" : "border-blue-950"
              }`}
              {...register("email")}
            />
            <MensagemError mensagem={errors.email?.message} />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="input-senha">Senha</label>
            <input
              id="input-senha"
              type="password"
              className={`border p-2 rounded-md ${
                errors.senha ? "border-red-400 border-2" : "border-blue-950"
              }`}
              {...register("senha")}
            />
            <MensagemError mensagem={errors.senha?.message} />
          </div>

          <button
            type="submit"
            className="w-full font-extrabold bg-orange-600 text-white p-2 rounded-md hover:bg-orange-700 transition-colors cursor-pointer"
          >
            ENTRAR
          </button>

          {erro && <div className="bg-red-200 p-2 rounded-md">{erro}</div>}

          <p className="text-center text-sm">
            Não possui cadastro?
            <Link to="/cadastro" className="text-orange-800 font-semibold">
              {" "}Cadastre-se aqui
            </Link>
          </p>
        </form>
      </div>

      <div className="relative hidden lg:block lg:col-span-2 overflow-hidden bg-orange-600">
        <img
          src={capaLogin}
          alt="Ilustração de login"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-blue-950/60" />
          <div className="absolute bottom-12 left-12 right-12 text-white">
            <h2 className="text-3xl font-bold">
              Suas encomendas, sempre sob controle.
            </h2>
            <p className="mt-2 text-white/80">
              Registre, acompanhe e avise os moradores em poucos cliques.
            </p>
          </div>
      </div>

    </main>
  )
}