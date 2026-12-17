import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

import React from "react";
// // adding functionality so when user is logged in and go to homepage which is the sign in they
// // are redirected to the dashboard
const RootRedirect = () => {
  const { session } = useAuth();
  if (session === undefined) {
    return <div>Loading...</div>;
  }
  return session ? <Navigate to="/dashboard" /> : <Navigate to="/signin" />;
};

export default RootRedirect;
