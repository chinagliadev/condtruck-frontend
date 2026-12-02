import React from "react"
import FiltroTabela from "./FiltroTabela.jsx"
import Loading from "./Loading.jsx"
import nadaEncontrado from "../assets/img/nadaEncontrado.png"

/**
 * @param {Object} props
 * @param {{ titulo: string, chave: string, render?: (item: Object) => React.ReactNode }[]} props.colunas
 * @param {Object[]} [props.itens=[]]
 * @param {(item: Object) => React.ReactNode} [props.acoes] - Se passada, cria a coluna "Ações"
 * @param {boolean} [props.isFilter=false] - Exibe o filtro acima da tabela
 * @param {(filtros: { pesquisa: string, bloco: string, apartamento: string }) => void} [props.onBuscar] - Chamada ao enviar o filtro
 * @param {boolean} [props.carregando=false] - Exibe o loading no lugar dos itens e do estado vazio
 * @param {string} [props.mensagemVazio="Nenhum registro encontrado"] - Texto exibido quando não há itens
 */
export default function Tabela({
  colunas = [],
  itens = [],
  acoes,
  isFilter = false,
  onBuscar,
  mensagemVazio = "Nenhum registro encontrado",
}) {
  const totalColunas = colunas.length + (acoes ? 1 : 0)

  return (
    <>
      {isFilter && <FiltroTabela onBuscar={onBuscar} />}

      <div className="mt-4 max-h-125 overflow-y-auto rounded-lg border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead className="text-gray-500">
            <tr>
              {colunas.map((coluna) => (
                <th
                  key={coluna.chave}
                  className="sticky top-0 z-10 bg-gray-100 px-4 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  {coluna.titulo}
                </th>
              ))}
              {acoes && (
                <th className="sticky top-0 z-10 bg-gray-100 px-4 py-3 text-sm font-semibold">
                  Ações
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            
            {itens.length === 0 && (
              <tr>
                <td colSpan={totalColunas} className="px-4 py-10">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <p className="text-sm text-gray-500">{mensagemVazio}</p>
                  </div>
                </td>
              </tr>
            )}

            {itens.map((item, index) => (
                <tr
                  key={item.id ?? index}
                  className="hover:bg-orange-50 transition-colors duration-200"
                >
                  {colunas.map((coluna) => (
                    <td key={coluna.chave} className="px-4 py-3 text-gray-700 text-sm">
                      {coluna.render ? coluna.render(item) : item[coluna.chave] ?? ""}
                    </td>
                  ))}

                  {acoes && <td className="px-4 py-3">{acoes(item)}</td>}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  )
}