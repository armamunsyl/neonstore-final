import React, { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import aveterimg from "../assets/aveter.png";
import logo from "../assets/logo.png";

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);

    const navLinkClass = ({ isActive }) =>
        `px-3 py-2 rounded-full text-sm font-medium transition ${
            isActive
                ? "bg-[rgba(48,209,198,0.15)] text-[var(--accent)]"
                : "text-[var(--muted)] hover:text-[var(--text)] hover:bg-[rgba(255,255,255,0.06)]"
        }`;

    const links = (
        <>
            <NavLink to="/" className={navLinkClass}>
                Home
            </NavLink>
            <NavLink to="/all-games" className={navLinkClass}>
                All Games
            </NavLink>
            {user && (
                <NavLink to="/play-games" className={navLinkClass}>
                    Play Games
                </NavLink>
            )}
            <NavLink to="/news" className={navLinkClass}>
                Esports News
            </NavLink>
            {user && (
                <NavLink to="/myprofile" className={navLinkClass}>
                    My Profile
                </NavLink>
            )}
        </>
    );

    const handleLogout = () => {
        logOut();
    };

    return (
        <header className="fixed top-0 z-50 w-full border-b border-[rgba(255,255,255,0.08)] bg-[rgba(11,15,20,0.9)] backdrop-blur">
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-3 py-2 sm:px-4 sm:py-3">
                <div className="flex items-center gap-3">
                    <div className="dropdown lg:hidden">
                        <div tabIndex={0} role="button" className="btn btn-ghost text-[var(--text)]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </div>
                        <div
                            tabIndex={0}
                            className="dropdown-content mt-3 w-60 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[var(--surface)] p-3 shadow-2xl"
                        >
                            <div className="flex flex-col gap-2">
                                {links}
                                {!user && (
                                    <div className="mt-2 border-t border-[rgba(255,255,255,0.08)] pt-2">
                                        <NavLink to="/login" className={navLinkClass}>
                                            Login
                                        </NavLink>
                                        <NavLink to="/register" className={navLinkClass}>
                                            Create Account
                                        </NavLink>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <NavLink to="/" className="flex items-center gap-2">
                        <img src={logo} alt="NeonBytes Store logo" className="h-8 w-8" />
                        <span className="text-base font-semibold text-[var(--text)] sm:text-lg">
                            NeonBytes Store
                        </span>
                    </NavLink>
                </div>

                <div className="hidden items-center gap-2 lg:flex">{links}</div>

                <div className="flex items-center gap-3">
                    {user ? (
                        <>
                            <div className="dropdown dropdown-end">
                                <div
                                    tabIndex={0}
                                    role="button"
                                    className="flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.08)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)] transition hover:border-[var(--accent)]"
                                >
                                    <img
                                        className="h-8 w-8 rounded-full border border-[rgba(255,255,255,0.12)] object-cover"
                                        src={user.photoURL || aveterimg}
                                        alt="User avatar"
                                    />
                                    <span className="hidden md:inline">{user.displayName || "Player"}</span>
                                </div>
                                <div
                                    tabIndex={0}
                                    className="dropdown-content mt-3 w-48 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[var(--surface)] p-2 shadow-2xl"
                                >
                                    <NavLink to="/myprofile" className="block rounded-xl px-3 py-2 text-sm text-[var(--text)] hover:bg-[rgba(255,255,255,0.06)]">
                                        My Profile
                                    </NavLink>
                                    <NavLink to="/play-games" className="block rounded-xl px-3 py-2 text-sm text-[var(--text)] hover:bg-[rgba(255,255,255,0.06)]">
                                        Play Games
                                    </NavLink>
                                    <button
                                        onClick={handleLogout}
                                        className="mt-2 w-full rounded-xl border border-[rgba(255,255,255,0.08)] px-3 py-2 text-left text-sm text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className="btn-secondary hidden sm:inline-flex">
                                Login
                            </NavLink>
                            <NavLink to="/register" className="btn-primary hidden sm:inline-flex">
                                Create Account
                            </NavLink>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
