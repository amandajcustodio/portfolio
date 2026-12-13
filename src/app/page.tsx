import { existsSync } from "node:fs";
import { join } from "node:path";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import Home from "@/components/sections/Home";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { profile } from "@/data/portfolio";

// Hides the CV buttons if any language's file is missing, to avoid a broken link
const hasCv = Object.values(profile.cv).every((path) => existsSync(join(process.cwd(), "public", path)));

export default function Page() {
  return (
    <>
      <Header hasCv={hasCv} />
      <main>
        <Home hasCv={hasCv} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
