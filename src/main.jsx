import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Cadastro from './pages/Cadastro.jsx'
import Home from './pages/Home.jsx'
import Moradores from './pages/Moradores.jsx'
import Entrega from './pages/Entrega.jsx'
import MoradoresForm from './pages/form/MoradoresForm.jsx'
import EntregaForm from './pages/form/EntregaForm.jsx'
import EntregasMorador from './pages/EntregasMorador.jsx'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './service/AuthContexto.jsx'
import RotaProtegida from './components/RotaProtegida.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-left" />

        <Routes>
          {/* Públicas */}
          <Route path="/" element={<App />} />
          <Route path="/cadastro" element={<Cadastro />} />

          {/* Protegidas */}
          <Route element={<RotaProtegida />}>
            <Route path="/home" element={<Home />} />
            <Route path="/moradores" element={<Moradores />} />
            <Route path="/moradores/cadastro/:id?" element={<MoradoresForm />} />
            <Route path="/moradores/:id/entrega" element={<EntregasMorador />} />
            <Route path="/entrega" element={<Entrega />} />
            <Route path="/entrega/cadastro/:id?" element={<EntregaForm />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)