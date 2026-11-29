/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Layers, Sparkles } from "lucide-react";
import { SkillGroups } from "../data/portfolioData";

export default function SkillsSection() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<string>("ESP32");

  const visibleGroups =
    selectedGroupId === "all"
      ? SkillGroups
      : SkillGroups.filter((g) => g.id === selectedGroupId);

  return (
    <section
      id="skills-matrix-section"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      {/* Header + Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-sakura)] mb-2">
            <Cpu className="w-4 h-4" />
            <span>02 // TECHNICAL LOADOUT</span>
          </div>
          <h2 className="font-space text-3xl sm:text-4xl font-bold text-[var(--text-main)]">
            Skills & <span className="text-[var(--accent-sky)]">Engineering Stack</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroupId("all")}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all cursor-pointer ${
              selectedGroupId === "all"
                ? "bg-sky-500 text-white border-sky-500 sky-glow"
                : "anime-panel text-[var(--text-muted)] hover:text-[var(--accent-sky)]"
            }`}
          >
            All (6)
          </button>
          {SkillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroupId(group.id)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all cursor-pointer ${
                selectedGroupId === group.id
                  ? "bg-pink-500 text-white border-pink-500 sakura-glow"
                  : "anime-panel text-[var(--text-muted)] hover:text-[var(--accent-sakura)]"
              }`}
            >
              {group.category}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Skill Inspector Bar */}
      <div className="anime-panel rounded-xl px-4 py-3 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-mono text-xs">
          <Sparkles className="w-4 h-4 text-[var(--accent-sakura)]" />
          <span className="text-[var(--text-subtle)]">ACTIVE MODULE:</span>
          <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 text-[var(--accent-sky)] font-bold">
            {selectedSkill}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-subtle)]">
          Click any skill chip below to inspect
        </span>
      </div>

      {/* Skill Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleGroups.map((group, idx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="anime-panel rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-space text-lg font-bold text-[var(--text-main)]">
                  {group.category}
                </h3>
                <Layers className="w-4 h-4 text-[var(--accent-sky)]" />
              </div>
              <p className="font-sans text-xs text-[var(--text-subtle)] leading-relaxed mb-4">
                {group.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => {
                const active = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white border-transparent shadow-sm"
                        : "bg-sky-500/8 border-sky-500/20 text-[var(--text-main)] hover:border-sky-500/50"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
