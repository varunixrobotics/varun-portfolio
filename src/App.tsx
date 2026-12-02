/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProjectGrid from "./components/ProjectGrid";
import ProjectDetailOverlay from "./components/ProjectDetailOverlay";
import Footer from "./components/Footer";
import CyberCursor from "./components/CyberCursor";
import SkyParticleDrift from "./components/SkyParticleDrift";
import { Project } from "./types";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const stopAutoScrollRef = useRef<(() => void) | null>(null);

  const stopAutoScroll = useCallback(() => {
    if (stopAutoScrollRef.current) {
      stopAutoScrollRef.current();
      stopAutoScrollRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (selectedProject) {
      stopAutoScroll();
    }
  }, [selectedProject, stopAutoScroll]);

  useEffect(() => {
    return () => stopAutoScroll();
  }, [stopAutoScroll]);

  const handleEnterExperienceScroll = useCallback(() => {
    stopAutoScroll();

    let rafId = 0;
    let active = true;
    let lastTime = performance.now();
    let expectedY = window.scrollY;
    const startTime = lastTime;

    const cleanup = () => {
      if (!active) return;
      active = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onResistance);
      window.removeEventListener("touchstart", onResistance);
      window.removeEventListener("touchmove", onResistance);
      window.removeEventListener("pointerdown", onPointerResistance);
      window.removeEventListener("keydown", onKeyResistance);
    };

    const onResistance = () => {
      cleanup();
      if (stopAutoScrollRef.current === cleanup) {
        stopAutoScrollRef.current = null;
      }
    };

    const onPointerResistance = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("#enter-experience-btn, #hero-scroll-again-btn")) return;
      onResistance();
    };

    const onKeyResistance = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Escape"].includes(e.key)) {
        onResistance();
      }
    };

    stopAutoScrollRef.current = cleanup;

    window.addEventListener("wheel", onResistance, { passive: true });
    window.addEventListener("touchstart", onResistance, { passive: true });
    window.addEventListener("touchmove", onResistance, { passive: true });
    window.addEventListener("pointerdown", onPointerResistance, { passive: true });
    window.addEventListener("keydown", onKeyResistance);

    const step = (now: number) => {
      if (!active) return;

      // Detect scrollbar drag or any external scroll resistance
      if (Math.abs(window.scrollY - expectedY) > 6) {
        onResistance();
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (expectedY >= maxScroll - 1) {
        onResistance();
        return;
      }

      // Smooth 0.4s ease-in ramp up to 340px/sec cinematic scroll speed
      const ramp = Math.min((now - startTime) / 400, 1);
      const speed = 340 * (0.25 + 0.75 * ramp);

      expectedY = Math.min(maxScroll, expectedY + speed * dt);
      window.scrollTo({ top: expectedY, behavior: "instant" as ScrollBehavior });
      expectedY = window.scrollY;

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
  }, [stopAutoScroll]);

  return (
    <div id="application-container-root" className="min-h-screen bg-cyber-dark text-white font-sans overflow-x-clip selection:bg-cyber-blue selection:text-cyber-dark relative anime-sky-gradient">
      {/* Subtle ambient scanline sweep */}
      <div className="scanline-immersive"></div>
      
      <div className="relative z-10 flex flex-col w-full h-full">
        {/* 1. Full screen Cybernetic Hero Segment */}
        <Hero onEnter={handleEnterExperienceScroll} />

        {/* Projects & About Me with responsive darkened anime night background */}
        <div className="relative">
          <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none z-0">
            <img
              src="/bg/anime-night-desktop.jpg"
              alt=""
              className="hidden md:block w-full h-full object-cover object-center brightness-[0.68] contrast-[1.05]"
            />
            <img
              src="/bg/anime-night-mobile.jpg"
              alt=""
              className="block md:hidden w-full h-full object-cover object-center brightness-[0.68] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#07040f] via-[#07040f]/20 via-20% to-[#07040f]/60" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#070420]/25 via-transparent to-[#280628]/20" />
            {/* Sky-only particle drift layered between wallpaper and cards */}
            <SkyParticleDrift />
          </div>

          <div className="relative z-10 -mt-[100vh]">
            {/* 2. Interactive Bento Projects grid */}
            <ProjectGrid onSelectProject={(project) => setSelectedProject(project)} />

            {/* 3. About Me / Profile Section */}
            <AboutSection />
          </div>
        </div>

        {/* 4. Futuristic Credit Deck Footer */}
        <Footer />
      </div>

      {/* 4. Full screen separate page overlay walkthrough */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailOverlay
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* 5. Global cyberpunk custom cursor (highest z-index) */}
      <CyberCursor />
    </div>
  );
}

