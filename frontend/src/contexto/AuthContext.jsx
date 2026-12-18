import React, { createContext, useContext, useState } from 'react';
import { llamarApi } from '../componentes/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    try {
      const guardado = localStorage.getItem('usuario');
      return guardado ? JSON.parse(guardado) : null;
    } catch (e) {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null;
  });

  const logout = () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    setUsuario(null);
    setToken(null);
  };

  const login = async ({ email, password }) => {
    const data = await llamarApi('/auth/login', 'POST', { email, password });
    if (data && data.token && data.usuario) {
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
      localStorage.setItem('token', data.token);
      setUsuario(data.usuario);
      setToken(data.token);
    }
    return data;
  };

  const registro = async ({ nombre, email, password }) => {
    const data = await llamarApi('/auth/registro', 'POST', { nombre, email, password });
    if (data && data.token && data.usuario) {
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
      localStorage.setItem('token', data.token);
      setUsuario(data.usuario);
      setToken(data.token);
    }
    return data;
  };

  const valor = {
    usuario,
    token,
    estaAutenticado: Boolean(token && usuario),
    esAdmin: usuario?.rol === 'admin',
    login,
    registro,
    logout
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth debe ser utilizado dentro de un AuthProvider');
  }
  return contexto;
}

export default AuthContext;
