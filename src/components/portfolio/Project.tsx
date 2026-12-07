import flower from "@/assets/flower.jpg.asset.json";
import { Reveal, SectionLabel } from "./Reveal";

export function Project() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 md:px-12 lg:grid-cols-[1fr_1.1fr] lg:py-28">
        <Reveal>
          <SectionLabel>Featured project</SectionLabel>
          <h2 className="mt-6 font-serif text-5xl leading-[1.02] md:text-7xl">Interactive<br /><span className="text-primary">Flower Garden</span></h2>
          <div className="mt-8 flex max-w-lg gap-6">
            <span className="w-px shrink-0 bg-border" />
            <p className="leading-relaxed text-foreground/85">An interactive flower website featuring flowers, their histories, fun facts and scents.</p>
          </div>
          <p className="mt-8 inline-flex items-center gap-3 border border-input px-5 py-2.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live link coming soon
          </p>
        </Reveal>
        <Reveal delay={150}>
          <div className="group relative overflow-hidden rounded-sm border border-input bg-card p-2 md:p-3">
            <div className="mb-2 flex gap-1.5 px-1"><span className="h-1.5 w-1.5 rounded-full bg-border" /><span className="h-1.5 w-1.5 rounded-full bg-border" /><span className="h-1.5 w-1.5 rounded-full bg-border" /></div>
            <div className="overflow-hidden">
              <img src={flower.url} alt="Preview of the Interactive Flower Garden website" loading="lazy" className="img-reveal aspect-[16/10] w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
