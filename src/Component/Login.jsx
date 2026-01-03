import React, { useEffect, useContext, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
    const { loginUser, googleLogin } = useContext(AuthContext);
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const submithandle = (e) => {
        e.preventDefault();
        const password = e.target.password.value;

        loginUser(email, password)
            .then(() => {
                toast.success("Login Successful!");
                navigate(from, { replace: true });
            })
            .catch(() => {
                setError("Invalid email or password!");
                toast.error("Login Failed! Please check credentials.");
            });
    };

    const handleGoogleLogin = () => {
        googleLogin()
            .then(() => {
                toast.success("Logged in with Google!");
                navigate(from, { replace: true });
            })
            .catch(() => {
                toast.error("Google Login Failed!");
            });
    };

    useEffect(() => {
        document.title = "Login";
    }, []);

    return (
        <section className="mx-auto min-h-[80vh] w-full max-w-6xl px-4 pb-16">
            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
                <div className="space-y-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Welcome back</p>
                    <h1 className="text-4xl font-semibold md:text-5xl">Access your NeonBytes dashboard</h1>
                    <p className="max-w-xl text-sm text-[var(--muted)] md:text-base">
                        Sign in to manage your library, follow verified releases, and keep your profile aligned with teams and recruiters.
                    </p>
                    <div className="glass-card p-6">
                        <p className="text-sm text-[var(--muted)]">
                            Secure login with encrypted sessions. We never share your credentials.
                        </p>
                    </div>
                </div>

                <div className="glass-card w-full max-w-md justify-self-center p-8">
                    <div className="text-center">
                        <h2 className="text-2xl font-semibold">Sign in</h2>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Use your verified account to continue.
                        </p>
                    </div>

                    <form onSubmit={submithandle} className="mt-6 space-y-4">
                        <div>
                            <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Email</label>
                            <input
                                name="email"
                                type="email"
                                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Password</label>
                            <input
                                name="password"
                                type="password"
                                className="mt-2 w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                        {error && <p className="text-sm text-red-400">{error}</p>}
                        <div className="flex items-center justify-between text-sm">
                            <NavLink
                                to="/forgotpass"
                                state={{ email }}
                                className="text-[var(--muted)] transition hover:text-[var(--accent)]"
                            >
                                Forgot password?
                            </NavLink>
                        </div>
                        <button type="submit" className="btn-primary w-full justify-center">
                            Login
                        </button>
                    </form>

                    <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
                        <span className="h-px w-full bg-[rgba(255,255,255,0.1)]"></span>
                        or
                        <span className="h-px w-full bg-[rgba(255,255,255,0.1)]"></span>
                    </div>

                    <button
                        onClick={handleGoogleLogin}
                        className="btn-secondary w-full justify-center"
                    >
                        Continue with Google
                    </button>

                    <p className="mt-6 text-center text-sm text-[var(--muted)]">
                        Don’t have an account?{" "}
                        <NavLink
                            to="/register"
                            className="text-[var(--accent)] transition hover:text-[var(--text)]"
                        >
                            Register
                        </NavLink>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Login;
