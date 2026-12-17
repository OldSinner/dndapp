import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import "./VraskaEffects.css";

export function useVraskaEffects() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};

    const setup = () => {
      dispose();
      if (preference.matches) return;

      const animations = new Set<Animation>();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.unobserve(entry.target);
            const animation = entry.target.animate(
              [
                { opacity: 0, transform: "translateY(28px)", filter: "blur(4px)" },
                { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
              ],
              { duration: 850, easing: "cubic-bezier(.16,1,.3,1)" },
            );
            animations.add(animation);
            animation.onfinish = () => animations.delete(animation);
          }
        },
        { threshold: 0.08 },
      );
      page
        .querySelectorAll(
          ".vraska-identity, .vraska-section-heading, .vraska-entries > li, .vraska-history-heading, .vraska-history-text > p, .vraska-empty, .vraska-racial-traits",
        )
        .forEach((element) => observer.observe(element));

      let frame = 0;
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || frame) return;
        frame = requestAnimationFrame(() => {
          page.style.setProperty("--cursor-x", `${event.clientX}px`);
          page.style.setProperty("--cursor-y", `${event.clientY}px`);
          const portrait = page.querySelector<HTMLElement>(".vraska-portrait");
          if (portrait) {
            const rect = portrait.getBoundingClientRect();
            const x = Math.max(
              -1,
              Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1),
            );
            const y = Math.max(
              -1,
              Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1),
            );
            portrait.style.setProperty("--portrait-x", `${x * 6}px`);
            portrait.style.setProperty("--portrait-y", `${y * 6}px`);
          }
          frame = 0;
        });
      };
      const onVisibility = () =>
        page.classList.toggle("vraska-effects-paused", document.hidden);

      page.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      onVisibility();
      dispose = () => {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
        cancelAnimationFrame(frame);
        page.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("visibilitychange", onVisibility);
        page.classList.remove("vraska-effects-paused");
        page.style.removeProperty("--cursor-x");
        page.style.removeProperty("--cursor-y");
        const portrait = page.querySelector<HTMLElement>(".vraska-portrait");
        portrait?.style.removeProperty("--portrait-x");
        portrait?.style.removeProperty("--portrait-y");
      };
    };

    setup();
    preference.addEventListener("change", setup);
    return () => {
      dispose();
      preference.removeEventListener("change", setup);
    };
  }, []);

  return pageRef;
}

export function VraskaAtmosphere() {
  return (
    <div className="vraska-atmosphere" aria-hidden="true">
      <div className="vraska-aurora vraska-aurora-one" />
      <div className="vraska-aurora vraska-aurora-two" />
      <div className="vraska-cursor-aura" />
      {Array.from({ length: 24 }, (_, index) => (
        <i
          className="vraska-ember"
          key={index}
          style={
            {
              "--x": `${(index * 41 + 13) % 100}%`,
              "--y": `${(index * 29 + 5) % 100}%`,
              "--drift": `${(index % 2 ? 1 : -1) * (24 + index * 2)}px`,
              "--duration": `${13 + (index % 8)}s`,
              "--delay": `${-index * 1.4}s`,
              "--size": `${2 + (index % 3)}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function VraskaSigil() {
  return (
    <div className="vraska-sigil" aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none">
        <g className="vraska-sigil-outer">
          <circle cx="200" cy="200" r="185" />
          <circle cx="200" cy="200" r="173" strokeDasharray="2 15" />
          <path d="M200 15 360 292H40ZM200 385 40 108h320Z" />
        </g>
        <g className="vraska-sigil-inner">
          <circle cx="200" cy="200" r="145" strokeDasharray="32 12 2 12" />
          <circle cx="200" cy="200" r="100" />
          <path d="M185 115h30v70h70v30h-70v70h-30v-70h-70v-30h70z" />
        </g>
        <g className="vraska-sigil-drops">
          <path d="M200 45c-10 15-15 24-15 32a15 15 0 0 0 30 0c0-8-5-17-15-32ZM45 200c15-10 24-15 32-15a15 15 0 0 1 0 30c-8 0-17-5-32-15ZM355 200c-15-10-24-15-32-15a15 15 0 0 0 0 30c8 0 17-5 32-15Z" />
        </g>
      </svg>
    </div>
  );
}
