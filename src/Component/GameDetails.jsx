import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";

const GameDetails = () => {
  
  const { id } = useParams();
  const [game, setGame] = useState(null);

  useEffect(() => {
    fetch("/games.json")
      .then((res) => res.json())
      .then((data) => {
        const foundGame = data.find((item) => item.id === id);
        setGame(foundGame);
      });
  }, [id]);
  useEffect(() => {
    if (game) {
      document.title = `${game.title}`;
    } else {
      document.title = "Game Details";
    }
  }, [game]);
  if (!game) {
    return (
      <div className="mx-auto min-h-[70vh] w-full max-w-6xl px-4 py-12">
        <div className="glass-card animate-pulse p-6 md:p-10">
          <div className="h-60 w-full rounded-2xl bg-[rgba(255,255,255,0.08)]" />
          <div className="mt-6 space-y-4">
            <div className="h-6 w-2/3 rounded-full bg-[rgba(255,255,255,0.08)]" />
            <div className="h-4 w-1/2 rounded-full bg-[rgba(255,255,255,0.08)]" />
            <div className="h-4 w-full rounded-full bg-[rgba(255,255,255,0.08)]" />
            <div className="h-4 w-5/6 rounded-full bg-[rgba(255,255,255,0.08)]" />
            <div className="h-10 w-40 rounded-full bg-[rgba(255,255,255,0.08)]" />
          </div>
        </div>
      </div>
    );
  }
  

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="mt-10 flex flex-col gap-4">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Game Details</p>
        <h1 className="text-4xl font-semibold md:text-5xl">{game.title}</h1>
        <p className="max-w-2xl text-sm text-[var(--muted)] md:text-base">
          Verified release data, trusted download links, and competitive metadata in one place.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-card overflow-hidden">
          <div className="relative">
            <img
              src={game.coverPhoto}
              alt={game.title}
              className="h-72 w-full object-cover md:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,10,15,0.9)] via-transparent to-transparent" />
          </div>
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              <span className="rounded-full border border-[rgba(255,255,255,0.12)] px-3 py-1">
                {game.category}
              </span>
              <span className="rounded-full border border-[rgba(255,255,255,0.12)] px-3 py-1">
                Rating {game.ratings}
              </span>
            </div>
            <p className="mt-6 text-sm leading-7 text-[var(--muted)] md:text-base">
              {game.description}
            </p>
          </div>
        </div>

        <aside className="glass-card h-fit p-6 md:p-8">
          <h2 className="text-2xl font-semibold">Launch Details</h2>
          <div className="mt-6 space-y-4 text-sm text-[var(--muted)]">
            <div className="flex items-center justify-between">
              <span>Developer</span>
              <span className="text-[var(--text)]">{game.developer}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Category</span>
              <span className="text-[var(--text)]">{game.category}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Verified Rating</span>
              <span className="text-[var(--accent)]">{game.ratings}</span>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={game.downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center"
            >
              Launch Official Page
            </a>
            <Link
              to="/all-games"
              className="btn-secondary w-full justify-center"
            >
              Back to Catalog
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default GameDetails;
