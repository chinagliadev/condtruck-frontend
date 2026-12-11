import React from "react"
import { Plus } from "lucide-react"
import { Link } from "react-router"

/**
 * @param {Object} props
 * @param {string} props.titulo - Título da sessão
 * @param {string} [props.textoButton] - Texto do botão (se omitido, o botão não aparece)
 * @param {React.ReactNode} props.children - Conteúdo da sessão
 */
export default function SessaoMenu({ titulo, textoButton, children, icon: Icon, rotaCadastro = "", isBackground = true }) {

  const background = isBackground ? "background-main border" : "";

  return (
    <section className={`col-span-12 md:col-span-11 lg:col-span-10 ${background} rounded-md p-1 md:p-4 `}>
      <div className="flex items-center justify-between gap-2 bg-white p-3 rounded-sm">

        {titulo && (
          <h1 className="text-sm font-bold flex items-center gap-2">
            {Icon && <Icon size={16} />} {titulo?.toUpperCase()}
          </h1>
        )}

        {textoButton && (
          <Link
            to={rotaCadastro}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-neutral-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-neutral-700"
          >
            <Plus size={16} />
            {textoButton}
          </Link>
        )}
      </div>

      {children}
    </section>
  )
}