
import React from "react"
import { NavLink } from "react-router"
import {
  HomeIcon,
  BoxIcon,
  UserGroup,
  LogOut,
} from "lucide-react"

export default function Menu() {
  const links = [
    { name: "Home", to: "/home", icon: HomeIcon },
    { name: "Entregas", to: "/entrega", icon: BoxIcon },
    { name: "Moradores", to: "/moradores", icon: UserGroup },
  ]

  const linkStyle = ({ isActive }) =>
    `flex items-center justify-center rounded-full transition-all duration-200 ${
      isActive
        ? "bg-orange-600 text-white shadow-sm"
        : "text-gray-500 hover:bg-orange-100 hover:text-orange-600"
    }`

  return (
    <>
      {/* MENU DESKTOP */}
      <aside className="hidden md:flex justify-center">
        <div className="bg-white shadow-md rounded-full p-2 w-16 h-96 py-4 flex flex-col items-center">
          <ul className="flex flex-col items-center gap-3">
            {links.map((link) => {
              const Icon = link.icon

              return (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    title={link.name}
                    className={(props) =>
                      `${linkStyle(props)} w-11 h-11`
                    }
                  >
                    <Icon size={20} />
                  </NavLink>
                </li>
              )
            })}
          </ul>

          <NavLink
            to="/login"
            title="Sair"
            className="mt-auto flex items-center justify-center w-11 h-11 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 transition-all"
          >
            <LogOut size={20} />
          </NavLink>
        </div>
      </aside>

      {/* MENU MOBILE */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-[env(safe-area-inset-bottom)]">
        <div className="bg-white/95 backdrop-blur-xl border border-gray-200 shadow-lg rounded-2xl px-2 py-2 mb-3">
          <ul className="flex items-center justify-around">
            {links.map((link) => {
              const Icon = link.icon

              return (
                <li key={link.to} className="flex-1">
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-all ${
                        isActive
                          ? "text-orange-600"
                          : "text-gray-400 hover:text-orange-500"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={22}
                          strokeWidth={isActive ? 2.5 : 2}
                        />
                        <span className="text-[10px] font-medium">
                          {link.name}
                        </span>
                      </>
                    )}
                  </NavLink>
                </li>
              )
            })}

            <li className="flex-1">
              <NavLink
                to="/login"
                className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-gray-400 hover:text-red-500 transition-all"
              >
                <LogOut size={22} />
                <span className="text-[10px] font-medium">
                  Sair
                </span>
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  )
}
