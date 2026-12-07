import { Reveal, SectionLabel } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-12 lg:grid-cols-[1fr_2fr] lg:py-28">
        <Reveal>
          <SectionLabel>Education</SectionLabel>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">Where I'm<br /><span className="text-primary">learning</span></h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative border-l border-input pl-8 md:pl-12">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary" />
            <p className="font-mono text-[11px] uppercase tracking-widest text-primary">Now · First Semester</p>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl">Air University</h3>
            <p className="mt-1 text-muted-foreground">Islamabad, Pakistan</p>
            <div className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
              <div><p className="label-tech">Programme</p><p className="mt-2 text-lg">BS Cyber Security</p></div>
              <div><p className="label-tech">Stage</p><p className="mt-2 text-lg">First Semester</p></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
