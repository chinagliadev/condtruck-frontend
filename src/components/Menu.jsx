import React from "react"
import { NavLink } from "react-router"
import { Menu as MenuIcon, House, Package, Users, HomeIcon, BoxIcon, UserGroup } from "lucide-react"

/**
 * Cria o componente Menu - Navegação do Sistema
 *
 * @returns {JSX.Element} Renderiza o menu
 */
export default function Menu() {

  const links = [
    { name: "Home", to: "/home", icon: HomeIcon },
    { name: "Entregas", to: "/entrega", icon: BoxIcon },
    { name: "Moradores", to: "/moradores", icon: UserGroup },
  ]

  return (
    <aside className="col-span-12 md:col-span-3 lg:col-span-2">
      <div className="bg-white shadow-md rounded-sm p-3 w-full">

        <h3 className="flex items-center gap-2 bg-blue-950 p-2 rounded-sm font-bold text-white mb-2">
          <MenuIcon size={16} />
          Menu
        </h3>

        <ul className="flex flex-col gap-2">
          {links.map((link) => {
            const Icon = link.icon

            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 p-2 rounded-sm transition-colors duration-200 ${
                      isActive
                        ? "bg-orange-600 text-white font-semibold"
                        : "bg-transparent hover:bg-orange-100"
                    }`
                  }
                >
                  <Icon size={18} />
                  {link.name}
                </NavLink>
              </li>
            )
          })}
        </ul>

      </div>
    </aside>
  )
}