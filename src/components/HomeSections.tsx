"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HOME_VIDEOS, HomeVideoItem } from "@/data/homeVideos";

const COLORS: Record<string, string> = {
  "Real Estate": "#f48344",
  Education: "#ae4e9d",
};

function pickInitialVideos(): HomeVideoItem[] {
  const list = [...HOME_VIDEOS];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  const grouped: Record<string, HomeVideoItem[]> = {};
  list.forEach((it) => {
    const key = it.i.split(" · ")[0];
    (grouped[key] = grouped[key] || []).push(it);
  });
  const keys = Object.keys(grouped);
  const mixed: HomeVideoItem[] = [];
  while (keys.some((k) => grouped[k].length > 0)) {
    keys.forEach((k) => {
      const next = grouped[k].shift();
      if (next) mixed.push(next);
    });
  }
  const chosen: HomeVideoItem[] = [];
  for (const it of mixed) {
    if (!it.o) continue;
    const ind = it.i.split(" · ")[0];
    if (chosen.some((g) => g.t.toLowerCase() === it.t.toLowerCase() || g.i.split(" · ")[0] === ind)) {
      continue;
    }
    chosen.push(it);
    if (chosen.length >= 2) break;
  }
  return chosen;
}

export default function HomeSections() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoGridRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const fullFlags = useRef<boolean[]>([false, false]);
  const [selectedVideos, setSelectedVideos] = useState<HomeVideoItem[] | null>(null);
  const [videosNearViewport, setVideosNearViewport] = useState(false);

  // Pick randomized pair once on client mount (avoids double-fetching SSR videos then discarding them)
  useEffect(() => {
    setSelectedVideos(pickInitialVideos());
  }, []);

  // Only start fetching video metadata after initial page load AND when Our Work enters viewport
  useEffect(() => {
    const grid = videoGridRef.current;
    if (!grid) return;

    let inView = false;
    let pageLoaded = document.readyState === "complete";

    const tryEnable = () => {
      if (inView && pageLoaded) {
        setVideosNearViewport(true);
      }
    };

    const onLoad = () => {
      pageLoaded = true;
      tryEnable();
    };
    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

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
      { rootMargin: "0px 0px" }
    );
    io.observe(grid);
    return () => {
      io.disconnect();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  // Scrollbar width + lineUp with header logo & last nav link
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sbw = () => {
      document.documentElement.style.setProperty(
        "--gmh-sbw",
        `${window.innerWidth - document.documentElement.clientWidth}px`
      );
    };

    const lineUp = () => {
      root.classList.remove("is-lined");
      root.style.removeProperty("--L");
      root.style.removeProperty("--W");
      const hd = document.querySelector("header");
      if (!hd) return;
      const logo = hd.querySelector(".gmh-header__logo img");
      if (!logo) return;
      const L = logo.getBoundingClientRect().left;
      let R = 0;
      hd.querySelectorAll("nav a").forEach((a) => {
        const r = a.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.right > R) R = r.right;
      });
      if (!R || R - L < window.innerWidth * 0.4) {
        const t = hd.querySelector(".gmh-nav__burger");
        const tr = t?.getBoundingClientRect();
        R = tr && tr.width > 0 ? tr.right : window.innerWidth - L;
      }
      const p = root.getBoundingClientRect();
      if (L < 0 || R <= L + 200) return;
      root.style.setProperty("--L", `${L - p.left}px`);
      root.style.setProperty("--W", `${R - L}px`);
      root.classList.add("is-lined");
    };

    sbw();
    lineUp();
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      sbw();
      clearTimeout(timer);
      timer = setTimeout(lineUp, 150);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("load", lineUp);

    const rvEls = root.querySelectorAll("[data-rv]");
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px" }
      );
      rvEls.forEach((el) => io?.observe(el));
    } else {
      rvEls.forEach((el) => el.classList.add("is-in"));
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", lineUp);
      io?.disconnect();
    };
  }, [selectedVideos]);

  // Video play on visibility + fullscreen exit handler
  useEffect(() => {
    if (!videosNearViewport || !selectedVideos) return;
    const videos = videoRefs.current.filter(Boolean) as HTMLVideoElement[];
    if (!videos.length) return;

    let visIo: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      visIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const vid = e.target as HTMLVideoElement;
            const idx = videoRefs.current.indexOf(vid);
            if (idx === -1 || fullFlags.current[idx]) return;
            if (e.isIntersecting) {
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          });
        },
        { threshold: 0.4 }
      );
      videos.forEach((v) => visIo?.observe(v));
    }

    const onFsChange = () => {
      if (!document.fullscreenElement) {
        videoRefs.current.forEach((v, idx) => {
          if (v && fullFlags.current[idx]) {
            fullFlags.current[idx] = false;
            v.muted = true;
            v.controls = false;
            v.play().catch(() => {});
          }
        });
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);

    return () => {
      visIo?.disconnect();
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("webkitfullscreenchange", onFsChange);
    };
  }, [videosNearViewport, selectedVideos]);

  const goFull = (idx: number) => {
    const v = videoRefs.current[idx];
    if (!v || fullFlags.current[idx]) return;
    fullFlags.current[idx] = true;
    v.muted = false;
    v.controls = true;
    v.currentTime = 0;
    v.play().catch(() => {});
    try {
      if (v.requestFullscreen) {
        v.requestFullscreen().catch(() => {});
      } else if ((v as HTMLVideoElement & { webkitRequestFullscreen?: () => void }).webkitRequestFullscreen) {
        (v as HTMLVideoElement & { webkitRequestFullscreen: () => void }).webkitRequestFullscreen();
      } else if ((v as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen) {
        (v as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
      }
    } catch {}
  };

  const itemsToRender = selectedVideos ?? [HOME_VIDEOS[0], HOME_VIDEOS[1]];

  return (
    <div ref={rootRef} className="gmh-hm">
      {/* 1. OUR WORK */}
      <section className="gmh-hm__sec" aria-labelledby="gmh-hm-work">
        <div className="gmh-hm__wrap">
          <div className="gmh-hm__head is-c" data-rv>
            <h2 id="gmh-hm-work">Our Work</h2>
          </div>

          <div ref={videoGridRef} className="gmh-hm__vg">
            {itemsToRender.map((item, idx) => {
              const ind = item.i.split(" · ")[0];
              const color = COLORS[ind] || "#ae4e9d";
              const readyToLoad = videosNearViewport && selectedVideos !== null;
              return (
                <div
                  key={`${idx}-${item.u}`}
                  className="gmh-hm__vi gmh-hm__slot"
                  data-rv
                  style={{ ["--c" as string]: color }}
                >
                  <div
                    className="gmh-hm__card"
                    role="button"
                    tabIndex={0}
                    aria-label={`Play video full screen: ${item.t}`}
                    onClick={() => goFull(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        goFull(idx);
                      }
                    }}
                  >
                    {!readyToLoad ? (
                      <div className="gmh-hm__ph" />
                    ) : (
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        poster={item.p || undefined}
                        src={`${item.u}#t=0.1`}
                      />
                    )}
                    <span className="gmh-hm__fs" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                      </svg>
                    </span>
                  </div>
                  <div className="gmh-hm__vcap">
                    <b>{item.t}</b>
                    <span>
                      <i />
                      {ind}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="gmh-hm__cta" data-rv>
            <Link className="gmh-hm__btn" href="/video-production">
              Explore <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. BRANDING WORK */}
      <section className="gmh-hm__sec" aria-labelledby="gmh-hm-brand">
        <div className="gmh-hm__wrap">
          <h2 id="gmh-hm-brand" className="gmh-hm__sr">
            Branding work
          </h2>
          <div className="gmh-hm__bg">
            <Link className="gmh-hm__bc" href="/the-red-balloons-mystery-campaign" data-rv>
              <div className="gmh-hm__bimg">
                <img
                  src="/images/red-balloon-cover.jpg"
                  alt="The Red Balloon Mystery Campaign"
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="gmh-hm__bt">
                <b>The Red Balloon Mystery Campaign</b>
                <i aria-hidden="true">→</i>
              </div>
            </Link>

            <Link className="gmh-hm__bc" href="/dear-body" data-rv>
              <div className="gmh-hm__bimg">
                <img
                  src="/images/dear-body-cover.jpg"
                  alt="Dear Body"
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="gmh-hm__bt">
                <b>Dear Body</b>
                <i aria-hidden="true">→</i>
              </div>
            </Link>
          </div>

          <div className="gmh-hm__cta" data-rv>
            <Link className="gmh-hm__btn" href="/branding">
              Explore <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. INTRO / START A PROJECT */}
      <section className="gmh-hm__sec">
        <div className="gmh-hm__wrap gmh-hm__intro" data-rv>
          <p>
            Ahmedabad&apos;s creative and growth studio — branding, video production, campaigns and digital marketing that make brands move.
          </p>
          <Link className="gmh-hm__btn" href="/contact">
            Start a project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* 4. BUSINESSES WE'VE WORKED WITH */}
      <section className="gmh-hm__sec" aria-labelledby="gmh-hm-logos">
        <div className="gmh-hm__wrap">
          <div className="gmh-hm__head is-c" data-rv>
            <h2 id="gmh-hm-logos">Businesses we&apos;ve worked with</h2>
          </div>
          <div className="gmh-hm__logos" data-rv>
            <img
              src="/images/client-logos-grid.jpg"
              alt="Businesses Gradient Media House has worked with — True Value, D&C Developers, Tender 247, Khushburat, HBK, Storython, Uniloy, Vedant and more"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
