import { ArrowUpRight, Plus, Users } from "lucide-react";
import type { ReactNode } from "react";
import accessDomino from "@/assets/access-domino.png.asset.json";
import flower from "@/assets/flower.jpg.asset.json";
import operationBlackout from "@/assets/operation-blackout.png.asset.json";
import phishGuard from "@/assets/phishguard-ai.png.asset.json";
import { Reveal, SectionLabel } from "./Reveal";

function ProjectDetails({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group mt-8 border-y border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
        {label}
        <Plus className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="pb-6 text-sm leading-relaxed text-foreground/80">{children}</div>
    </details>
  );
}

function ProjectLink({ href, title }: { href: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group mt-8 inline-flex items-center gap-3 border border-input px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-primary hover:text-primary"
      aria-label={`View ${title} (opens in a new tab)`}
    >
      View project
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function ArchiveHeading({ number, category }: { number: string; category: string }) {
  return (
    <div className="mb-8 flex flex-col gap-3 border-t border-border pt-8 md:flex-row md:items-center md:justify-between md:pt-10">
      <span className="font-mono text-xs tracking-[0.22em] text-primary">{number} / 03</span>
      <p className="label-tech">{category}</p>
    </div>
  );
}

function ScreenDots() {
  return (
    <div className="mb-2 flex gap-1.5 px-1" aria-hidden="true">
      <span className="h-1.5 w-1.5 rounded-full bg-border" />
      <span className="h-1.5 w-1.5 rounded-full bg-border" />
      <span className="h-1.5 w-1.5 rounded-full bg-border" />
    </div>
  );
}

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
            <ScreenDots />
            <div className="overflow-hidden">
              <img src={flower.url} alt="Preview of the Interactive Flower Garden website" loading="lazy" className="img-reveal aspect-[16/10] w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-12 lg:py-28">
          <Reveal>
            <SectionLabel>Cybersecurity archive</SectionLabel>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
              <h2 className="font-serif text-5xl leading-[1.02] md:text-7xl">Security, explored<br /><span className="text-primary">through practice.</span></h2>
              <p className="max-w-lg leading-relaxed text-muted-foreground lg:justify-self-end">Interactive simulations, intelligent detection and security monitoring—three perspectives on a changing threat landscape.</p>
            </div>
          </Reveal>
        </div>

        <article className="mx-auto max-w-[1440px] px-5 pb-20 md:px-12 lg:pb-28" aria-labelledby="operation-blackout-title">
          <Reveal>
            <ArchiveHeading number="01" category="Cybersecurity | Interactive security simulation" />
            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <figure className="group overflow-hidden rounded-sm border border-input bg-card p-2 md:p-3">
                <ScreenDots />
                <div className="overflow-hidden">
                  <img
                    src={operationBlackout.url}
                    alt="Operation BLACKOUT mission briefing and four-room target systems interface"
                    loading="lazy"
                    className="img-reveal aspect-[1.4] w-full object-cover transition-transform duration-[1.6s] group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-1 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Actual project interface</figcaption>
              </figure>
              <div>
                <p className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  <Users className="h-4 w-4 text-primary" /> Team project · four students
                </p>
                <h3 id="operation-blackout-title" className="font-serif text-5xl leading-[0.98] md:text-6xl">Operation<br /><span className="text-primary">BLACKOUT</span></h3>
                <p className="mt-7 leading-relaxed text-foreground/85">A browser-based cybersecurity escape room where players clear four simulated rooms, recover key fragments and unlock the final vault.</p>
                <ProjectDetails label="Open mission brief">
                  <p>Developed as a practical ICT Lab project, Operation BLACKOUT follows a fictional story in which a hacker group called NULLSEC has locked a campus server.</p>
                  <ul className="mt-5 space-y-3">
                    <li className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />Four interactive rooms, each teaching a practical security concept</li>
                    <li className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />A four-character master-key fragment revealed after each room</li>
                    <li className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />A final vault challenge using all four fragments</li>
                  </ul>
                  <p className="mt-5 text-muted-foreground">All activities are simulated within the website. No real systems, networks or organizations are targeted.</p>
                </ProjectDetails>
                <ProjectLink href="https://umaima122.github.io/operation-blackout/" title="Operation BLACKOUT" />
              </div>
            </div>
          </Reveal>
        </article>

        <article className="mx-auto max-w-[1440px] px-5 pb-20 md:px-12 lg:pb-28" aria-labelledby="phishguard-title">
          <Reveal>
            <ArchiveHeading number="02" category="Artificial intelligence | Machine learning | Cybersecurity" />
            <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <h3 id="phishguard-title" className="font-serif text-5xl leading-[0.98] md:text-7xl">PhishGuard<br /><span className="text-primary">AI</span></h3>
                <p className="mt-7 leading-relaxed text-foreground/85">A hybrid phishing email detection system combining machine learning with rule-based security analysis to identify potentially malicious emails.</p>
                <ProjectDetails label="Explore the detection pipeline">
                  <p>The system accepts an email’s subject, sender address and body, then validates and normalizes the input before analysis.</p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <li>TF-IDF with Logistic Regression</li>
                    <li>Optional Sentence-BERT with Logistic Regression</li>
                    <li>Nine rule-based phishing indicators</li>
                    <li>Plain-text URL inspection</li>
                    <li>Sender and impersonation analysis</li>
                    <li>Risk scoring and threat classification</li>
                    <li>Readable explanations and recommendations</li>
                    <li>Optional analysis summaries saved in SQLite</li>
                  </ul>
                  <p className="mt-5 border-l border-primary pl-4">Emails scoring 50 or above are classified as Potential Phishing.</p>
                </ProjectDetails>
                <ProjectLink href="https://phishguard-ai-1-mq64.onrender.com/" title="PhishGuard AI" />
              </div>
              <figure className="group overflow-hidden rounded-sm border border-input bg-card p-2 md:p-3">
                <ScreenDots />
                <div className="overflow-hidden">
                  <img
                    src={phishGuard.url}
                    alt="PhishGuard AI landing page with email analysis and phishing threat indicators"
                    loading="lazy"
                    className="img-reveal aspect-[2.28] w-full object-cover transition-transform duration-[1.6s] group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-1 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Actual project interface</figcaption>
              </figure>
            </div>
          </Reveal>
        </article>

        <article className="mx-auto max-w-[1440px] px-5 pb-20 md:px-12 lg:pb-28" aria-labelledby="access-domino-title">
          <Reveal>
            <ArchiveHeading number="03" category="Identity security | Threat detection | Endpoint monitoring" />
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div>
                <h3 id="access-domino-title" className="font-serif text-5xl leading-[0.98] md:text-7xl">Access<br /><span className="text-primary">Domino</span></h3>
                <p className="mt-6 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">Identity Threat Detection &amp; Response (ITDR)<br />Endpoint Detection &amp; Response (EDR)</p>
              </div>
              <div>
                <p className="max-w-2xl leading-relaxed text-foreground/85">A security monitoring environment focused on excessive privileges, privilege escalation attempts and endpoint security telemetry across identity and access relationships.</p>
                <ProjectDetails label="Inspect monitoring capabilities">
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    <li>Identity and access graphs</li>
                    <li>Account and permission monitoring</li>
                    <li>Excess access auditing</li>
                    <li>Attack path analysis</li>
                    <li>What-if simulation</li>
                    <li>Threat and endpoint detection</li>
                    <li>Risk trends and intelligence</li>
                    <li>Security alerts and events</li>
                    <li>Watchlists and reports</li>
                  </ul>
                </ProjectDetails>
                <p className="mt-8 inline-flex items-center gap-3 border border-input px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live link currently unavailable
                </p>
              </div>
            </div>
            <figure className="group mt-12 overflow-hidden rounded-sm border border-input bg-card p-2 md:p-3">
              <ScreenDots />
              <div className="overflow-hidden">
                <img
                  src={accessDomino.url}
                  alt="Access Domino security dashboard showing identity graphs, risk trends, alerts and endpoint activity"
                  loading="lazy"
                  className="img-reveal aspect-video w-full object-cover transition-transform duration-[1.6s] group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="px-1 pb-1 pt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">Project dashboard preview · Displayed values are illustrative, not verified results</figcaption>
            </figure>
          </Reveal>
        </article>
      </div>
    </section>
  );
}
