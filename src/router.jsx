import { createBrowserRouter } from "react-router-dom";
import SignIn from "./components/SignIn";
import Dashboard from "./routes/Dashboard";
import Header from "./components/Header";
import SignUp from "./components/SignUp";
export const router = createBrowserRouter([
  { path: "/", element: <SignIn /> },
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
