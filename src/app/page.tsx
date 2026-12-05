import { Navbar } from "@/components/layout/Navbar";
import { TopographicBg } from "@/components/layout/TopographicBg";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Capabilities } from "@/components/sections/Capabilities";
import { Credentials } from "@/components/sections/Credentials";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="relative min-h-screen text-metallic-100">
      <TopographicBg />
      <CursorGlow />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Capabilities />
          <Credentials />
        </main>
        <Contact />
      </div>
    </div>
  );
}
