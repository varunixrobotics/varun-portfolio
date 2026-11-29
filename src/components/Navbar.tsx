/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sun, Moon, Volume2, VolumeX, Sparkles } from "lucide-react";

interface NavbarProps {
  theme: "sky" | "twilight";
  onToggleTheme: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "#hero-header-section" },
  { label: "Profile & RICS", href: "#about-rics-section" },
  { label: "Skills", href: "#skills-matrix-section" },
  { label: "Projects", href: "#projects-grid-section" },
  { label: "Journey", href: "#journey-education-section" },
  { label: "Contact", href: "#portfolio-footer-section" }
];

export default function Navbar({
  theme,
  onToggleTheme,
  isPlayingAudio,
  onToggleAudio
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 pt-3 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto anime-panel rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 pointer-events-auto"
      >
        {/* Brand Identity */}
        <a
          href="#hero-header-section"
          className="flex items-center gap-2.5 min-w-0 group"
        >
          <img
            src="/symbol.png"
            alt="Varunix Robotics Emblem"
            className="w-8 h-8 rounded-lg object-cover border border-sky-500/30 shadow-sm"
          />
          <div className="leading-tight truncate">
            <span className="font-space font-bold text-sm sm:text-base tracking-tight text-[var(--text-main)] block truncate">
              VARUN <span className="text-[var(--accent-sky)]">//</span> VARUNIX
            </span>
            <span className="font-mono text-[10px] text-[var(--text-subtle)] hidden sm:block">
              ROBOTICS & EDGE AI • LPU
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-lg font-mono text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-sky)] hover:bg-sky-500/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Interactive Controls: RICS pill, Theme Switch, Audio */}
        <div className="flex items-center gap-2">
          <a
            href="#about-rics-section"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-pink-500/30 bg-pink-500/10 text-[var(--accent-sakura)] font-mono text-[10px] font-semibold tracking-wide hover:bg-pink-500/15 transition-colors"
            title="Joined RICS Club LPU on 11 November 2026"
          >
            <Sparkles className="w-3 h-3" />
            <span>RICS CLUB • LPU</span>
          </a>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={isPlayingAudio ? "Mute background music" : "Play background music"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] font-medium transition-colors cursor-pointer min-h-[36px] ${
              isPlayingAudio
                ? "border-sky-500/40 bg-sky-500/15 text-[var(--accent-sky)]"
                : "border-slate-400/30 bg-slate-500/5 text-[var(--text-muted)] hover:border-sky-500/40"
            }`}
          >
            {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isPlayingAudio ? "BGM ON" : "BGM OFF"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Sky Day and Twilight Mecha theme"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-[var(--accent-indigo)] hover:bg-indigo-500/20 font-mono text-[11px] font-medium transition-colors cursor-pointer min-h-[36px]"
            title="Switch between Bright Sky Day & Soft Twilight Mecha"
          >
            {theme === "sky" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{theme === "sky" ? "Twilight" : "Sky Day"}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
