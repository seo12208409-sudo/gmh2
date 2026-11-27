"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const GMH_SERVICES = [
  { color: "#f48344", service: "Branding", url: "/branding" },
  { color: "#e31e26", service: "Campaign", url: "/branding?gm_service[]=campaign" },
  { color: "#6e2576", service: "Event Design", url: "/branding?gm_service[]=event-design" },
  { color: "#ae4e9d", service: "Logo", url: "/branding?gm_service[]=logo" },
  { color: "#f9d84b", service: "Packaging", url: "/branding?gm_service[]=packaging" },
  { color: "#f2673d", service: "Presentation", url: "/branding?gm_service[]=presentation" },
  { color: "#f48344", service: "Publication", url: "/branding?gm_service[]=publication" },
  { color: "#e31e26", service: "Social Media Growth", url: "/branding?gm_service[]=socialmedia-growth" },
  { color: "#6e2576", service: "UI/UX", url: "/branding?gm_service[]=ui-ux" },
  { color: "#ae4e9d", service: "Video Production", url: "/video-production" },
  { color: "#f9d84b", service: "SEO", url: "/about-us#our-services" },
  { color: "#f2673d", service: "Website", url: "/about-us#our-services" },
];

const QUICK_PILLS = [
  { label: "Branding", color: "#f48344", href: "/branding" },
  { label: "Campaigns", color: "#e31e26", href: "/branding?gm_service[]=campaign" },
  { label: "Video Films", color: "#ae4e9d", href: "/video-production" },
  { label: "Packaging", color: "#f9d84b", href: "/branding?gm_service[]=packaging" },
  { label: "UI/UX & Web", color: "#6e2576", href: "/branding?gm_service[]=ui-ux" },
];

