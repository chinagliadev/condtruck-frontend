import { createContext, useContext, useEffect, useState } from "react";
import {
  login as loginService,
  logout as logoutService,
  buscarUsuarioLogado,
} from "./UsuarioService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function verificarLogin() {
      try {
        const dados = await buscarUsuarioLogado();
        setUsuario(dados);
      } catch {
        setUsuario(null);
      } finally {
        setCarregando(false);
      }
    }

    verificarLogin();
  }, []);

  async function login(credenciais) {
    await loginService(credenciais);            
    const dados = await buscarUsuarioLogado();  
    setUsuario(dados);                         
  }

  async function logout() {
    await logoutService();
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}