"use client";

import { useEffect } from "react";

const COLORS = ["#f9d84b", "#f48344", "#f2673d", "#e31e26", "#6e2576", "#ae4e9d"];
const LINKS =
  'a, button, [role="button"], label, select, summary, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"]';
const TEXT =
  'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';
const PLAY = ".gmh-cursor-play, .gmh-vp__card, .gmh-vx__card, video";

export default function CustomCursor() {
  useEffect(() => {
    const fine =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (!fine) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cur = document.createElement("div");
    cur.className = "gmh-cur";
    cur.setAttribute("aria-hidden", "true");
    document.body.appendChild(cur);
    document.documentElement.classList.add("gmh-cursor-on");

    const trail = COLORS.map((c, i) => {
      const d = document.createElement("div");
      const size = 10 - i * 1.2;
      d.className = "gmh-cur__trail";
      d.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;background:${c};box-shadow:0 0 8px ${c}`;
      cur.appendChild(d);
      return { el: d };
    });

    const main = document.createElement("div");
    main.className = "gmh-cur__main";
    main.innerHTML = '<span class="gmh-cur__label"></span>';
    cur.appendChild(main);

    let mx = -100,
      my = -100,
      cx = -100,
      cy = -100,
      speed = 0;
    const STEP = 3,
      HMAX = 6 * 3 + 2;
    let hist: number[] = [];
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!cur.classList.contains("is-on")) {
        cx = mx;
        cy = my;
        hist = [];
        cur.classList.add("is-on");
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.closest) return;
      cur.classList.toggle("is-text", !!t.closest(TEXT));
    };

    const onDown = () => cur.classList.add("is-down");
    const onUp = () => cur.classList.remove("is-down");
    const onLeave = () => cur.classList.remove("is-on");
    const onEnter = () => cur.classList.add("is-on");

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (reduce || !target || !target.closest || !target.closest(`${LINKS}, [data-cursor], ${PLAY}`)) {
        return;
      }
      COLORS.forEach((col, i) => {
        const s = document.createElement("div");
        const size = 6;
        const ang = -Math.PI / 2 + (i - 2.5) * 0.45;
        const dist = 16 + (i % 2) * 6;
        s.className = "gmh-cur__spark";
        s.style.cssText = `width:${size}px;height:${size}px;margin:-3px 0 0 -3px;background:${col}`;
        cur.appendChild(s);
        const x0 = e.clientX,
          y0 = e.clientY,
          x1 = x0 + Math.cos(ang) * dist,
          y1 = y0 + Math.sin(ang) * dist;
        const anim = s.animate(
          [
            { transform: `translate3d(${x0}px,${y0}px,0)`, opacity: 0 },
            { transform: `translate3d(${(x0 + x1) / 2}px,${(y0 + y1) / 2}px,0)`, opacity: 1, offset: 0.35 },
            { transform: `translate3d(${x1}px,${y1 - 6}px,0)`, opacity: 0 },
          ],
          { duration: 900, delay: i * 30, easing: "ease-out", fill: "both" }
        );
        anim.onfinish = () => s.remove();
      });
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    document.addEventListener("click", onClick, true);

    const loop = () => {
      const px = cx,
        py = cy;
      cx += (mx - cx) * 0.35;
      cy += (my - cy) * 0.35;
      main.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      speed += (Math.hypot(cx - px, cy - py) - speed) * 0.2;
      const vis = reduce ? 0 : Math.min(1, speed / 6);
      hist.push(cx, cy);
      if (hist.length > HMAX * 2) hist.splice(0, 2);
      trail.forEach((t, i) => {
        const k = Math.max(0, hist.length - 2 - (i + 1) * STEP * 2);
        if (hist.length >= 2) {
          t.el.style.transform = `translate3d(${hist[k]}px,${hist[k + 1]}px,0)`;
          t.el.style.opacity = String(vis * (1 - i * 0.12));
        }
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("click", onClick, true);
      document.documentElement.classList.remove("gmh-cursor-on");
      cur.remove();
    };
  }, []);

  return null;
}
