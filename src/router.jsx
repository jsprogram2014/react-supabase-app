import { createBrowserRouter } from "react-router-dom";
import SignIn from "./components/SignIn";
import Dashboard from "./routes/Dashboard";
import Header from "./components/Header";
import SignUp from "./components/SignUp";
import RootRedirect from "./routes/RootRedirect";
import ProtectedRoute from "./components/ProtectedRoute";
export const router = createBrowserRouter([
  { path: "/", element: <RootRedirect /> },
  { path: "/signin", element: <SignIn /> },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Header />
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/signup",
    element: (
      <>
        <SignUp />
      </>
    ),
  },
]);
