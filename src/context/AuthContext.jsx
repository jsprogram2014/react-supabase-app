// Import the three React tools needed:
// createContext: makes the context object
// useState: holds the session in state
// useContext: reads the context from any component
import { createContext, useState, useContext, useEffect } from "react";
import supabaseClient from "../supabase-client";

// Create the context: an empty "channel" that components can read from.
// Not exported: other files use the Provider and the useAuth hook below instead.
const AuthContext = createContext();

// The Provider component. Wrap the app in it (in main.jsx) so every
// component inside can reach the auth data.
// `children` = whatever you wrap, e.g. <AuthContextProvider><RouterProvider /></AuthContextProvider>
export const AuthContextProvider = ({ children }) => {
  // Auth functions (signin, signup, logout) will go here in later lessons

  // Session state: holds the logged-in user's session (user info, tokens).
  // undefined = "haven't checked yet" (still loading)
  // null      = "checked, nobody is logged in"
  // an object = "logged in"
  const [session, setSession] = useState();

  async function signInUser({ email, password }) {
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        return { error: error.message, success: false };
      }
      console.log("Sign in Success");
      return { data: data, success: true };
    } catch (error) {
      console.log("Unexpected Error:", error.message);
      return {
        error: "Unexpected Error happened. Please try again.",
        success: false,
      };
    }
  }

  async function signOutUser() {
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) {
        console.log("Supabase Sign Out Error", error.message);
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (error) {
      console.log("Unexpected Error", error.message);
      return {
        error: "Unexpected Error happened during sign out. Please try again.",
        success: false,
      };
    }
  }

  async function signUpUser({ email, password, name, account_type }) {
    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email: email.toLowerCase(),
        password: password,
        options: {
          data: {
            name: name,
            account_type: account_type,
          },
        },
      });
      if (error) {
        console.log("Sign Up Error", error.message);
        return { error: error.message };
      }
      return { success: true, data: data };
    } catch (error) {
      console.log("Unexpected error during the Sign Up: ", error.message);
      return { error: error.message };
    }
  }
  useEffect(() => {
    async function getInitialSession() {
      try {
        const { data, error } = await supabaseClient.auth.getSession();
        console.log(data.session);
        setSession(data.session);
        if (error) {
          throw error;
        }
      } catch (error) {
        throw error;
      }
    }
    getInitialSession();
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      console.log("session updated");
    });
  }, []);

  return (
    // Provide the value to everything inside.
    // Any component wrapped by this can read `session`.
    <AuthContext.Provider
      value={{ session, signInUser, signOutUser, signUpUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook: a shortcut so components write `useAuth()`
// instead of importing AuthContext and calling useContext(AuthContext) themselves.
// Usage in any component: const { session } = useAuth();
export const useAuth = () => {
  return useContext(AuthContext);
};
