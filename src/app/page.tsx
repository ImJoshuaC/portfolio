import Hero from "@/components/ui/Hero";
import About from "@/components/ui/About";
import StackSection from "@/components/ui/Stack";
import Projects from "@/components/ui/Projects";
import Experience from "@/components/ui/Experience";
import Contact from "@/components/ui/Contact";

const sectionClass =
  "min-h-dvh flex flex-col items-center justify-center px-6 pt-16 pb-10 md:pb-0";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-zinc-950">
      <section id="home" className={sectionClass}>
        <Hero />
      </section>

      <section id="about" className={sectionClass}>
        <About />
      </section>

      <section id="experience" className={sectionClass}>
        <Experience />
      </section>

      <section id="stack" className={sectionClass}>
        <StackSection />
      </section>

      <section id="project" className={sectionClass}>
        <Projects />
      </section>

      <section id="contact" className={sectionClass}>
        <Contact />
      </section>
    </div>
  );
}
