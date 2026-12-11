import React from "react"
import FiltroTabela from "./FiltroTabela.jsx"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

/**
 * @param {Object} props
 * @param {{ titulo: string, chave: string, render?: (item: Object) => React.ReactNode }[]} props.colunas
 * @param {Object[]} [props.itens=[]]
 * @param {(item: Object) => React.ReactNode} [props.acoes] - Se passada, cria a coluna "Ações"
 * @param {boolean} [props.isFilter=false] - Exibe o filtro acima da tabela
 * @param {string[]} [props.extras=[]] - Filtros extras do FiltroTabela ("status", "periodo")
 * @param {(filtros: Object) => void} [props.onBuscar] - Chamada ao enviar o filtro
 * @param {(filtros: Object) => Promise<void>} [props.onExportar] - Se passada, exibe o botão "Exportar Excel" e chama isso com os filtros atuais
 * @param {boolean} [props.carregando=false] - true enquanto a página busca os dados; trava os botões do filtro
 * @param {string} [props.mensagemVazio="Nenhum registro encontrado"] - Texto exibido quando não há itens
 * @param {number} [props.paginaAtual=0] - Página atual (0-indexed, igual o Spring)
 * @param {number} [props.totalPaginas=1] - Total de páginas vindo do backend
 * @param {(pagina: number) => void} [props.aoMudarPagina] - Se passada, exibe a paginação e chama isso ao trocar de página
 */
export default function Tabela({
  colunas = [],
  itens = [],
  acoes,
  isFilter = false,
  extras = [],
  onBuscar,
  onExportar,
  carregando = false,
  mensagemVazio = "Nenhum registro encontrado",
  paginaAtual = 0,
  totalPaginas = 1,
  aoMudarPagina,
}) {
  const totalColunas = colunas.length + (acoes ? 1 : 0)

  return (
    <>
      {isFilter && (
        <FiltroTabela
          onBuscar={onBuscar}
          onExportar={onExportar}
          extras={extras}
          carregando={carregando}
        />
      )}

      <div className="mt-4 max-h-125 overflow-auto rounded-lg border border-gray-200 bg-white">
        <table className="min-w-max w-full text-left border-collapse">
          <thead className="text-gray-500">
            <tr>
              {colunas.map((coluna) => (
                <th
                  key={coluna.chave}
                  className="sticky top-0 z-10 bg-gray-100 px-2 py-2 md:px-4 md:py-3 text-xs md:text-sm font-semibold whitespace-nowrap"
                >
                  {coluna.titulo}
                </th>
              ))}
              {acoes && (
                <th className="sticky top-0 z-10 bg-gray-100 px-2 py-2 md:px-4 md:py-3 text-xs md:text-sm font-semibold whitespace-nowrap">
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
                    <p className="text-xs md:text-sm text-gray-500">{mensagemVazio}</p>
                  </div>
                </td>
              </tr>
            )}

            {itens.map((item, index) => (
              <tr
                key={item.id ?? index}
                className="hover:bg-neutral-50 transition-colors duration-200"
              >
                {colunas.map((coluna) => (
                  <td
                    key={coluna.chave}
                    className="py-2 px-2 md:py-3 text-gray-700 text-xs md:text-sm"
                  >
                    {coluna.render ? coluna.render(item) : item[coluna.chave] ?? ""}
                  </td>
                ))}

                {acoes && (
                  <td className="px-2 py-2 md:px-4 md:py-3">{acoes(item)}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {aoMudarPagina && totalPaginas > 1 && (
        <div className="mt-4 flex justify-center overflow-x-auto">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  text="Anterior"
                  onClick={(e) => {
                    e.preventDefault()
                    if (paginaAtual > 0) aoMudarPagina(paginaAtual - 1)
                  }}
                  className={paginaAtual === 0 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>

              {Array.from({ length: totalPaginas }, (_, i) => (
                <PaginationItem key={i}>
                  <PaginationLink
                    href="#"
                    isActive={i === paginaAtual}
                    onClick={(e) => {
                      e.preventDefault()
                      aoMudarPagina(i)
                    }}
                  >
                    {i + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  text="Próximo"
                  onClick={(e) => {
                    e.preventDefault()
                    if (paginaAtual < totalPaginas - 1) aoMudarPagina(paginaAtual + 1)
                  }}
                  className={paginaAtual === totalPaginas - 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </>
  )
}