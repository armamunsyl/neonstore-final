import React from 'react'

const Newslatter = () => {
    const handleSubmit = (event) => {
        event.preventDefault();
    };

    return (
        <section className="mt-16">
            <div className="glass-card mx-auto max-w-4xl px-6 py-12 text-center md:px-12">
                <h2 className="text-3xl font-semibold md:text-4xl">
                    Stay Updated with New Releases
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm text-[var(--muted)] md:text-base">
                    Get verified launch alerts, competitive patch notes, and curated drops delivered to your inbox.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
                >
                    <input
                        type="email"
                        placeholder="Enter your work email"
                        name="email"
                        className="w-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(8,12,18,0.8)] px-5 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none sm:w-80"
                        required
                    />
                    <button
                        type="submit"
                        className="btn-primary w-full sm:w-auto"
                    >
                        Subscribe
                    </button>
                </form>

                <p className="mt-4 text-xs text-[var(--muted)]">
                    We respect your privacy. Unsubscribe anytime.
                </p>
            </div>
        </section>
    )
}

export default Newslatter
