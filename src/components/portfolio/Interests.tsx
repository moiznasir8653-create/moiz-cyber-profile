import { Reveal, SectionLabel } from "./Reveal";

const ITEMS = [
  { t: "Cybersecurity", d: "Understanding how systems, networks and data are protected." },
  { t: "Ethical Hacking", d: "Learning to think like an attacker in order to defend." },
  { t: "Web Development", d: "Building for the web with HTML, CSS and JavaScript." },
];

export function Interests() {
  return (
    <section id="interests" className="grid-bg relative scroll-mt-20 border-b border-border">
      <div className="absolute inset-0 bg-linear-to-b from-background via-background/80 to-background" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-20 md:px-12 lg:py-28">
        <Reveal><SectionLabel>Interests</SectionLabel></Reveal>
        <ul className="mt-10">
          {ITEMS.map((it, i) => (
            <li key={it.t}>
              <Reveal delay={i * 100}>
                <div className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-6 border-t border-border py-8 md:grid-cols-[6rem_minmax(0,1fr)_20rem] md:gap-x-10">
                  <span className="font-mono text-xs text-primary">0{i + 1} —</span>
                  <h3 className="font-serif text-[clamp(2.2rem,7vw,6rem)] uppercase leading-none tracking-tight text-foreground/90 transition-all duration-700 group-hover:translate-x-3 group-hover:text-primary">{it.t}</h3>
                  <p className="col-start-2 mt-3 text-sm text-muted-foreground md:col-start-3 md:mt-0">{it.d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
