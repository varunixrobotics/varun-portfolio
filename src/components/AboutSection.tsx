/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import {
  Award,
  Check,
  Compass,
  Copy,
  Globe,
  Languages,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User
} from "lucide-react";
import { PilotProfile } from "../data/portfolioData";

export default function AboutSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [activeFocus, setActiveFocus] = useState<string>(PilotProfile.focusAreas[0]);

  const handleCopy = (value: string, field: "email" | "phone") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section
      id="about-rics-section"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      {/* Section Heading */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-sky)] mb-2">
          <User className="w-4 h-4" />
          <span>01 // PILOT DOSSIER & COMMUNITY</span>
        </div>
        <h2 className="font-space text-3xl sm:text-4xl font-bold text-[var(--text-main)]">
          About Me & <span className="text-[var(--accent-sakura)]">RICS Club LPU</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Pilot Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 anime-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative"
        >
          <span className="hud-corner hud-tl" />
          <span className="hud-corner hud-br" />

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-space text-2xl font-bold text-[var(--text-main)]">
                  {PilotProfile.fullName}
                </h3>
                <p className="font-mono text-xs text-[var(--accent-sky)] font-semibold mt-0.5">
                  {PilotProfile.headline} • Reg No: {PilotProfile.registrationNo}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-500/12 border border-indigo-500/30 font-mono text-[11px] font-semibold text-[var(--accent-indigo)]">
                LPU • YEAR 1 SEM 1
              </span>
            </div>

            <p className="font-sans text-[var(--text-muted)] leading-relaxed text-sm sm:text-base mb-6">
              {PilotProfile.bio}
            </p>

            {/* Interactive Focus Areas */}
            <div className="mb-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)] mb-2.5 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[var(--accent-sky)]" />
                <span>Interactive Focus Areas (tap to highlight)</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {PilotProfile.focusAreas.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setActiveFocus(area)}
                    className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-medium border transition-all cursor-pointer ${
                      activeFocus === area
                        ? "bg-sky-500 text-white border-sky-500 sky-glow"
                        : "bg-sky-500/5 border-sky-500/25 text-[var(--text-muted)] hover:border-sky-500/50"
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Contact + Copy Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-sky-500/15">
            <button
              type="button"
              onClick={() => handleCopy(PilotProfile.email, "email")}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-sky-500/8 border border-sky-500/20 hover:border-sky-500/50 text-left transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 text-[var(--accent-sky)] flex-shrink-0" />
                <span className="font-mono text-xs text-[var(--text-main)] truncate">
                  {PilotProfile.email}
                </span>
              </div>
              {copiedField === "email" ? (
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[var(--text-subtle)] flex-shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopy(PilotProfile.phone, "phone")}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-pink-500/8 border border-pink-500/20 hover:border-pink-500/50 text-left transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Phone className="w-4 h-4 text-[var(--accent-sakura)] flex-shrink-0" />
                <span className="font-mono text-xs text-[var(--text-main)] truncate">
                  {PilotProfile.phone}
                </span>
              </div>
              {copiedField === "phone" ? (
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[var(--text-subtle)] flex-shrink-0" />
              )}
            </button>
          </div>
        </motion.div>

        {/* Right Column: RICS Club Spotlight + Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          {/* RICS Club LPU Card */}
          <div className="anime-panel rounded-2xl p-6 border-pink-500/30 bg-gradient-to-br from-pink-500/10 via-sky-500/5 to-indigo-500/10 relative">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 text-[var(--accent-sakura)] font-mono text-[11px] font-bold">
                <Award className="w-3.5 h-3.5" />
                CLUB MEMBERSHIP
              </span>
              <span className="font-mono text-[11px] font-semibold text-[var(--accent-sky)]">
                JOINED {PilotProfile.club.joinedDate.toUpperCase()}
              </span>
            </div>

            <h3 className="font-space text-xl font-bold text-[var(--text-main)] mb-1">
              {PilotProfile.club.name}
            </h3>
            <p className="font-mono text-xs text-[var(--accent-indigo)] font-medium mb-3">
              {PilotProfile.club.university}
            </p>
            <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed">
              {PilotProfile.club.description}
            </p>
          </div>

          {/* Languages & Base Coordinates */}
          <div className="anime-panel rounded-2xl p-6 flex-grow flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-indigo)] mb-3">
                <Languages className="w-4 h-4" />
                <span>Languages Spoken</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PilotProfile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/25 font-mono text-xs font-semibold text-[var(--text-main)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-sky-500/15 text-xs font-mono text-[var(--text-subtle)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-sakura)]" />
                {PilotProfile.location}
              </span>
              <a
                href={PilotProfile.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-sky)] hover:underline"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>varun-portfolio-varunix.vercel.app</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
