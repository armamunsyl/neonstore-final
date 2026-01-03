import React, { useEffect, useContext, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const { createUser, googleLogin } = useContext(AuthContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const submitregister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photourl = e.target.photourl.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Password must have at least 1 uppercase, 1 lowercase letter and be 6 characters long."
      );
      toast.error(
        "Password must have at least 1 uppercase, 1 lowercase letter and be 6 characters long."
      );
      return;
    }

    createUser(email, password)
      .then((result) => {
        result.user.displayName = name;
        result.user.photoURL = photourl;
        toast.success("Registration Successful!");
        navigate(from, { replace: true });
      })
      .catch(() => {
        setError("Registration failed. Try again.");
        toast.error("Error creating account!");
      });
  };

  const handleGoogleRegister = () => {
    googleLogin()
      .then(() => {
        toast.success("Registered with Google!");
        navigate(from, { replace: true });
      })
      .catch(() => {
        toast.error("Google registration failed!");
      });
  };

  useEffect(() => {
    document.title = "Register";
  }, []);

  return (
    <section className="mx-auto min-h-[80vh] w-full max-w-6xl px-4 pb-16">
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Create account</p>
          <h1 className="text-4xl font-semibold md:text-5xl">Join the NeonBytes network</h1>
          <p className="max-w-xl text-sm text-[var(--muted)] md:text-base">
            Build a verified profile, track trusted releases, and manage your competitive library with confidence.
          </p>
          <div className="glass-card p-6">
            <p className="text-sm text-[var(--muted)]">
              Passwords must include 1 uppercase, 1 lowercase, and be at least 6 characters long.
            </p>
          </div>
        </div>

        <div className="glass-card w-full max-w-md justify-self-center p-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">Register</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Create your secure NeonBytes account in minutes.
            </p>
          </div>

          <form onSubmit={submitregister} className="mt-6 space-y-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Name</label>
              <input
                name="name"
                type="text"
                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Photo URL</label>
              <input
                name="photourl"
                type="text"
                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                placeholder="https://"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Email</label>
              <input
                name="email"
                type="email"
                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                placeholder="you@company.com"
                required
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Password</label>
              <input
                name="password"
                type="password"
                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                placeholder="Create a password"
                required
              />
            </div>
            <ul className="text-left text-xs text-[var(--muted)]">
              <li>• Must have an uppercase letter</li>
              <li>• Must have a lowercase letter</li>
              <li>• Length must be at least 6 characters</li>
            </ul>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button type="submit" className="btn-primary w-full justify-center">
              Register
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
            <span className="h-px w-full bg-[rgba(255,255,255,0.1)]"></span>
            or
            <span className="h-px w-full bg-[rgba(255,255,255,0.1)]"></span>
          </div>

          <button
            onClick={handleGoogleRegister}
            className="btn-secondary w-full justify-center"
          >
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-[var(--muted)]">
            Already have an account?{" "}
            <NavLink
              to="/login"
              state={{ from }}
              className="text-[var(--accent)] transition hover:text-[var(--text)]"
            >
              Login
            </NavLink>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
