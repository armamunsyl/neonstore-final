import React, { useEffect, useState } from "react";

const PlayGames = () => {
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
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Launchpad</p>
        <h1 className="text-4xl font-semibold md:text-5xl">Play Games</h1>
        <p className="max-w-2xl text-sm text-[var(--muted)] md:text-base">
          Open verified launch pages and keep your squad informed with trusted install links.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="glass-card animate-pulse p-5">
                <div className="h-5 w-1/3 rounded-full bg-[rgba(255,255,255,0.08)]" />
                <div className="mt-4 h-3 w-4/5 rounded-full bg-[rgba(255,255,255,0.08)]" />
                <div className="mt-3 h-3 w-full rounded-full bg-[rgba(255,255,255,0.08)]" />
                <div className="mt-6 h-10 w-32 rounded-full bg-[rgba(255,255,255,0.08)]" />
              </div>
            ))
          : games.map((game) => (
              <div key={game.id} className="glass-card p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{game.title}</h2>
                  <span className="text-xs text-[var(--muted)]">{game.category}</span>
                </div>
                <p className="mt-3 text-sm text-[var(--muted)]">{game.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                  <span>Rating: {game.ratings}</span>
                  <span>Developer: {game.developer}</span>
                </div>
                <div className="mt-6">
                  <a
                    className="btn-primary"
                    href={game.downloadLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Launch Official Page
                  </a>
                </div>
              </div>
            ))}
      </div>
    </section>
  );
};

export default PlayGames;
