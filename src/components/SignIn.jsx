import { useActionState } from "react";
import "../css/signin.css";
import supabaseClient from "../supabase-client";
import { Link } from "react-router-dom";

async function SignThem({ email, password }) {
  try {
    const {
      data: { session },
      error,
    } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
      throw error;
      return "not successfull";
    }
    return "successfull";
  } catch (error) {
    console.log(error);
  }
}

function SignIn() {
  const [data, submitAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await SignThem({
        email: formData.get("email"),
        password: formData.get("password"),
      });
      console.log(result + "in the SignIn function");
    },
    "",
  );

  return (
    <>
      <h1 className="landing-header">Paper Like A Boss</h1>

      <div className="sign-form-container">
        {/* action={submitAction} replaces onSubmit + e.preventDefault() */}
        <form action={submitAction}>
          <h2 className="form-title">Sign in</h2>

          <p>
            Don't have an account yet?{" "}
            <Link className="form-link" to="/signup">
              Sign up
            </Link>
          </p>

          <label htmlFor="email">Email</label>
          <input
            className="form-input"
            type="email"
            id="email"
            name="email" // formData.get('email') reads this
            required
            disabled={isPending}
          />

          <label htmlFor="password">Password</label>
          <input
            className="form-input"
            type="password"
            id="password"
            name="password"
            required
            disabled={isPending}
          />

          <button type="submit" className="form-button" disabled={isPending}>
            {isPending ? "Signing in…" : "Sign In"}
          </button>

          {/* role="alert" makes screen readers read the error out */}
          {/* {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )} */}
        </form>
      </div>
    </>
  );
}

export default SignIn;
