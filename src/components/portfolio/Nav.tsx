import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Monogram } from "./Reveal";

export const SECTIONS = ["home", "about", "skills", "projects", "interests", "education", "contact"] as const;

export function Nav() {
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500", scrolled || open ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-transparent")}>
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-12" aria-label="Main">
        <a href="#home" className="flex min-w-0 items-center gap-4 text-foreground">
          <Monogram className="h-7 w-10 shrink-0" />
          <span className="hidden h-7 w-px bg-border sm:block" />
          <span className="truncate text-sm font-light tracking-wide md:text-base">Muhammad Moiz Nasir</span>
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className={cn("relative py-2 text-[13px] capitalize transition-colors hover:text-foreground", active === id ? "text-foreground" : "text-muted-foreground")}>
                {id}
                <span className={cn("absolute -bottom-1 left-1/2 h-px -translate-x-1/2 bg-primary transition-all duration-500", active === id ? "w-8" : "w-0")} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#about" className="hidden items-center gap-2 rounded-full border border-input px-5 py-2 text-[13px] text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-flex">
            Explore <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button type="button" className="p-2 text-foreground lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-border px-5 py-4 lg:hidden">
          {SECTIONS.map((id, i) => (
            <li key={id} className="border-b border-border last:border-0">
              <a href={`#${id}`} onClick={() => setOpen(false)} className={cn("flex items-baseline gap-4 py-3 font-serif text-2xl capitalize", active === id ? "text-primary" : "text-foreground")}>
                <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>{id}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
