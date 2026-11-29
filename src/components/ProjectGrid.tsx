/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Eye, Database, ExternalLink, Images, Film, Sparkles } from "lucide-react";
import { Project } from "../types";
import { ProjectsData } from "../data/projects";
import CursorParticlesCanvas from "./CursorParticlesCanvas";

interface ProjectGridProps {
  onSelectProject: (project: Project) => void;
}

type FilterCategory = "ALL" | "Hackathons" | "Robotics" | "AI & Vision" | "Websites";

export default function ProjectGrid({ onSelectProject }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("ALL");

  const categories: { label: string; value: FilterCategory }[] = [
    { label: "ALL", value: "ALL" },
    { label: "HACKATHONS", value: "Hackathons" },
    { label: "ROBOTICS", value: "Robotics" },
    { label: "AI & VISION", value: "AI & Vision" },
    { label: "WEBSITES", value: "Websites" }
  ];

  const filteredProjects =
    activeFilter === "ALL"
      ? ProjectsData
      : ProjectsData.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects-grid-section"
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center overflow-hidden"
    >
      <CursorParticlesCanvas />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center gap-2 mb-2 text-[var(--accent-sky)] font-mono text-xs font-bold uppercase tracking-widest">
            <Database className="w-4 h-4" />
            <span>03 // PROJECTS, HACKATHONS & CERTIFICATES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-space font-bold text-[var(--text-main)] tracking-tight mb-3">
            Featured <span className="text-[var(--accent-sakura)]">Builds & Labs</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[var(--text-muted)] max-w-2xl mx-auto">
            Click any card to open the full gallery, hackathon certificate, live websites, simulator links, and engineering specs.
          </p>
        </div>

        {/* Category Filter Deck */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10 w-full">
          {categories.map((cat) => {
            const active = activeFilter === cat.value;
            return (
              <button
                key={cat.value}
                id={`filter-${cat.value.replace(/\s+/g, "-").toLowerCase()}`}
                type="button"
                onClick={() => setActiveFilter(cat.value)}
                className={`px-4 py-2 text-xs font-mono font-semibold tracking-wider border transition-all duration-200 rounded-xl min-h-[42px] cursor-pointer ${
                  active
                    ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white border-transparent sky-glow"
                    : "anime-panel text-[var(--text-muted)] hover:text-[var(--accent-sky)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid Display Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 w-full">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group relative anime-panel rounded-2xl cursor-pointer overflow-hidden p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 min-h-[420px] focus:outline-none focus:ring-2 focus:ring-sky-500"
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                <span className="hud-corner hud-tl" />
                <span className="hud-corner hud-tr" />
                <span className="hud-corner hud-bl" />
                <span className="hud-corner hud-br" />

                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-subtle)] mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-pink-500/12 text-[var(--accent-sakura)] font-bold uppercase">
                      {project.category}
                    </span>
                    <span className="font-semibold">UNIT // 0{index + 1}</span>
                  </div>

                  <h3 className="font-space text-xl sm:text-2xl font-bold text-[var(--text-main)] tracking-tight group-hover:text-[var(--accent-sky)] transition-colors mb-3">
                    {project.title}
                  </h3>

                  {/* Media Preview (Image, Video, or Interactive Blueprint HUD) */}
                  <div className="relative w-full h-48 mb-5 rounded-xl border border-sky-500/20 overflow-hidden flex items-center justify-center bg-slate-900/10">
                    {project.images && project.images.length > 0 ? (
                      <>
                        <img
                          src={encodeURI(project.images[0])}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-slate-900/80 px-2.5 py-1 border border-sky-400/40 rounded-lg font-mono text-[10px] text-sky-300">
                          <Images className="w-3.5 h-3.5" />
                          <span>
                            {project.images.length} {project.images.length === 1 ? "IMAGE" : "IMAGES"}
                          </span>
                        </div>
                      </>
                    ) : project.video ? (
                      <>
                        <video
                          src={encodeURI(project.video)}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 bg-slate-900/80 px-2.5 py-1 border border-sky-400/40 rounded-lg font-mono text-[10px] text-sky-300">
                          <Film className="w-3.5 h-3.5" />
                          <span>VIDEO PREVIEW</span>
                        </div>
                      </>
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${project.imageFallbackGradient} relative flex flex-col items-center justify-center p-4`}>
                        <div className="absolute inset-0 anime-grid opacity-70 pointer-events-none" />
                        <div className="w-16 h-16 rounded-2xl bg-[var(--bg-surface-strong)] border border-sky-500/30 flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                          {project.category === "AI & Vision" ? (
                            <Sparkles className="w-8 h-8 text-[var(--accent-sakura)]" />
                          ) : (
                            <Cpu className="w-8 h-8 text-[var(--accent-sky)]" />
                          )}
                        </div>
                        <span className="font-mono text-[11px] font-bold text-[var(--text-main)] bg-[var(--bg-surface-strong)]/90 px-3 py-1 rounded-full border border-sky-500/25">
                          {project.visualBadge || project.category.toUpperCase()}
                        </span>
                      </div>
                    )}

                    {project.links && project.links.length > 0 && (
                      <a
                        href={project.links[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="absolute bottom-2.5 right-2.5 flex items-center gap-1 bg-sky-500 hover:bg-sky-400 px-3 py-1 rounded-lg font-mono text-[10px] font-bold text-white shadow-sm transition-colors z-10"
                        aria-label={`Open ${project.title} website`}
                      >
                        <span>VISIT</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <p className="font-sans text-sm text-[var(--text-muted)] mb-5 leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="border-t border-sky-500/15 pt-4 flex items-center justify-between mt-auto gap-3">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-left">
                    {project.stats.slice(0, 2).map((stat, sIdx) => (
                      <div key={sIdx} className="truncate max-w-[140px]">
                        <p className="font-mono text-[9px] text-[var(--text-subtle)] uppercase tracking-wider">
                          {stat.name}
                        </p>
                        <p className="font-mono font-bold text-xs text-[var(--accent-sky)] truncate">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sky-500/10 text-[var(--accent-sky)] font-mono text-xs font-bold tracking-wider group-hover:bg-sky-500 group-hover:text-white transition-all uppercase">
                    <span>Inspect</span>
                    <Eye className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
