import React, { useState } from "react"
import { Link } from "react-router"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import MensagemError from "../components/MensagemError"
import { criarUsuario } from "../service/UsuarioService"
import { useNavigate } from "react-router"
import {notificacaoToast } from "../components/NotificacaoToast"
import { FEEDBACK_CODE } from "../constants/TipoErro"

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

/**
 * Cria o componente cadastro do sistema
 *
 * @returns {JSX.Element} Renderiza o componente cadastro
 */
export default function Cadastro() {
  
  const navigation = useNavigate();
  const [error, setError] = useState("")
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
  })


  

  const onSubmitFormCadastro = async (data) => {
    
    try {
      await criarUsuario(data); 
      setError("");
      notificacaoToast("Cadastro realizado com sucesso ", FEEDBACK_CODE.SUCCESS);
      navigation("/");
    } catch (error) {
      
      let mensagemError = ""
      
      if(error.status === 409){
        mensagemError = "Email já possui cadastro no sistema"
      }
      
      setError( mensagemError || "Não foi possivel realizar o cadastro")

    }
    
  }

  return (
    <main className="min-h-screen grid grid-cols-3 gap-2">

      <div className="bg-orange-600 col-span-2 flex flex-col justify-between p-10">

        <header className="text-white text-start text-5xl font-normal flex flex-col">
          <span className="text-sm text-blue-950 font-bold">Desenvolvido por</span>
          @chinagliadev
        </header>

        <footer className="p-6 text-start">
          <h2 className="text-white font-extrabold text-9xl">
            CONDO<span className="text-blue-950">TRACK</span>
          </h2>
        </footer>
      </div>

      <div className="flex items-center justify-center col-span-1">
        <form
          onSubmit={handleSubmit(onSubmitFormCadastro)}
          noValidate
          className="bg-white rounded-lg p-6 flex flex-col gap-4"
        >
          <div className="mb-2">
            <h1 className="font-bold text-orange-600 text-4xl">
              Condo<span className="text-blue-950">Track</span>
            </h1>
            <span className="text-gray-400 text-sm">
              Crie sua conta para gerenciar as encomendas do condomínio
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="input-nome">Nome Completo</label>
            <input
              id="input-nome"
              type="text"
              className={`border p-2 rounded-md ${
                errors.nome ? "border-red-400 border-2" : "border-blue-950"
              }`}
              {...register("nome")}
            />
            <MensagemError mensagem={errors.nome?.message} />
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
          
          {
            error && <MensagemError mensagem={error}/>
          }

          <button
            type="submit"
            className="w-full font-extrabold bg-orange-600 text-white py-1 px-3 rounded-md hover:bg-orange-700 transition-colors cursor-pointer"
          >
            CADASTRAR
          </button>

          <p className="text-center text-sm">
            Já possui cadastro?
            <Link to="/" className="text-orange-800 font-semibold">
              {" "}Faça login aqui
            </Link>
          </p>
        </form>
      </div>

    </main>
  )
}