"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import vpData from "@/data/videoProduction.json";
import "@/styles/video-production.css";

interface VideoCard {
  color: string;
  format: string[];
  industry: string[];
  video: string;
  preview: string;
  poster: string;
  tag: string;
  title: string;
}

const FORMATS = [
  { value: "long", label: "Long" },
  { value: "short", label: "Short" },
];

const INDUSTRIES = [
  { value: "b2b-tech-platforms", label: "B2B Tech Platforms" },
  { value: "education", label: "Education" },
  { value: "events", label: "Events" },
  { value: "fmcg", label: "FMCG" },
  { value: "healthcare", label: "Healthcare" },
  { value: "hospitality", label: "Hospitality" },
  { value: "industrial", label: "Industrial" },
  { value: "lifestyle", label: "Lifestyle" },
  { value: "personal-brands", label: "Personal Brands" },
  { value: "real-estate", label: "Real Estate" },
  { value: "spiritual", label: "Spiritual" },
  { value: "sports", label: "Sports" },
];

const PER_PAGE = 25;

function pickShowcase(videos: VideoCard[]) {
  const pool = [...videos].sort((a, b) => {
    const aShort = a.format.includes("short") ? 1 : 0;
    const bShort = b.format.includes("short") ? 1 : 0;
    return bShort - aShort;
  });

  const used = new Set<number>();
  const norm = (x: string) => x.toLowerCase().replace(/&/g, " ").replace(/\s+/g, " ").trim();

  const take = (match?: string): VideoCard | undefined => {
    const m = match ? norm(match) : "";
    let idx = pool.findIndex(
      (v, i) => !used.has(i) && (!m || norm(v.title).includes(m))
    );
    if (idx < 0 && !m) {
      idx = pool.findIndex((_, i) => !used.has(i));
    }
    if (idx >= 0) {
      used.add(idx);
      return pool[idx];
    }
    return undefined;
  };

  const s1 = [take(vpData.cfg.s1_c) || take(), take(vpData.cfg.s1_c) || take()].filter(
    Boolean
  ) as VideoCard[];
  const s2 = [take(vpData.cfg.s2_c) || take(), take(vpData.cfg.s2_c) || take()].filter(
    Boolean
  ) as VideoCard[];
  const top: VideoCard[] = [];
  for (let i = 0; i < 8; i++) {
    const t = take();
    if (t) top.push(t);
  }
  const bot: VideoCard[] = [];
  for (let i = 0; i < 4; i++) {
    const t = take();
    if (t) bot.push(t);
  }
  return { top, s1, s2, bot };
}

