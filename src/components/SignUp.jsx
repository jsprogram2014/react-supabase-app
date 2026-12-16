import { useActionState } from "react";
import { Link, useNavigate } from "react-router-dom";
import supabaseClient from "../supabase-client";
import "../css/signup.css";

// this is working now

const SignUp = () => {
  const navigate = useNavigate();

  const [error, signMeUp, isPending] = useActionState(
    async (prevState, formData) => {
      const { data, error } = await supabaseClient.auth.signUp({
        email: formData.get("email"), // matches name="email"
        password: formData.get("password"), // matches name="password"
      });

      if (error) return new Error(error.message); // shown under the form

      navigate("/dashboard");
      return null;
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
