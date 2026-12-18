import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexto/AuthContext';

function RutaProtegida({ children, rol }) {
  const { usuario, token } = useAuth();

  if (!token || !usuario) {
    return <Navigate to="/login" replace />;
  }

  if (rol && usuario.rol !== rol) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RutaProtegida;
