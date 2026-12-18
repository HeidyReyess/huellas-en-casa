import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexto/AuthContext";
import RutaProtegida from "./componentes/RutaProtegida";
import Navbar from "./componentes/Navbar";
import Footer from "./componentes/Footer";
import Chatbot from "./componentes/Chatbot";
import Inicio from "./paginas/publicas/Inicio";
import Mascotas from "./paginas/publicas/Mascotas";
import Contacto from "./paginas/publicas/Contacto";
import Login from "./paginas/publicas/Login";
import Registro from "./paginas/publicas/Registro";
import Admin from "./paginas/admin/Admin";
import MisSolicitudes from "./paginas/adoptante/MisSolicitudes";
import "./App.css";
import "./css/AdopcionMascotas.css";

// Componente principal: aquí están todas las rutas de la aplicación
function App() {
  return (
    // AuthProvider: guarda quién inició sesión y lo comparte con toda la app
    <AuthProvider>
      {/* BrowserRouter: permite navegar entre páginas usando la URL */}
      <BrowserRouter>
        <div className="App">
        <div className="app-contenedor">
          {/* Navbar fuera de Routes: se ve en todas las páginas */}
          <Navbar />

          <main className="app-main">
            <Routes>
              {/* Rutas públicas */}
              <Route path="/" element={<Inicio />} />
              <Route path="/mascotas" element={<Mascotas />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />

              {/* Ruta solo para el adoptante */}
              <Route
                path="/mis-solicitudes"
                element={
                  <RutaProtegida rol="adoptante">
                    <MisSolicitudes />
                  </RutaProtegida>
                }
              />

              {/* Ruta solo para el administrador */}
              <Route
                path="/admin"
                element={
                  <RutaProtegida rol="admin">
                    <Admin />
                  </RutaProtegida>
                }
              />
            </Routes>
          </main>

          <Footer />

          <Chatbot />
        </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
