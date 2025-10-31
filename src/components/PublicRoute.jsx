import React from "react";
import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <div style={{padding:20}}>Loading...</div>;
  if (user) return <Navigate to="/" replace />;

  return children;
}
