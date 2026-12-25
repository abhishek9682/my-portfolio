import { existsSync } from "fs";
import path from "path";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Certifications } from "@/components/Certifications";
import { Education } from "@/components/Education";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { profile, resumeConfig } from "@/data/portfolio";

export default function HomePage() {
  const resumeDiskPath = path.join(
    process.cwd(),
    "public",
    resumeConfig.fileName
  );
  const resumeAvailable = existsSync(resumeDiskPath);

  const avatarRelative = profile.avatarImageUrl?.replace(/^\/+/, "");
  const avatarAvailable = avatarRelative
    ? existsSync(path.join(process.cwd(), "public", avatarRelative))
    : false;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <AmbientBackground />
      <Navbar />

      <main id="main-content" className="relative overflow-x-clip">
        <Hero
          resumeAvailable={resumeAvailable}
          avatarAvailable={avatarAvailable}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Resume resumeAvailable={resumeAvailable} />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
