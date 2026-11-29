/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  X,
  Cpu,
  Terminal,
  Workflow,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Youtube,
  Sparkles
} from "lucide-react";
import { Project } from "../types";

interface ProjectDetailOverlayProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetailOverlay({ project, onClose }: ProjectDetailOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
    if (overlayRef.current) {
      overlayRef.current.scrollTop = 0;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project.id, onClose]);

  return (
    <motion.div
      ref={overlayRef}
      id={`project-overlay-${project.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 overflow-y-auto anime-sky-gradient flex flex-col pt-4 pb-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-sky-500/20">
          <button
            id={`btn-close-back-${project.id}`}
            type="button"
            onClick={onClose}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl anime-panel text-[var(--accent-sky)] hover:text-white hover:bg-sky-500 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase transition-all min-h-[44px] cursor-pointer"
            aria-label="Back to Portfolio"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-subtle)] max-sm:hidden">
            <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block" />
            <span>SYSTEM_ONLINE // PROJECT_INSPECTOR</span>
          </div>

          <button
            id={`btn-close-[x]-${project.id}`}
            type="button"
            onClick={onClose}
            className="p-3 rounded-full anime-panel text-[var(--accent-sakura)] hover:bg-pink-500 hover:text-white transition-all min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 flex-grow items-start my-auto">
          {/* Left Column: Visual Showcase & Telemetry */}
          <motion.div
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Visual Blueprint / Image Gallery / Video Showcase */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden anime-panel flex items-center justify-center">
                {project.video ? (
                  <video
                    src={encodeURI(project.video)}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : project.images && project.images.length > 0 ? (
                  <>
                    <img
                      src={encodeURI(project.images[activeImageIdx])}
                      alt={`${project.title} preview ${activeImageIdx + 1}`}
                      className="w-full h-full object-contain bg-slate-900/95"
                    />
                    {project.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImageIdx((prev) =>
                              prev === 0 ? project.images!.length - 1 : prev - 1
                            )
                          }
                          className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 border border-sky-400/50 text-white hover:bg-sky-500 transition-all cursor-pointer"
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveImageIdx((prev) =>
                              prev === project.images!.length - 1 ? 0 : prev + 1
                            )
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-900/80 border border-sky-400/50 text-white hover:bg-sky-500 transition-all cursor-pointer"
                          aria-label="Next image"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/85 border border-sky-400/40 font-mono text-[10px] text-sky-300">
                          {activeImageIdx + 1} / {project.images.length}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${project.imageFallbackGradient} flex flex-col items-center justify-center p-6 relative`}>
                    <div className="absolute inset-0 anime-grid opacity-70 pointer-events-none" />
                    <div className="w-24 h-24 rounded-3xl bg-[var(--bg-surface-strong)] border border-sky-500/35 flex items-center justify-center shadow-md mb-4">
                      {project.category === "AI & Vision" ? (
                        <Sparkles className="w-11 h-11 text-[var(--accent-sakura)]" />
                      ) : (
                        <Cpu className="w-11 h-11 text-[var(--accent-sky)]" />
                      )}
                    </div>
                    <span className="font-mono text-xs font-bold text-[var(--text-main)] bg-[var(--bg-surface-strong)] px-4 py-1.5 rounded-full border border-sky-500/30">
                      {project.visualBadge || project.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnail strip for multi-image projects */}
              {project.images && project.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {project.images.map((imgPath, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${activeImageIdx === idx
                          ? "border-sky-500 opacity-100 scale-105"
                          : "border-transparent opacity-60 hover:opacity-95"
                        }`}
                    >
                      <img
                        src={encodeURI(imgPath)}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Diagnostics Terminal */}
            <div className="anime-panel p-5 rounded-2xl overflow-hidden font-mono text-xs relative">
              <span className="hud-corner hud-tl" />
              <span className="hud-corner hud-br" />
              <div className="flex items-center gap-2 mb-3 text-[var(--accent-sky)] border-b border-sky-500/15 pb-2">
                <Terminal className="w-4 h-4" />
                <span className="font-bold tracking-wider uppercase text-[10px]">
                  System Blueprint Readout
                </span>
              </div>
              <pre className="whitespace-pre-wrap leading-relaxed text-[var(--text-main)] overflow-x-auto max-h-[150px]">
                <code>{project.blueprintText}</code>
              </pre>
            </div>
          </motion.div>

          {/* Right Column: Detailed copy, specifications, tags */}
          <motion.div
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 flex flex-col gap-7"
          >
            {/* Title Block */}
            <div>
              <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[var(--accent-sakura)] font-bold uppercase tracking-wider">
                <Workflow className="w-3.5 h-3.5" />
                <span>{project.category}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-space font-bold tracking-tight text-[var(--text-main)] mb-2">
                {project.title}
              </h1>
              <p className="font-sans text-base sm:text-lg text-[var(--accent-sky)] font-semibold">
                {project.subtitle}
              </p>

              {/* External Links */}
              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-5">
                  {project.links.map((link, lIdx) => (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold tracking-wider uppercase transition-all min-h-[44px] ${lIdx === 0
                          ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white sky-glow hover:opacity-95"
                          : "anime-panel text-[var(--accent-sakura)] hover:bg-pink-500 hover:text-white"
                        }`}
                    >
                      {link.type === "youtube" ? (
                        <Youtube className="w-4 h-4" />
                      ) : (
                        <Globe className="w-4 h-4" />
                      )}
                      <span>{link.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Overview */}
            <div className="anime-panel rounded-2xl p-6 space-y-3">
              <h3 className="font-mono text-xs font-bold text-[var(--text-subtle)] uppercase tracking-widest border-b border-sky-500/15 pb-2">
                01 // Project Overview
              </h3>
              <p className="font-sans text-[var(--text-main)] leading-relaxed text-base">
                {project.description}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.stats.map((stat, sIdx) => (
                <div key={sIdx} className="anime-panel p-4 rounded-xl">
                  <p className="font-mono text-[10px] text-[var(--text-subtle)] uppercase tracking-wider mb-1">
                    {stat.name}
                  </p>
                  <p className="font-space text-lg text-[var(--text-main)] font-bold">
                    {stat.value}
                  </p>
                  <div className="mt-2 w-full h-1.5 bg-sky-500/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-pink-500 rounded-full"
                      style={{ width: `${sIdx % 2 === 0 ? "88%" : "76%"}` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Key Highlights & Team Specs */}
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-bold text-[var(--accent-sakura)] uppercase tracking-widest border-b border-pink-500/20 pb-2">
                02 // Highlights & Contributors
              </h3>
              <ul className="space-y-2.5 font-sans text-sm text-[var(--text-main)]">
                {project.specs.map((spec, specIdx) => (
                  <li key={specIdx} className="flex gap-3 items-start leading-relaxed">
                    <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-sky-500/15 border border-sky-500/30 text-[var(--accent-sky)] font-mono text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {specIdx + 1}
                    </span>
                    <p>{spec}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            <div className="space-y-3">
              <h4 className="font-mono text-xs font-bold text-[var(--text-subtle)] uppercase tracking-widest">
                03 // Tech & Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techTags.map((tag, tagIdx) => (
                  <span
                    key={tagIdx}
                    className="px-3 py-1.5 rounded-lg anime-panel text-xs font-mono font-semibold text-[var(--text-main)]"
                  >
                    #{tag.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
