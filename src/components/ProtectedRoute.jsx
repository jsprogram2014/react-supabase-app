import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

import React from "react";
// // adding functionality so when user is logged in and go to homepage which is the sign in they
// // are redirected to the dashboard
const ProtectedRoute = ({ children }) => {
  const { session } = useAuth();
  if (session === undefined) {
    return <div>Loading...</div>;
  }
  return session ? <>{children}</> : <Navigate to="/signin" />;
};

export default ProtectedRoute;
