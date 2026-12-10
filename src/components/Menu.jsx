import React, { useState } from "react"
import { NavLink } from "react-router"
import {
  HomeIcon,
  BoxIcon,
  UserGroup,
  LogOut,
  Menu as MenuIcon,
  X,
} from "lucide-react"

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false)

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

  const mobileLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? "bg-orange-600 text-white shadow-sm"
        : "text-gray-600 hover:bg-orange-100 hover:text-orange-600"
    }`

  return (
    <>
      {/* Menu lateral fixo - desktop */}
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
                    className={(props) => `${linkStyle(props)} w-11 h-11`}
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

      {/* Botão hambúrguer - mobile */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menu"
        className={`md:hidden fixed top-3 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md border border-gray-200 text-gray-700 transition-opacity ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <MenuIcon size={20} />
      </button>

      {/* Overlay escurecido */}
      <div
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer lateral - mobile */}
      <nav
        className={`md:hidden fixed top-0 right-0 h-full w-64 max-w-[80%] bg-white shadow-xl z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
          <h2 className="font-bold text-orange-600 text-lg flex items-center gap-1">
            Condo<span className="text-blue-950">Track</span>
          </h2>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar menu"
            className="w-9 h-9 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="flex flex-col gap-1 p-3">
          {links.map((link) => {
            const Icon = link.icon

            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={mobileLinkStyle}
                >
                  <Icon size={18} />
                  {link.name}
                </NavLink>
              </li>
            )
          })}
        </ul>

        <NavLink
          to="/login"
          onClick={() => setIsOpen(false)}
          className="mt-auto flex items-center gap-3 px-4 py-3 m-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-red-100 hover:text-red-600 transition-all"
        >
          <LogOut size={18} />
          Sair
        </NavLink>
      </nav>
    </>
  )
}