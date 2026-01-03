import React from 'react'
import { NavLink } from 'react-router'
import logo from "../assets/logo1.png";

const Footer = () => {
    return (
        <footer className="border-t border-[rgba(255,255,255,0.08)] bg-[rgba(6,10,15,0.9)]">
            <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
                <aside className="space-y-4">
                    <div className="flex items-center gap-3">
                        <img src={logo} alt="NeonBytes Store" className="h-9 w-9" />
                        <span className="text-lg font-semibold">NeonBytes Store</span>
                    </div>
                    <p className="text-sm text-[var(--muted)]">
                        Premium discovery for standout games. Curated picks, verified studios, and a
                        trusted marketplace built for serious players.
                    </p>
                </aside>
                <nav className="space-y-3 text-sm">
                    <h6 className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Explore</h6>
                    <div className="flex flex-col gap-2">
                        <NavLink className="hover:text-[var(--accent)] transition" to="/">
                            Home
                        </NavLink>
                        <NavLink className="hover:text-[var(--accent)] transition" to="/all-games">
                            All Games
                        </NavLink>
                        <NavLink className="hover:text-[var(--accent)] transition" to="/news">
                            Esports News
                        </NavLink>
                        <NavLink className="hover:text-[var(--accent)] transition" to="/myprofile">
                            My Profile
                        </NavLink>
                    </div>
                </nav>
                <nav className="space-y-3 text-sm">
                    <h6 className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Social</h6>
                    <div className="flex gap-4">
                        <a
                            className="rounded-full border border-[rgba(255,255,255,0.08)] p-2 transition hover:border-[var(--accent)]"
                            href="https://x.com/armamunsyl"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="NeonBytes on X"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="fill-current">
                                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                            </svg>
                        </a>
                        <a
                            className="rounded-full border border-[rgba(255,255,255,0.08)] p-2 transition hover:border-[var(--accent)]"
                            href="https://www.youtube.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="NeonBytes on YouTube"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="fill-current">
                                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                            </svg>
                        </a>
                        <a
                            className="rounded-full border border-[rgba(255,255,255,0.08)] p-2 transition hover:border-[var(--accent)]"
                            href="https://www.facebook.com/armamunsyl"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="NeonBytes on Facebook"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="fill-current">
                                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                            </svg>
                        </a>
                    </div>
                </nav>
            </div>
            <div className="border-t border-[rgba(255,255,255,0.08)]">
                <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-[var(--muted)] md:flex-row md:items-center md:justify-between">
                    <span>© 2024 NeonBytes LTD. All rights reserved.</span>
                    <span>Curated releases, verified studios, secure checkout.</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer
