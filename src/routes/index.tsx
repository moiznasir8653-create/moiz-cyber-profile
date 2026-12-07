import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Project } from "@/components/portfolio/Project";
import { Interests } from "@/components/portfolio/Interests";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Moiz Nasir — Cyber Security Student" },
      { name: "description", content: "BS Cyber Security student at Air University, Islamabad, exploring cybersecurity, ethical hacking and web development." },
      { property: "og:title", content: "Muhammad Moiz Nasir — Cyber Security Student" },
      { property: "og:description", content: "Exploring cybersecurity, ethical hacking and the art of building for the web." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Project />
        <Interests />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
