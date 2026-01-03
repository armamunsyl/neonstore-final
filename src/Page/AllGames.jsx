import React, { useEffect, useState } from "react";
import GamrCard from "./GamrCard";

const AllGames = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch("/games.json")
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setGames(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setGames([]);
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="mt-10 flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Catalog</p>
        <h1 className="text-4xl font-semibold md:text-5xl">All Games</h1>
        <p className="max-w-2xl text-sm text-[var(--muted)] md:text-base">
          Browse verified releases across competitive, open-world, and co-op categories. Every title
          includes curated metadata to help you decide fast.
        </p>
      </div>

      <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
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
          : games.map((game) => <GamrCard key={game.id} game={game} />)}
      </div>
    </section>
  );
};

export default AllGames;
