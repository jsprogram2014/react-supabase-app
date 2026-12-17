import { createBrowserRouter } from "react-router-dom";
import SignIn from "./components/SignIn";
import Dashboard from "./routes/Dashboard";
import Header from "./components/Header";
import SignUp from "./components/SignUp";
import RootRedirect from "./routes/RootRedirect";
export const router = createBrowserRouter([
  { path: "/", element: <RootRedirect /> },
  { path: "/signin", element: <SignIn /> },
  {
    path: "/dashboard",
    element: (
      <>
        <Header />
        <Dashboard />
      </>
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
