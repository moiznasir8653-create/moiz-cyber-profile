import { useEffect, useRef } from "react";
import hero from "@/assets/hero.jpg.asset.json";

export function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      if (imgRef.current) imgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.25}px, 0)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden border-b border-border pt-16 md:pt-20">
      <div ref={imgRef} className="absolute inset-0 will-change-transform">
        <div className="absolute inset-y-0 right-0 w-full overflow-hidden md:w-[62%]">
          <img src={hero.url} alt="" aria-hidden="true" fetchPriority="high" className="anim-zoom h-full w-full object-cover object-center opacity-60 md:opacity-100" />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/60" />
        </div>
        <svg className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[130%] -translate-y-1/2 md:block" viewBox="0 0 600 600" aria-hidden="true">
          <g className="anim-spin" fill="none" stroke="var(--foreground)" strokeOpacity="0.22" strokeWidth="0.7">
            <ellipse cx="300" cy="300" rx="290" ry="110" transform="rotate(-18 300 300)" className="anim-dash" />
            <ellipse cx="300" cy="300" rx="250" ry="170" transform="rotate(24 300 300)" />
          </g>
          <circle r="2.5" fill="var(--foreground)">
            <animateMotion dur="14s" repeatCount="indefinite" path="M10,300 a290,110 0 1,0 580,0 a290,110 0 1,0 -580,0" />
          </circle>
        </svg>
      </div>
      <div className="pointer-events-none absolute left-6 top-28 hidden h-[60%] w-px bg-border md:left-8 md:block" />
      <div className="relative mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-center px-5 py-16 md:min-h-[640px] md:px-12 lg:px-24">
        <div className="max-w-2xl">
          <p className="label-tech flex flex-wrap items-center gap-x-4 gap-y-1 [animation:none]">
            <span>BS Cyber Security Student</span><span className="text-primary">•</span><span>Air University, Islamabad</span>
          </p>
          <h1 className="mt-6 font-serif text-[clamp(3.2rem,9vw,7.5rem)] font-normal uppercase leading-[0.92] tracking-tight">
            <span className="block">Muhammad</span>
            <span className="block"><span className="text-primary">Moiz</span> Nasir</span>
          </h1>
          <div className="mt-8 flex max-w-md gap-5">
            <span className="w-px shrink-0 bg-primary/70" />
            <p className="font-serif text-lg italic leading-relaxed tracking-[0.06em] text-foreground/85 md:text-xl">
              Exploring cybersecurity, ethical hacking and the art of building for the web.
            </p>
          </div>
          <a href="#about" className="mt-12 inline-flex items-center gap-3 text-xs text-muted-foreground hover:text-foreground">
            <span className="flex h-9 w-5 justify-center rounded-full border border-input pt-1.5"><span className="anim-scroll-dot h-1.5 w-0.5 rounded-full bg-foreground" /></span>
            <span className="border-b border-border pb-0.5">Scroll to discover</span>
          </a>
        </div>
        <div className="absolute bottom-16 right-12 hidden border border-input px-7 py-5 xl:block">
          {["Cybersecurity", "Ethical Hacking", "Web Development"].map((t) => (
            <p key={t} className="text-sm italic leading-7 text-foreground/90">{t}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
