/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  Bot,
  Cpu,
  Eye,
  Hand,
  MapPin,
  Sliders,
  Sparkles,
  Award,
  Volume2,
  VolumeX
} from "lucide-react";
import ParticlesCanvas from "./ParticlesCanvas";
import { PilotProfile } from "../data/portfolioData";

interface HeroProps {
  onEnter: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

type BotMode = "WAVE" | "SCAN" | "ARM" | "RICS";

const BOT_MODES: Record<
  BotMode,
  {
    label: string;
    status: string;
    log: string;
    baseAngle: number;
    elbowAngle: number;
    wristAngle: number;
  }
> = {
  WAVE: {
    label: "Greet",
    status: "UNIT READY // KONNICHIWA!",
    log: "Welcome to Padala Varun's Robotics & Edge AI portfolio!",
    baseAngle: -18,
    elbowAngle: 28,
    wristAngle: -15
  },
  SCAN: {
    label: "Edge Vision",
    status: "OPENCV + WHISPER TINY",
    log: "Scanning environment via lightweight client-side Edge AI.",
    baseAngle: 12,
    elbowAngle: -22,
    wristAngle: 18
  },
  ARM: {
    label: "5-Axis Arm",
    status: "SG90 / MG995 KINEMATICS",
    log: "Executing custom 3D-printed 5-axis trajectory sequence.",
    baseAngle: -32,
    elbowAngle: 42,
    wristAngle: 25
  },
  RICS: {
    label: "RICS Club",
    status: "LPU RICS • 11 NOV 2026",
    log: "Active member of RICS Club at Lovely Professional University.",
    baseAngle: 24,
    elbowAngle: -14,
    wristAngle: -20
  }
};

export default function Hero({ onEnter, isPlayingAudio, onToggleAudio }: HeroProps) {
  const [logoLoaded, setLogoLoaded] = useState(true);
  const [botMode, setBotMode] = useState<BotMode>("WAVE");
  const [customServoAngle, setCustomServoAngle] = useState<number>(0);

  const activeMode = BOT_MODES[botMode];
  const effectiveShoulder = activeMode.baseAngle + customServoAngle * 0.45;
  const effectiveElbow = activeMode.elbowAngle - customServoAngle * 0.35;

  return (
    <section
      id="hero-header-section"
      className="relative w-full min-h-[calc(100vh-76px)] flex items-center justify-center py-10 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Gentle Floating Anime Sakura / Geometric Particle Field */}
      <ParticlesCanvas />

      {/* Subtle blueprint grid */}
      <div className="absolute inset-0 anime-grid opacity-70 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Anime Brand, Identity & Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Status Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/35 text-[var(--accent-sky)] font-mono text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>AVAILABLE FOR COLLABS & HACKATHONS</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/12 border border-pink-500/30 text-[var(--accent-sakura)] font-mono text-[11px] font-semibold">
              <Award className="w-3.5 h-3.5" />
              <span>RICS CLUB LPU • JOINED 11 NOV 2026</span>
            </span>
          </div>

          {/* Clean Anime Logo Frame (No flickering glitch clones) */}
          {logoLoaded && (
            <div className="mb-5 w-full max-w-[440px] rounded-2xl bg-[#f4f7fd]/90 border border-sky-500/25 px-4 py-2.5 shadow-sm">
              <img
                src="/log.png"
                alt="Varunix Robotics Anime Logo"
                onError={() => setLogoLoaded(false)}
                className="w-full h-24 sm:h-28 object-contain select-none"
                draggable="false"
              />
            </div>
          )}

          {/* Pilot Name & Title */}
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[var(--accent-indigo)] font-bold mb-2">
            // UNIT_PILOT: {PilotProfile.fullName.toUpperCase()}
          </p>
          <h1 className="font-space text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[var(--text-main)] leading-[1.08] mb-4">
            Building{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-indigo-500 to-pink-500">
              Robotics Hardware
            </span>{" "}
            &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-sky-500">
              Edge AI
            </span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed mb-6">
            {PilotProfile.bio}
          </p>

          {/* Quick Info Row */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--text-subtle)] mb-7">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-sakura)]" />
              {PilotProfile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[var(--accent-sky)]" />
              B.Tech CSE (Robotics & AI) • Year 1 Sem 1
            </span>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              id="enter-experience-btn"
              type="button"
              onClick={onEnter}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white font-space font-semibold text-sm sm:text-base tracking-wide sky-glow transition-all active:scale-95 cursor-pointer min-h-[46px]"
            >
              <span>Explore My Projects</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href="#about-rics-section"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl anime-panel text-[var(--text-main)] hover:text-[var(--accent-sakura)] font-space font-semibold text-sm sm:text-base transition-all active:scale-95 min-h-[46px]"
            >
              <Sparkles className="w-4 h-4 text-[var(--accent-sakura)]" />
              <span>Pilot Dossier & CV</span>
            </a>

            <button
              type="button"
              onClick={onToggleAudio}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl anime-panel font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-sky)] transition-all cursor-pointer min-h-[46px]"
            >
              {isPlayingAudio ? (
                <>
                  <Volume2 className="w-4 h-4 text-[var(--accent-sky)]" />
                  <span>BGM Playing</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Play Theme BGM</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right Column: Interactive Anime Mecha-Arm Companion Deck */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="anime-panel rounded-2xl p-5 sm:p-6 relative overflow-hidden">
            <span className="hud-corner hud-tl" />
            <span className="hud-corner hud-tr" />
            <span className="hud-corner hud-bl" />
            <span className="hud-corner hud-br" />

            {/* Console Header */}
            <div className="flex items-center justify-between border-b border-sky-500/20 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[var(--accent-sky)]" />
                <span className="font-mono text-xs font-bold tracking-wider text-[var(--text-main)]">
                  VARUNIX_COMPANION // INTERACTIVE
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                LIVE SIM
              </span>
            </div>

            {/* Interactive SVG 5-Axis Robotic Arm + Anime Chibi Telemetry */}
            <div className="relative h-56 rounded-xl bg-gradient-to-br from-sky-500/10 via-indigo-500/10 to-pink-500/10 border border-sky-500/20 flex items-center justify-center overflow-hidden mb-4">
              <div className="absolute inset-0 anime-grid-dots opacity-80 pointer-events-none" />

              {/* Top HUD readout */}
              <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-[var(--text-subtle)]">
                <span className="font-semibold text-[var(--accent-sky)]">{activeMode.status}</span>
                <span>SERVO: {Math.round(effectiveShoulder)}° / {Math.round(effectiveElbow)}°</span>
              </div>

              {/* Animated SVG Articulated Arm */}
              <svg
                viewBox="0 0 260 170"
                className="w-full h-44 drop-shadow-sm"
                aria-label="Interactive 5-Axis Robotic Arm Visualizer"
              >
                {/* Base Platform */}
                <rect x="85" y="142" width="90" height="14" rx="5" fill="#0284c7" opacity="0.22" stroke="#0284c7" strokeWidth="1.5" />
                <rect x="108" y="128" width="44" height="16" rx="4" fill="#4f46e5" opacity="0.85" />
                <circle cx="130" cy="130" r="5" fill="#f472b6" />

                {/* Shoulder Joint + Lower Arm */}
                <g
                  style={{
                    transformOrigin: "130px 130px",
                    transform: `rotate(${effectiveShoulder}deg)`,
                    transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                  }}
                >
                  <rect x="123" y="72" width="14" height="58" rx="7" fill="#0ea5e9" />
                  <circle cx="130" cy="74" r="8" fill="#f1f5fd" stroke="#0284c7" strokeWidth="2.5" />

                  {/* Elbow Joint + Upper Arm */}
                  <g
                    style={{
                      transformOrigin: "130px 74px",
                      transform: `rotate(${effectiveElbow}deg)`,
                      transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                    }}
                  >
                    <rect x="124" y="30" width="12" height="44" rx="6" fill="#ec4899" />
                    <circle cx="130" cy="30" r="6.5" fill="#f1f5fd" stroke="#db2777" strokeWidth="2.5" />

                    {/* Wrist / Gripper */}
                    <g
                      style={{
                        transformOrigin: "130px 30px",
                        transform: `rotate(${activeMode.wristAngle}deg)`,
                        transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
                      }}
                    >
                      <path
                        d="M122 26 L116 14 L122 10 M138 26 L144 14 L138 10"
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="130" cy="18" r="3" fill="#fbbf24" />
                    </g>
                  </g>
                </g>
              </svg>

              {/* Speech bubble */}
              <div className="absolute bottom-2.5 left-3 right-3 px-3 py-1.5 rounded-lg bg-[var(--bg-surface-strong)]/90 border border-sky-500/20 font-sans text-xs text-[var(--text-main)] text-center shadow-sm">
                {activeMode.log}
              </div>
            </div>

            {/* Interactive Mode Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {(
                [
                  { id: "WAVE", icon: Hand },
                  { id: "SCAN", icon: Eye },
                  { id: "ARM", icon: Cpu },
                  { id: "RICS", icon: Sparkles }
                ] as { id: BotMode; icon: typeof Hand }[]
              ).map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBotMode(id)}
                  className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border font-mono text-[11px] font-semibold transition-all cursor-pointer min-h-[38px] ${
                    botMode === id
                      ? "bg-sky-500 text-white border-sky-500 sky-glow"
                      : "bg-sky-500/5 border-sky-500/25 text-[var(--text-muted)] hover:border-sky-500/50 hover:text-[var(--accent-sky)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{BOT_MODES[id].label}</span>
                </button>
              ))}
            </div>

            {/* Interactive Manual Servo Slider */}
            <div className="rounded-xl bg-sky-500/5 border border-sky-500/20 p-3">
              <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)] font-medium">
                  <Sliders className="w-3.5 h-3.5 text-[var(--accent-sakura)]" />
                  Manual Servo Offset
                </span>
                <span className="text-[var(--accent-sky)] font-bold">
                  {customServoAngle > 0 ? `+${customServoAngle}°` : `${customServoAngle}°`}
                </span>
              </div>
              <input
                type="range"
                min={-60}
                max={60}
                value={customServoAngle}
                onChange={(e) => setCustomServoAngle(Number(e.target.value))}
                aria-label="Adjust robotic arm servo offset angle"
                className="w-full accent-sky-500 cursor-pointer"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
