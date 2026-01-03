import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router";
import slideimg1 from "../assets/slideimg1.png";
import slideimg2 from "../assets/image2.png";
import slideimg3 from "../assets/slideimg3.png";

const Banner = () => {
  const slides = [
    {
      id: 1,
      title: "Play Without Limits",
      description:
        "Discover premium titles, verified studios, and curated launches that keep your library competitive.",
      label: "Next-Gen Gaming Store",
      image: slideimg1,
    },
    {
      id: 2,
      title: "Build Your Elite Library",
      description:
        "From tactical shooters to cinematic open worlds, explore experiences that push performance and narrative.",
      label: "Curated Weekly Drops",
      image: slideimg2,
    },
    {
      id: 3,
      title: "Run the Competitive Stage",
      description:
        "Track esports highlights, follow rising teams, and secure the titles everyone is talking about.",
      label: "Verified Esports Picks",
      image: slideimg3,
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const next = () => setCurrent((current + 1) % slides.length);
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[var(--surface)] shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[current].id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative flex min-h-[62vh] flex-col items-start justify-center px-4 py-10 sm:px-6 md:min-h-[65vh] md:px-12 lg:min-h-[70vh] lg:px-16"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(11,15,20,0.92) 0%, rgba(11,15,20,0.72) 40%, rgba(11,15,20,0.2) 100%), url(${slides[current].image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-xl space-y-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(18,26,36,0.7)] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[var(--accent)] sm:px-4 sm:text-xs sm:tracking-[0.3em]">
              {slides[current].label}
            </span>
            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              {slides[current].title}
            </h2>
            <p className="text-sm leading-7 text-[var(--muted)] sm:text-base">
              {slides[current].description}
            </p>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <NavLink to="/all-games" className="btn-primary w-full sm:w-auto">
                Explore Games
              </NavLink>
              <NavLink to="/myprofile" className="btn-secondary w-full sm:w-auto">
                View Dashboard
              </NavLink>
            </div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[var(--muted)] sm:text-xs">
              <span className="h-px w-8 bg-[rgba(255,255,255,0.2)]"></span>
              Scroll to explore
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,14,20,0.6)] px-3 py-2 text-sm text-[var(--text)] transition hover:border-[var(--accent)] md:inline-flex"
      >
        ❮
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-[rgba(255,255,255,0.15)] bg-[rgba(10,14,20,0.6)] px-3 py-2 text-sm text-[var(--text)] transition hover:border-[var(--accent)] md:inline-flex"
      >
        ❯
      </button>
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 w-2.5 rounded-full transition ${
              current === i ? "bg-[var(--accent)]" : "bg-[rgba(255,255,255,0.2)]"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Banner;
