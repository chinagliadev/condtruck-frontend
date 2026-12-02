import api from "./ApiAxios"

export async function criarUsuario(usuario) {
  const response = await api.post("/auth", usuario)
  return response.data
}

export async function login(credenciais) {
  await api.post("/auth/login", credenciais)
}

export async function logout() {
  await api.post("/auth/logout")
}

export async function buscarUsuarioLogado() {
  const response = await api.get("/auth/me")
  return response.data 
}