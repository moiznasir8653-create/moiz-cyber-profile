import { Reveal, SectionLabel, Monogram } from "./Reveal";

export function Contact() {
  return (
    <>
      <section id="contact" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-12 lg:py-28">
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
            <h2 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.02] md:text-7xl">Let's start a<br /><span className="text-primary">conversation.</span></h2>
            <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
              {["Email", "GitHub", "LinkedIn"].map((c) => (
                <div key={c} className="bg-background p-6">
                  <p className="label-tech">{c}</p>
                  <p className="mt-3 font-mono text-sm text-muted-foreground">Details coming soon</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-12">
        <div className="flex items-center gap-4 text-foreground">
          <Monogram className="h-6 w-9 shrink-0" />
          <div><p>Muhammad Moiz Nasir</p><p className="text-xs text-muted-foreground">BS Cyber Security Student · Air University, Islamabad</p></div>
        </div>
        <p className="font-mono text-[11px]">© {new Date().getFullYear()} Muhammad Moiz Nasir. All rights reserved.</p>
      </footer>
    </>
  );
}
