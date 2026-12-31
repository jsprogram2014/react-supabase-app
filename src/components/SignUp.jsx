import { useActionState } from "react";
import { Link, useNavigate } from "react-router-dom";
import supabaseClient from "../supabase-client";
import "../css/signup.css";
import { useAuth } from "../context/AuthContext";
// this is working now

const SignUp = () => {
  const navigate = useNavigate();
  const { signUpUser } = useAuth();

  const [error, signMeUp, isPending] = useActionState(
    async (prevState, formData) => {
      try {
        const email = formData.get("email");
        const password = formData.get("password");
        const name = formData.get("name");
        const account_type = formData.get("account-type");
        const { success, data, error } = await signUpUser({
          email,
          password,
          name,
          account_type,
        });

        if (error) return new Error(error);
        else if (data?.session && success) {
          navigate("/dashboard");
          return null;
        } // shown under the form
      } catch (error) {
        console.log("Unexpected Error in SignUp Component");
        return new Error(error.message);
      }
    },
    null,
  );

  return (
    <div className="auth-page">
      <h1 className="auth-brand">Paper Like A Boss</h1>

      <div className="auth-card">
        <form action={signMeUp} aria-label="Sign up form">
          <h2 className="auth-title">Sign up</h2>

          <p className="auth-switch">
            Already have an account? <Link to="/">Sign in</Link>
          </p>

          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            disabled={isPending}
          />

          <label htmlFor="email01" className="auth-label">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email01"
            className="auth-input"
            required
            disabled={isPending}
            aria-invalid={error ? "true" : "false"}
          />

          <label htmlFor="password01" className="auth-label">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password01"
            className="auth-input"
            required
            minLength={6}
            disabled={isPending}
            aria-invalid={error ? "true" : "false"}
          />
          <fieldset>
            <legend>Select your role</legend>
            <label htmlFor="admin">Admin</label>
            <input
              type="radio"
              name="account-type"
              required
              value="admin"
              id="admin"
            />
            <label htmlFor="rep">Sales Rep</label>
            <input type="radio" name="account-type" value="rep" id="rep" />
          </fieldset>
          <button
            type="submit"
            className="auth-button"
            disabled={isPending}
            aria-busy={isPending}
          >
            {isPending ? "Signing up..." : "Sign Up"}
          </button>

          {error && (
            <p className="auth-error" role="alert">
              {error.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default SignUp;
