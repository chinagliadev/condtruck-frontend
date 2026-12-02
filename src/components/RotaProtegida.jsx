import React from "react"
import { useAuth } from "../service/AuthContexto"
import { Navigate, Outlet } from "react-router";


export default function RotaProtegida(){
  const { usuario } = useAuth();

  if(!usuario) return <Navigate to="/" replace/>

  return <Outlet/>
}