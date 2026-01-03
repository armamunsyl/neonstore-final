import React, { useEffect } from 'react'
import { NavLink } from 'react-router'
import Banner from '../Page/Banner'
import PopularGames from '../Page/PopularGames'
import Newslatter from '../Page/Newslatter'

const Home = () => {
    useEffect(() => {
        document.title = "Home";
    }, []);
    return (
        <div className='mx-auto w-full max-w-6xl px-4 pb-16'>
            <Banner></Banner>
            <PopularGames></PopularGames>

            <section className="mt-16">
                <div className="mb-8 flex flex-col items-center text-center">
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Browse</p>
                    <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Categories</h2>
                    <p className="mt-3 max-w-2xl text-sm text-[var(--muted)] md:text-base">
                        Navigate by competitive focus, narrative depth, or co-op intensity with curated genres.
                    </p>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {[
                        { title: "Tactical Shooters", detail: "Precision combat, ranked ladders, and esports-ready balance." },
                        { title: "Open World", detail: "Expansive maps, cinematic stories, and emergent gameplay." },
                        { title: "Co-op Adventures", detail: "Squad-first titles designed for teamwork and progression." },
                        { title: "Indie Spotlight", detail: "Handpicked studios delivering bold mechanics and art direction." },
                    ].map((item) => (
                        <div key={item.title} className="glass-card p-5">
                            <h3 className="text-lg font-semibold">{item.title}</h3>
                            <p className="mt-3 text-sm text-[var(--muted)]">{item.detail}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="glass-card p-8">
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Highlights</p>
                    <h2 className="mt-3 text-3xl font-semibold">Why recruiters trust NeonBytes</h2>
                    <p className="mt-4 text-sm text-[var(--muted)] md:text-base">
                        A premium, career-safe marketplace that values curated quality, clear metadata, and responsible
                        community moderation.
                    </p>
                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        {[
                            { title: "Verified Studios", detail: "Every release is vetted for legitimacy and performance." },
                            { title: "Transparent Ratings", detail: "Weighted scores based on verified play sessions." },
                            { title: "Smart Discovery", detail: "Personalized feeds shaped by real gameplay history." },
                            { title: "Secure Checkout", detail: "Trusted payment rails and encrypted delivery links." },
                        ].map((feature) => (
                            <div key={feature.title} className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(8,12,18,0.7)] p-4">
                                <h3 className="text-sm font-semibold">{feature.title}</h3>
                                <p className="mt-2 text-xs text-[var(--muted)]">{feature.detail}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="glass-card p-8">
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Impact</p>
                    <h2 className="mt-3 text-3xl font-semibold">Numbers that matter</h2>
                    <div className="mt-6 grid gap-4">
                        {[
                            { stat: "120+", label: "Studios actively launching on NeonBytes" },
                            { stat: "4.8/5", label: "Average verified rating across the catalog" },
                            { stat: "24h", label: "Median response time for support tickets" },
                            { stat: "98%", label: "Successful delivery rate for premium titles" },
                        ].map((item) => (
                            <div key={item.stat} className="flex items-center justify-between rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(8,12,18,0.7)] px-4 py-3">
                                <span className="text-2xl font-semibold text-[var(--accent)]">{item.stat}</span>
                                <span className="text-xs text-[var(--muted)]">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mt-16">
                <div className="mb-8 flex flex-col items-center text-center">
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Testimonials</p>
                    <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Trusted by dedicated players</h2>
                    <p className="mt-3 max-w-2xl text-sm text-[var(--muted)] md:text-base">
                        Verified feedback from teams and solo players who rely on NeonBytes for competitive prep.
                    </p>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {[
                        {
                            name: "Raihan Noor",
                            role: "Esports Analyst",
                            quote: "NeonBytes keeps our scouting list current. Ratings reflect real gameplay, not hype.",
                        },
                        {
                            name: "Sabrina Alim",
                            role: "Community Manager",
                            quote: "The catalog is curated and safe to share with sponsors and recruitment partners.",
                        },
                        {
                            name: "Kamal Hossain",
                            role: "Team Captain",
                            quote: "We use NeonBytes for quick patch intelligence and confident purchase decisions.",
                        },
                    ].map((review) => (
                        <div key={review.name} className="glass-card p-6">
                            <p className="text-sm text-[var(--muted)]">“{review.quote}”</p>
                            <div className="mt-6 text-sm font-semibold">{review.name}</div>
                            <div className="text-xs text-[var(--muted)]">{review.role}</div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-16">
                <div className="glass-card flex flex-col items-center gap-6 px-6 py-12 text-center md:px-12">
                    <h2 className="text-3xl font-semibold md:text-4xl">Ready for your next advantage?</h2>
                    <p className="max-w-2xl text-sm text-[var(--muted)] md:text-base">
                        Join a premium marketplace built for players who care about performance, curation, and trusted releases.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <NavLink className="btn-primary" to="/all-games">Start Exploring</NavLink>
                        <NavLink className="btn-secondary" to="/register">Create Account</NavLink>
                    </div>
                </div>
            </section>

            <Newslatter></Newslatter>
        </div>
    )
}

export default Home
