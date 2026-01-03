import { useEffect, useState } from "react";

const EsportsNews = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/news.json")
      .then((res) => res.json())
      .then((data) => {
        setNews(data);
        setLoading(false);
      })
      .catch(() => {
        setNews([]);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    document.title = "News";
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
          Intelligence Hub
        </p>
        <h1 className="text-4xl font-semibold md:text-5xl">Latest Esports News</h1>
        <p className="max-w-2xl text-sm text-[var(--muted)] md:text-base">
          Verified headlines, roster shifts, and tournament highlights for competitive decision makers.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="glass-card animate-pulse overflow-hidden">
                <div className="h-52 w-full bg-[rgba(255,255,255,0.08)]" />
                <div className="p-6 space-y-3">
                  <div className="h-4 w-3/4 rounded-full bg-[rgba(255,255,255,0.08)]" />
                  <div className="h-3 w-1/3 rounded-full bg-[rgba(255,255,255,0.08)]" />
                  <div className="h-3 w-full rounded-full bg-[rgba(255,255,255,0.08)]" />
                  <div className="h-10 w-32 rounded-full bg-[rgba(255,255,255,0.08)]" />
                </div>
              </div>
            ))
          : news.map((item) => (
              <article
                key={item.id}
                className="glass-card overflow-hidden transition hover:-translate-y-1 hover:border-[var(--accent)]"
              >
                <div className="relative">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-56 w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,10,15,0.85)] via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold">{item.title}</h2>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                    Source: <span className="text-[var(--text)]">{item.source.split("/")[2]}</span>
                  </p>
                  <p className="mt-4 text-sm text-[var(--muted)]">{item.description}</p>
                  <div className="mt-6">
                    <a
                      href={item.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full justify-center md:w-auto"
                    >
                      View Details
                    </a>
                  </div>
                </div>
              </article>
            ))}
        {!loading && news.length === 0 && (
          <div className="glass-card col-span-full p-8 text-center text-sm text-[var(--muted)]">
            No esports updates are available right now. Please check back soon.
          </div>
        )}
      </div>
    </section>
  );
};

export default EsportsNews;
