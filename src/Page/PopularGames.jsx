import React, { useEffect, useState } from 'react'
import GamrCard from './GamrCard'

const PopularGames = () => {
    const [popularGames, setPopularGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => {
                if (isMounted) {
                    setPopularGames(data);
                    setLoading(false);
                }
            })
            .catch(() => {
                if (isMounted) {
                    setPopularGames([]);
                    setLoading(false);
                }
            });
        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section className="mt-16">
            <div className="mb-8 flex flex-col items-center text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Featured</p>
                <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Popular Games</h2>
                <p className="mt-3 max-w-2xl text-sm text-[var(--muted)] md:text-base">
                    Handpicked titles with top reviews, competitive balance, and standout production value.
                </p>
            </div>
            <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                {loading
                    ? Array.from({ length: 3 }).map((_, index) => (
                          <div key={index} className="glass-card h-full animate-pulse p-4">
                              <div className="h-44 w-full rounded-2xl bg-[rgba(255,255,255,0.08)]" />
                              <div className="mt-5 space-y-3">
                                  <div className="h-4 w-3/4 rounded-full bg-[rgba(255,255,255,0.08)]" />
                                  <div className="h-3 w-1/2 rounded-full bg-[rgba(255,255,255,0.08)]" />
                                  <div className="h-3 w-full rounded-full bg-[rgba(255,255,255,0.08)]" />
                                  <div className="h-10 w-full rounded-full bg-[rgba(255,255,255,0.08)]" />
                              </div>
                          </div>
                      ))
                    : popularGames.map((game) => <GamrCard key={game.id} game={game} />)}
            </div>
        </section>
    )
}

export default PopularGames
