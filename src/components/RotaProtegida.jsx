import React from "react"
import { useAuth } from "../service/AuthContexto"
import { Navigate, Outlet } from "react-router"

export default function RotaProtegida() {
  const { usuario, carregando } = useAuth()

  if (carregando) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Carregando...</p>
      </div>
    )
  }

  if (!usuario) return <Navigate to="/" replace />

  return <Outlet />
}