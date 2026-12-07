import { ArrowRight, Code2, FileCode, Braces, Terminal } from "lucide-react";
import server from "@/assets/server.jpg.asset.json";
import { Reveal, SectionLabel } from "./Reveal";

const SKILLS = [
  { name: "HTML", icon: FileCode },
  { name: "Basic CSS", icon: Code2 },
  { name: "Basic JavaScript", icon: Braces },
  { name: "Kali Linux", icon: Terminal },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 border-b border-border">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-12 lg:grid-cols-[1fr_1.1fr_0.8fr] lg:gap-14 lg:py-24">
        <Reveal>
          <figure className="relative overflow-hidden border border-input">
            <img src={server.url} alt="Dark server room corridor lined with racks" loading="lazy" className="img-reveal aspect-[5/3] w-full object-cover" />
            <figcaption className="absolute bottom-4 left-4 flex items-center gap-3 font-mono text-[10px] leading-4 text-foreground/80">
              <span className="text-lg">+</span><span>33.6844° N<br />73.0479° E</span>
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={120}>
          <SectionLabel>About me</SectionLabel>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">A Passion for<br /><span className="text-primary">Cybersecurity</span></h2>
          <p className="mt-6 max-w-md leading-relaxed text-foreground/85">
            I'm Muhammad Moiz Nasir, a first-semester BS Cyber Security student at Air University, Islamabad. I'm passionate about cybersecurity, ethical hacking and web development.
          </p>
          <a href="#interests" className="group mt-6 inline-flex items-center gap-3 border-b border-foreground/40 pb-1 text-sm hover:border-primary hover:text-primary">
            Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
        <Reveal delay={240}>
          <div id="skills" className="scroll-mt-28">
            <SectionLabel>Skills</SectionLabel>
            <ul className="mt-6 space-y-3">
              {SKILLS.map(({ name, icon: Icon }, i) => (
                <li key={name} className="group flex items-center gap-5 border-b border-border pb-3 last:border-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-input text-foreground/80 transition-colors group-hover:border-primary group-hover:text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[15px] transition-colors group-hover:text-primary">{name}</span>
                  <span className="ml-auto font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Currently learning · first semester</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
