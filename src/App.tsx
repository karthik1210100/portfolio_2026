import { lazy, Suspense, useCallback, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReturnTop } from "@/components/layout/ReturnTop";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { useHashScrollOnLoad } from "@/hooks/useHashScrollOnLoad";

// Loaded on first open, so the assistant costs nothing until someone asks.
const AssistantPanel = lazy(() => import("@/components/assistant/AssistantPanel"));

export default function App() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const openAssistant = useCallback(() => setAssistantOpen(true), []);
  const closeAssistant = useCallback(() => setAssistantOpen(false), []);
  useHashScrollOnLoad();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-950"
      >
        Skip to content
      </a>

      <Navbar onAskAI={openAssistant} />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <hr className="wrap rule" />
        <Projects />
        <Experience />
        <Skills />
        <hr className="wrap rule" />
        <About />
        <Approach />
        <Education />
        <Contact onAskAI={openAssistant} />
      </main>

      <Footer />
      <ReturnTop />
      <CommandPalette onAskAI={openAssistant} />

      {assistantOpen && (
        <Suspense fallback={null}>
          <AssistantPanel onClose={closeAssistant} />
        </Suspense>
      )}
    </>
  );
}