export default function GradientWorldHero() {
  const router = useRouter();
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<HTMLDivElement>(null);
  const lbRef = useRef<HTMLDivElement>(null);
  const vRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const orb = orbRef.current;
    const blur = blurRef.current;
    const lb = lbRef.current;
    const vEl = vRef.current;
    if (!root || !stage || !orb || !blur || !lb || !vEl) return;

    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

    const createdSpans: HTMLSpanElement[] = [];
    const T = GMH_SERVICES.map((s, i) => {
      const t = document.createElement("span");
      t.className = "gmh-hw__tr";
      t.style.setProperty("--c", s.color);
      t.style.setProperty("--s", `${(360 / GMH_SERVICES.length) * i}deg`);
      t.style.setProperty("--d", `${18 + (i % 4) * 6}s`);
      t.style.setProperty("--dir", i % 2 ? "reverse" : "normal");
      const b = document.createElement("span");
      b.className = "gmh-hw__bb";
      t.appendChild(b);
      blur.appendChild(t);
      createdSpans.push(t);
      return t;
    });

    let act = -1;
    function set(i: number) {
      if (i === act) return;
      act = i;
      T.forEach((t, j) => t.classList.toggle("on", j === i));
      if (i < 0) {
        lb!.classList.remove("on");
        root!.style.setProperty("--a", "#f48344");
        return;
      }
      const s = GMH_SERVICES[i];
      vEl!.textContent = s.service;
      root!.style.setProperty("--a", s.color);
      lb!.classList.add("on");
    }

    function nearest(x: number, y: number) {
      let best = -1,
        bd = 1e9;
      T.forEach((t, i) => {
        const child = t.firstChild as HTMLElement;
        const q = child.getBoundingClientRect();
        const d = Math.hypot(q.left + q.width / 2 - x, q.top + q.height / 2 - y) * (i === act ? 0.75 : 1);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      return best;
    }

    let MOVE = 170;
    let ax: number | null = null;
    let ay: number | null = null;

    function pick(i: number, px: number, py: number) {
      if (act < 0 || ax === null || ay === null) {
        set(i);
        ax = px;
        ay = py;
        return;
      }
      if (Math.hypot(px - ax, py - ay) < MOVE) return;
      ax = px;
      ay = py;
      if (i !== act) set(i);
    }

    let tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      first = true,
      raf = 0;

    const cleanups: (() => void)[] = [];

    if (fine) {
      const onPointerMove = (e: PointerEvent) => {
        const r = stage.getBoundingClientRect();
        tx = e.clientX - r.left;
        ty = e.clientY - r.top;
        if (first) {
          x = tx;
          y = ty;
          first = false;
        }
        document.documentElement.classList.add("gmh-orb-hover");
        pick(nearest(e.clientX, e.clientY), e.clientX, e.clientY);
      };
      const onPointerLeave = () => {
        ax = null;
        set(-1);
        first = true;
        document.documentElement.classList.remove("gmh-orb-hover");
      };
      orb.addEventListener("pointermove", onPointerMove);
      orb.addEventListener("pointerleave", onPointerLeave);
      cleanups.push(() => {
        orb.removeEventListener("pointermove", onPointerMove);
        orb.removeEventListener("pointerleave", onPointerLeave);
        document.documentElement.classList.remove("gmh-orb-hover");
      });

      const loop = () => {
        x += (tx - x) * 0.18;
        y += (ty - y) * 0.18;
        lb.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    } else {
      let cx = 0,
        cy = 0,
        auto: ReturnType<typeof setInterval> | null = null,
        idle: ReturnType<typeof setTimeout> | null = null,
        k = 0,
        down: { x: number; y: number; t: number } | null = null;

      const centre = () => {
        const r = stage.getBoundingClientRect();
        cx = r.width / 2;
        cy = r.height / 2;
        tx = cx;
        ty = cy;
      };

      const startAuto = () => {
        if (auto) clearInterval(auto);
        centre();
        auto = setInterval(() => {
          k = (k + 1) % GMH_SERVICES.length;
          set(-1);
          setTimeout(() => set(k), 350);
        }, 3200);
      };

      centre();
      x = tx;
      y = ty;
      set(0);
      startAuto();

      const onResize = () => {
        if (!down) centre();
      };
      window.addEventListener("resize", onResize);
      MOVE = 70;

      const at = (e: PointerEvent) => {
        const r = stage.getBoundingClientRect();
        const o = orb.getBoundingClientRect();
        tx = e.clientX - r.left;
        ty = e.clientY - r.top - 56;
        orb.style.setProperty("--tx", `${e.clientX - o.left}px`);
        orb.style.setProperty("--ty", `${e.clientY - o.top}px`);
        pick(nearest(e.clientX, e.clientY), e.clientX, e.clientY);
      };

      const onDown = (e: PointerEvent) => {
        if (e.pointerType === "mouse") return;
        if (auto) clearInterval(auto);
        if (idle) clearTimeout(idle);
        down = { x: e.clientX, y: e.clientY, t: Date.now() };
        try {
          orb.setPointerCapture(e.pointerId);
        } catch {}
        root.classList.add("is-touch", "was-touched");
        ax = null;
        at(e);
      };

      const onMove = (e: PointerEvent) => {
        if (down) at(e);
      };

      const up = (e: PointerEvent) => {
        if (!down) return;
        const tap = Math.hypot(e.clientX - down.x, e.clientY - down.y) < 12 && Date.now() - down.t < 350;
        down = null;
        root.classList.remove("is-touch");
        if (tap && act >= 0 && GMH_SERVICES[act].url) {
          router.push(GMH_SERVICES[act].url);
          return;
        }
        idle = setTimeout(() => {
          k = Math.max(0, act);
          startAuto();
        }, 2500);
      };

      orb.addEventListener("pointerdown", onDown);
      orb.addEventListener("pointermove", onMove);
      orb.addEventListener("pointerup", up);
      orb.addEventListener("pointercancel", up);

      cleanups.push(() => {
        if (auto) clearInterval(auto);
        if (idle) clearTimeout(idle);
        window.removeEventListener("resize", onResize);
        orb.removeEventListener("pointerdown", onDown);
        orb.removeEventListener("pointermove", onMove);
        orb.removeEventListener("pointerup", up);
        orb.removeEventListener("pointercancel", up);
      });

      const loop = () => {
        const W = stage.clientWidth,
          H = stage.clientHeight,
          mx = W / 2,
          my = H / 2,
          R = Math.min(W, H) * 0.34;
        let gx = down ? tx : mx,
          gy = down ? ty : my;
        const dx = gx - mx,
          dy = gy - my,
          d = Math.hypot(dx, dy);
        if (d > R) {
          gx = mx + (dx / d) * R;
          gy = my + (dy / d) * R;
        }
        x += (gx - x) * 0.22;
        y += (gy - y) * 0.22;
        lb.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onClick = () => {
      if (fine && act >= 0 && GMH_SERVICES[act].url) {
        router.push(GMH_SERVICES[act].url);
      }
    };
    orb.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      orb.removeEventListener("click", onClick);
      cleanups.forEach((fn) => fn());
      createdSpans.forEach((s) => s.remove());
    };
  }, [router]);

  return (
    <section ref={rootRef} className="gmh-hw" aria-label="Gradient World">
      <h1 className="gmh-hw__h1">
        Gradient Media House — Branding, Logo, Packaging, Social Media, UI/UX, Website, Video Production and SEO Agency in Ahmedabad
      </h1>

      <div className="gmh-hw__top">
        <span className="gmh-hw__badge">
          <i aria-hidden="true" />
          Creative &amp; Growth Studio · Ahmedabad
        </span>
        <span className="gmh-hw__coords">Hover Orb To Explore 12 Disciplines</span>
      </div>

      <div className="gmh-hw__center">
        <div ref={stageRef} className="gmh-hw__stage">
          <div className="gmh-hw__glow" aria-hidden="true" />
          <div className="gmh-hw__rim" aria-hidden="true">
            <i />
          </div>
          <div className="gmh-hw__rim gmh-hw__rim--fine" aria-hidden="true">
            <i />
          </div>
          <div
            ref={orbRef}
            className="gmh-hw__orb"
            role="img"
            aria-label="Gradient World: Branding, Campaign, Event Design, Logo, Packaging, Presentation, Publication, Social Media Growth, UI/UX, Video Production, SEO, Website"
          >
            <div ref={blurRef} className="gmh-hw__blur">
              <div className="gmh-hw__base" />
            </div>
            <div className="gmh-hw__grain" />
            <div className="gmh-hw__shade" />
            <div className="gmh-hw__touch" aria-hidden="true" />
          </div>
          <div className="gmh-hw__hint" aria-hidden="true">
            Touch &amp; move
          </div>
          <div ref={lbRef} className="gmh-hw__lb" aria-live="polite">
            <span ref={vRef} className="gmh-hw__v" />
          </div>
        </div>
      </div>

      <div className="gmh-hw__bottom">
        <div className="gmh-hw__statement">
          Every Brand Has A <span className="gmh-gradient-text">Spectrum</span> Of Its Own.
        </div>

        <div className="gmh-hw__spectrum-chips">
          {QUICK_PILLS.map((pill) => (
            <Link
              key={pill.label}
              href={pill.href}
              className="gmh-hw__chip"
              style={{ ["--c" as string]: pill.color }}
            >
              <i aria-hidden="true" />
              {pill.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
