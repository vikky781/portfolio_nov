import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/tech-stack";
import { Achievements } from "@/components/achievements";
import { EngineeringLogs } from "@/components/engineering-logs";
import { OpenSource } from "@/components/open-source";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Achievements />
        <EngineeringLogs />
        <OpenSource />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