function VideoTile({ item, variant }: { item: VideoCard; variant: "showcase" | "grid" }) {
  const tileRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const isFullRef = useRef(false);
  const [nearViewport, setNearViewport] = useState(false);

  // Lazy-attach video src only after initial page load AND when the tile approaches the viewport
  useEffect(() => {
    const el = variant === "showcase" ? tileRef.current : articleRef.current;
    if (!el) return;

    let inView = false;
    let pageLoaded = document.readyState === "complete";
    const tryEnable = () => {
      if (inView && pageLoaded) setNearViewport(true);
    };
    const onLoad = () => {
      pageLoaded = true;
      tryEnable();
    };
    if (!pageLoaded) window.addEventListener("load", onLoad, { once: true });

    if (!("IntersectionObserver" in window)) {
      inView = true;
      tryEnable();
      return () => window.removeEventListener("load", onLoad);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          inView = true;
          tryEnable();
          io.disconnect();
        }
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("load", onLoad);
    };
  }, [variant]);

  const openFull = () => {
    setNearViewport(true);
    const v = vidRef.current;
    if (!v) return;
    isFullRef.current = true;
    v.muted = false;
    v.controls = true;
    try {
      v.currentTime = 0;
    } catch {}
    v.play().catch(() => {});
    try {
      if (v.requestFullscreen) {
        v.requestFullscreen().catch(() => {});
      } else if ((v as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen) {
        (v as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
      }
    } catch {}
  };

  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement && isFullRef.current && vidRef.current) {
        isFullRef.current = false;
        vidRef.current.muted = true;
        vidRef.current.controls = false;
        vidRef.current.pause();
      }
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const handleEnter = () => {
    if (!nearViewport) setNearViewport(true);
    if (vidRef.current && !isFullRef.current) {
      vidRef.current.play().catch(() => {});
    }
  };
  const handleLeave = () => {
    if (vidRef.current && !isFullRef.current) {
      vidRef.current.pause();
    }
  };

  if (variant === "showcase") {
    return (
      <div
        ref={tileRef}
        className="gmh-vs__t"
        role="button"
        tabIndex={0}
        style={{ ["--cat" as string]: item.color }}
        aria-label={`Play video: ${item.title}`}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={openFull}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openFull();
          }
        }}
      >
        <video
          ref={vidRef}
          muted
          loop
          playsInline
          preload={nearViewport ? "metadata" : "none"}
          src={nearViewport ? `${item.video}#t=0.1` : undefined}
        />
        <span className="gmh-vs__fs" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </span>
        <div className="gmh-vs__m">
          <span>{item.tag}</span>
          <b>{item.title}</b>
        </div>
      </div>
    );
  }

  return (
    <article
      ref={articleRef}
      className="gmh-vx__card"
      tabIndex={0}
      role="button"
      style={{ ["--cat" as string]: item.color }}
      aria-label={`Play video: ${item.title}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={openFull}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFull();
        }
      }}
    >
      <div className="gmh-vx__media">
        <video
          ref={vidRef}
          muted
          loop
          playsInline
          preload={nearViewport ? "metadata" : "none"}
          src={nearViewport ? `${item.video}#t=0.1` : undefined}
        />
      </div>
      <div className="gmh-vx__shade" />
      <div className="gmh-vx__glow" />
      <div className="gmh-vx__info">
        <div>
          <span className="gmh-vx__tag">{item.tag}</span>
          <h3 className="gmh-vx__name">{item.title}</h3>
        </div>
      </div>
      <span className="gmh-vx__play" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M7 4.5v15l13-7.5z" />
        </svg>
      </span>
    </article>
  );
}

