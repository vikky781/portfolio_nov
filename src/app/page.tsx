import { Achievements } from "@/components/achievements";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { OpenSource } from "@/components/open-source";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/tech-stack";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <OpenSource />
        <Achievements />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
