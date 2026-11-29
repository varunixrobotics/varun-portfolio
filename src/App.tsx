/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectGrid from "./components/ProjectGrid";
import JourneySection from "./components/JourneySection";
import ProjectDetailOverlay from "./components/ProjectDetailOverlay";
import Footer from "./components/Footer";
import CyberCursor from "./components/CyberCursor";
import { ProjectsData } from "./data/projects";
import { Project } from "./types";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [theme, setTheme] = useState<"sky" | "twilight">("sky");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "sky" ? "twilight" : "sky"));
  };

  const handleToggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioRef.current.volume = 0.45;
      audioRef.current
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => setIsPlayingAudio(false));
    }
  };

  const handleEnterExperienceScroll = () => {
    const element = document.getElementById("projects-grid-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenProjectById = (projectId: string) => {
    const found = ProjectsData.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  return (
    <div
      id="application-container-root"
      className="min-h-screen anime-sky-gradient text-[var(--text-main)] font-sans overflow-x-clip selection:bg-sky-500 selection:text-white relative"
    >
      {/* Shared Background Audio Track (User-controlled, never startling) */}
      <audio ref={audioRef} src="/web music.mp3" loop preload="none" />

      <div className="relative z-10 flex flex-col w-full">
        {/* Sticky Futuristic Anime HUD Navigation */}
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={handleToggleAudio}
        />

        {/* 1. Bright Anime Futuristic Hero + Interactive 5-Axis Companion */}
        <Hero
          onEnter={handleEnterExperienceScroll}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={handleToggleAudio}
        />

        {/* 2. Pilot Dossier, RICS Club LPU & Quick Contact */}
        <AboutSection />

        {/* 3. Interactive Technical Skills Matrix */}
        <SkillsSection />

        {/* 4. Interactive Projects, Certificates & Media Showcase */}
        <ProjectGrid onSelectProject={(project) => setSelectedProject(project)} />

        {/* 5. Education Timeline, Certifications & Target Roadmap */}
        <JourneySection onOpenProjectById={handleOpenProjectById} />

        {/* 6. Portfolio Footer */}
        <Footer />
      </div>

      {/* Fullscreen Project Inspector Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailOverlay
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* Non-intrusive trailing reticle on desktop */}
      <CyberCursor />
    </div>
  );
}