export default function VideoProductionPage() {
  const videos = vpData.videos as VideoCard[];
  const [format, setFormat] = useState("");
  const [industry, setIndustry] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(1);

  const showcase = useMemo(() => pickShowcase(videos), [videos]);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const params = new URLSearchParams(hash);
    const f = params.get("format") || "";
    const ind = params.get("industry") || "";
    if (f || ind) {
      setFormat(f);
      setIndustry(ind);
      setShowAll(true);
    }
  }, []);

  const filtered = useMemo(() => {
    return videos.filter((v) => {
      const okF = !format || v.format.includes(format);
      const okI = !industry || v.industry.includes(industry);
      return okF && okI;
    });
  }, [videos, format, industry]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const activeCount = (format ? 1 : 0) + (industry ? 1 : 0);

  const headingText = useMemo(() => {
    const parts = [
      INDUSTRIES.find((i) => i.value === industry)?.label,
      FORMATS.find((f) => f.value === format)?.label,
    ].filter(Boolean);
    return parts.length ? parts.join(" · ") : "Video production that makes brands move";
  }, [industry, format]);

  return (
    <section className="gmh-vx" aria-label="Video production">
      <div className="gmh-vx__grain" aria-hidden="true" />
      <div className="gmh-vx__inner">
        <div className="gmh-vx__head">
          <h1 className="gmh-vx__title">{headingText}</h1>

          <div className="gmh-vx__filterbar">
            <button
              className="gmh-vx__fbtn"
              type="button"
              aria-expanded={panelOpen}
              aria-controls="gmh-vx-panel"
              onClick={() => {
                setPanelOpen((o) => !o);
                if (!showAll) setShowAll(true);
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              Filter{" "}
              <span className={`gmh-vx__fcount${activeCount > 0 ? " on" : ""}`}>
                {activeCount}
              </span>
            </button>

            <div
              className={`gmh-vx__panel${panelOpen ? " is-open" : ""}`}
              id="gmh-vx-panel"
              role="dialog"
              aria-label="Filter videos"
            >
              <div className="gmh-vx__group">
                <span className="gmh-vx__label">Format</span>
                <div className="gmh-vx__chips">
                  {FORMATS.map((f) => (
                    <button
                      key={f.value}
                      type="button"
                      className={`gmh-vx__chip${format === f.value ? " is-active" : ""}`}
                      onClick={() => {
                        setFormat((prev) => (prev === f.value ? "" : f.value));
                        setShowAll(true);
                        setPage(1);
                        setPanelOpen(false);
                      }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="gmh-vx__group">
                <span className="gmh-vx__label">Industry</span>
                <div className="gmh-vx__chips">
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind.value}
                      type="button"
                      className={`gmh-vx__chip${industry === ind.value ? " is-active" : ""}`}
                      onClick={() => {
                        setIndustry((prev) => (prev === ind.value ? "" : ind.value));
                        setShowAll(true);
                        setPage(1);
                        setPanelOpen(false);
                      }}
                    >
                      {ind.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="gmh-vx__pfoot">
                <button
                  className="gmh-vx__reset"
                  type="button"
                  onClick={() => {
                    setFormat("");
                    setIndustry("");
                    setPage(1);
                    setPanelOpen(false);
                  }}
                >
                  Clear ×
                </button>
              </div>
            </div>
          </div>
        </div>

        {!showAll ? (
          <div className="gmh-vs" aria-label="Featured videos">
            <div className="gmh-vs__g">
              {showcase.top.map((item, idx) => (
                <VideoTile key={`top-${idx}-${item.video}`} item={item} variant="showcase" />
              ))}
            </div>

            <div className="gmh-vs__s gmh-vs__s1">
              {showcase.s1.map((item, idx) => (
                <VideoTile key={`s1-${idx}-${item.video}`} item={item} variant="showcase" />
              ))}
              <div className="gmh-vs__txt">
                <span
                  className="gmh-vs__eye"
                  style={{ ["--cat" as string]: showcase.s1[0]?.color || "#f48344" }}
                >
                  <i />
                  {showcase.s1[0]?.title || "D&C Developers"}
                </span>
                <h2>{vpData.cfg.s1_t}</h2>
                <p>{vpData.cfg.s1_d}</p>
              </div>
            </div>

            <div className="gmh-vs__s gmh-vs__s2">
              {showcase.s2[0] && <VideoTile item={showcase.s2[0]} variant="showcase" />}
              <div className="gmh-vs__txt">
                <span
                  className="gmh-vs__eye"
                  style={{ ["--cat" as string]: showcase.s2[0]?.color || "#ae4e9d" }}
                >
                  <i />
                  {showcase.s2[0]?.title || "The H.B. Kapadia New High School"}
                </span>
                <h2>{vpData.cfg.s2_t}</h2>
                <p>{vpData.cfg.s2_d}</p>
              </div>
              {showcase.s2[1] && <VideoTile item={showcase.s2[1]} variant="showcase" />}
            </div>

            <div className="gmh-vs__g">
              {showcase.bot.map((item, idx) => (
                <VideoTile key={`bot-${idx}-${item.video}`} item={item} variant="showcase" />
              ))}
            </div>

            <div className="gmh-vs__more">
              <button
                type="button"
                className="gmh-vs__btn"
                onClick={() => {
                  setShowAll(true);
                  setPanelOpen(true);
                }}
              >
                {vpData.cfg.btn} <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="gmh-vx__results" aria-live="polite">
            {paged.length === 0 ? (
              <p className="gmh-vx__empty">No videos match the selected filters.</p>
            ) : (
              <div className="gmh-vx__grid">
                {paged.map((item, idx) => (
                  <VideoTile key={`grid-${idx}-${item.video}`} item={item} variant="grid" />
                ))}

                {totalPages > 1 && (
                  <nav className="gmh-vx__pager" aria-label="Video pages">
                    <button
                      type="button"
                      className="gmh-vx__pg"
                      disabled={page === 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                    >
                      ‹
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`gmh-vx__pg${n === page ? " is-on" : ""}`}
                        onClick={() => {
                          setPage(n);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="gmh-vx__pg"
                      disabled={page === totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      aria-label="Next page"
                    >
                      ›
                    </button>
                  </nav>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
