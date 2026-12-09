import React from "react"
import { Plus } from "lucide-react"
import { Link } from "react-router"

/**
 * @param {Object} props
 * @param {string} props.titulo - Título da sessão
 * @param {string} [props.textoButton] - Texto do botão (se omitido, o botão não aparece)
 * @param {React.ReactNode} props.children - Conteúdo da sessão
 */
export default function SessaoMenu({ titulo, textoButton, children, icon: Icon, rotaCadastro = "", temBackgorund = true }) {

  const isBackground = temBackgorund ? "background-main border" : "";

  return (
    <section className={`col-span-12 md:col-span-9 lg:col-span-10 ${isBackground} rounded-md p-4`}>
      <div className="flex items-center justify-between gap-2 bg-white p-3 rounded-sm">
        
        {titulo && (
          <h1 className="text-xl md:text-sm font-bold flex items-center gap-2">
            {Icon && <Icon size={16} />} {titulo?.toUpperCase()}
          </h1>
        )}

        {textoButton && (
          <Link
            to={rotaCadastro}
            className="flex items-center gap-2 bg-orange-600 text-white py-1 px-3 rounded-md hover:bg-orange-700 transition-colors"
          >
            <Plus size={18} />
            {textoButton}
          </Link>
        )}
      </div>

      {children}
    </section>
  )
}