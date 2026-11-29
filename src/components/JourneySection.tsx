/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Award, CheckCircle2, Eye, GraduationCap, Rocket, Sparkles } from "lucide-react";
import { CertificationsAndLearning, EducationHistory } from "../data/portfolioData";

interface JourneySectionProps {
  onOpenProjectById: (projectId: string) => void;
}

export default function JourneySection({ onOpenProjectById }: JourneySectionProps) {
  return (
    <section
      id="journey-education-section"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-indigo)] mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>04 // EDUCATION, CERTIFICATES & ROADMAP</span>
        </div>
        <h2 className="font-space text-3xl sm:text-4xl font-bold text-[var(--text-main)]">
          Academic Journey & <span className="text-[var(--accent-sky)]">Achievements</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Education Timeline */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-subtle)] mb-3">
            Education Timeline
          </h3>

          {EducationHistory.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="anime-panel rounded-2xl p-6 relative"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-500/12 border border-sky-500/30 font-mono text-[11px] font-semibold text-[var(--accent-sky)]">
                  {edu.period}
                </span>
                <span className="font-mono text-xs text-[var(--text-subtle)]">
                  {edu.location}
                </span>
              </div>

              <h4 className="font-space text-xl font-bold text-[var(--text-main)]">
                {edu.institution}
              </h4>
              <p className="font-sans text-sm font-semibold text-[var(--accent-indigo)] mt-0.5">
                {edu.degree}
              </p>
              <p className="font-mono text-xs font-bold text-[var(--accent-sakura)] mt-2">
                {edu.highlight}
              </p>
              <p className="font-sans text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                {edu.details}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Certifications, RICS Club & Target Quests */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-subtle)] mb-3">
            Clubs, Certificates & Target Quests
          </h3>

          {CertificationsAndLearning.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="anime-panel rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  {item.status === "Earned" ? (
                    <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  ) : item.status === "Active" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  ) : (
                    <Rocket className="w-4 h-4 text-[var(--accent-sakura)] flex-shrink-0" />
                  )}
                  <h4 className="font-space text-base font-bold text-[var(--text-main)]">
                    {item.title}
                  </h4>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold flex-shrink-0 ${
                    item.status === "Earned"
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      : item.status === "Active"
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : "bg-pink-500/15 text-[var(--accent-sakura)]"
                  }`}
                >
                  {item.status.toUpperCase()}
                </span>
              </div>

              <p className="font-mono text-[11px] text-[var(--accent-sky)] font-medium mb-1.5">
                {item.meta}
              </p>
              <p className="font-sans text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>

              {item.projectId && (
                <button
                  type="button"
                  onClick={() => onOpenProjectById(item.projectId!)}
                  className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/12 border border-sky-500/30 hover:bg-sky-500/20 font-mono text-[11px] font-semibold text-[var(--accent-sky)] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>
              )}
            </motion.div>
          ))}

          {/* Target Quest Banner */}
          <div className="anime-panel rounded-2xl p-4 bg-gradient-to-r from-sky-500/10 to-pink-500/10 border-pink-500/30 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[var(--accent-sakura)] flex-shrink-0" />
            <p className="font-mono text-xs text-[var(--text-main)]">
              Next Level Targets: <span className="font-bold text-[var(--accent-sky)]">NVIDIA Jetson / Isaac Sim</span> &{" "}
              <span className="font-bold text-[var(--accent-sakura)]">ROS 2</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
