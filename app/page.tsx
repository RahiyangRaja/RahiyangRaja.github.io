import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Intro } from "@/components/intro";
import { Navbar } from "@/components/navbar";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";

export default function Home() {
  return (
    <>
      <div className="bg-primary/4">
        <Navbar />
        <Intro />
      </div>
      <main>
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
