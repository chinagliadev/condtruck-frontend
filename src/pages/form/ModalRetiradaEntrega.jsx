
import React, { useEffect, useState } from "react"
import { PackageCheck, X, Check, ChevronDown } from "lucide-react"
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react"
import { buscarMorador } from "../../service/MoradorService"
import { mascaraCPFCensurado } from "../../utils/MaskUtil"
import MensagemError from "../../components/MensagemError"

const classeInput = (erro) =>
  `border py-1 px-2 rounded-md placeholder:text-xs ${
    erro
      ? "border-red-400 border-2"
      : "border-blue-950"
  }`

export default function ModalRetiradaEntrega({
  open,
  onClose,
  onConfirm,
  nome,
}) {
  const [moradores, setMoradores] = useState([])
  const [pesquisa, setPesquisa] = useState("")
  const [moradorSelecionado, setMoradorSelecionado] = useState(null)
  const [erro, setErro] = useState("")

  useEffect(() => {
    if (!open) return

    let ativo = true

    const carregar = async () => {
      try {
        const data = await buscarMorador(pesquisa)

        if (ativo) {
          setMoradores(data?.content ?? [])
        }
      } catch (error) {
        console.log(error)
      }
    }

    carregar()

    return () => {
      ativo = false
    }
  }, [pesquisa, open])

  useEffect(() => {
    if (!open) {
      setMoradorSelecionado(null)
      setPesquisa("")
      setErro("")
      setMoradores([])
    }
  }, [open])

  if (!open) return null

  const confirmar = () => {
    if (!moradorSelecionado) {
      setErro("Selecione o morador que retirou a entrega")
      return
    }

    onConfirm(moradorSelecionado.id)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl">

        {/* Cabeçalho */}
        <div className="flex items-center justify-between py-4 px-5">
          <div className="flex items-center gap-3">
            <div className="text-neutral-700">
              <PackageCheck size={20} />
            </div>

            <h2 className="text-base font-bold text-gray-800">
              Retirar Entrega
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="py-2 px-5">
          <p className="text-gray-600 text-xs">
            Registrar a retirada da entrega do morador
            {nome && (
              <>
                {" "}
                <strong className="text-gray-800">{nome}</strong>
              </>
            )}
            . Informe quem está retirando:
          </p>

          <div className="flex flex-col gap-1 mt-3">
            <label
              htmlFor="input-morador-retirada"
              className="text-sm text-gray-700 font-semibold"
            >
              Retirado por
            </label>

            <Combobox
              value={moradorSelecionado}
              onChange={(morador) => {
                setMoradorSelecionado(morador ?? null)
                setErro("")
              }}
              onClose={() => setPesquisa("")}
            >
              <div className="relative">
                <ComboboxInput
                  id="input-morador-retirada"
                  placeholder="Digite o nome do morador..."
                  autoComplete="off"
                  className={`w-full bg-white text-black pr-8 ${classeInput(erro)}`}
                  displayValue={(morador) =>
                    morador
                      ? `${morador.nome} - Bloco ${morador.bloco}, Apto ${morador.apartamento}`
                      : ""
                  }
                  onChange={(event) => setPesquisa(event.target.value)}
                />

                <ComboboxButton className="absolute inset-y-0 right-0 px-2.5">
                  <ChevronDown className="size-4" />
                </ComboboxButton>
              </div>

              <ComboboxOptions
                anchor="bottom"
                className="w-(--input-width) rounded-md border border-gray-300 bg-white p-1 shadow-md empty:invisible z-60"
              >
                {moradores.map((morador) => (
                  <ComboboxOption
                    key={morador.id}
                    value={morador}
                    className="group flex items-center gap-2 rounded-md px-3 py-1.5 cursor-pointer data-focus:bg-neutral-100"
                  >
                    <Check className="invisible size-4 group-data-selected:visible" />

                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900">
                        {morador.nome}
                      </span>

                      <span className="flex flex-wrap items-center gap-x-1.5 text-sm text-gray-500">
                        {morador.cpf && (
                          <span>
                            {mascaraCPFCensurado(morador.cpf)}
                          </span>
                        )}

                        {morador.cpf && (
                          <span className="text-gray-300">•</span>
                        )}

                        <span>Bloco {morador.bloco}</span>
                        <span className="text-gray-300">•</span>
                        <span>Apto {morador.apartamento}</span>
                      </span>
                    </div>
                  </ComboboxOption>
                ))}
              </ComboboxOptions>
            </Combobox>

            <MensagemError mensagem={erro} />
          </div>

          <p className="text-gray-500 text-xs font-bold mt-2">
            Essa ação não poderá ser desfeita.
          </p>
        </div>

        {/* Rodapé */}
        <div className="flex justify-end gap-3 p-2">
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-md border border-gray-300 text-xs text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={confirmar}
            className="p-2 rounded-md bg-neutral-900 text-white text-xs hover:bg-neutral-700 transition-colors cursor-pointer"
          >
            Salvar Retirada
          </button>
        </div>

      </div>
    </div>
  )
}
