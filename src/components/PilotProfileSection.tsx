/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cpu,
  GraduationCap,
  Award,
  Sparkles,
  Code2,
  Wrench,
  Eye,
  Terminal,
  Zap,
  Users,
  MapPin,
  Mail,
  Phone,
  Globe,
  Check,
  Copy,
  ShieldCheck,
  Rocket
} from "lucide-react";

type DossierTab = "dossier" | "skills" | "education";
type HudMode = "CYAN_SYNC" | "MAGENTA_OVERDRIVE";

interface SkillGroup {
  id: string;
  code: string;
  jpLabel: string;
  title: string;
  icon: typeof Code2;
  syncLevel: number;
  items: string[];
  note: string;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    code: "SYS_01",
    jpLabel: "プログラム",
    title: "Programming",
    icon: Code2,
    syncLevel: 92,
    items: ["C++", "Python", "Embedded C"],
    note: "Core firmware, algorithmic logic, and robotics control scripting."
  },
  {
    id: "robotics",
    code: "SYS_02",
    jpLabel: "ロボティクス",
    title: "Robotics & Hardware",
    icon: Cpu,
    syncLevel: 95,
    items: ["ESP32", "Arduino", "Servo Kinematics", "LiPo Integration"],
    note: "End-to-end embedded actuation, power distribution, and microcontroller control."
  },
  {
    id: "fabrication",
    code: "SYS_03",
    jpLabel: "造形設計",
    title: "Design & Fabrication",
    icon: Wrench,
    syncLevel: 88,
    items: ["3D CAD", "3D Printing", "Mechanical Prototyping"],
    note: "Custom structural chassis, joints, and rapid physical iteration."
  },
  {
    id: "ai-vision",
    code: "SYS_04",
    jpLabel: "人工知能",
    title: "AI & Vision",
    icon: Eye,
    syncLevel: 86,
    items: ["OpenCV", "Edge AI", "Whisper Tiny"],
    note: "On-device vision pipelines, voice interfaces, and edge inference."
  },
  {
    id: "simulation",
    code: "SYS_05",
    jpLabel: "シミュレーション",
    title: "Tools & Simulation",
    icon: Terminal,
    syncLevel: 90,
    items: ["Wokwi", "Webots", "ROS 2"],
    note: "Virtual circuit validation, physics simulation, and robotics middleware."
  },
  {
    id: "electronics",
    code: "SYS_06",
    jpLabel: "電子回路",
    title: "Electronics",
    icon: Zap,
    syncLevel: 89,
    items: ["DC/AC Circuits", "Circuit Simulation"],
    note: "Foundational analog/digital circuits and hardware diagnostics."
  }
];

const EDUCATION_LIST = [
  {
    institution: "Lovely Professional University",
    location: "Punjab, India",
    period: "2026 – Present",
    degree: "B.Tech, Computer Science and Engineering (Robotics and AI)",
    details: "Currently in Year 1, Semester 1. Coursework includes C++, Python, and DC/AC Electronics (ECE131/132).",
    badge: "ACTIVE // Y1 SEM 1"
  },
  {
    institution: "Shiridi Sai Junior College & SASI Institution",
    location: "Rajahmundry, Andhra Pradesh",
    period: "2024 – 2025",
    degree: "Intermediate (Class 11 & 12)",
    details: "Score: 940 / 1000 (94.0%). Class 11 at SASI Institution and Class 12 at Shiridi Sai Junior College.",
    badge: "94.0%"
  },
  {
    institution: "Bhashyam EM School",
    location: "Baba Nagar, Rajahmundry",
    period: "Completed 2024",
    degree: "Secondary School (Class 10)",
    details: "Score: 540 / 600 (90.0%).",
    badge: "90.0%"
  }
];

export default function PilotProfileSection() {
  const [activeTab, setActiveTab] = useState<DossierTab>("dossier");
  const [hudMode, setHudMode] = useState<HudMode>("CYAN_SYNC");
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILL_GROUPS[0].id);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const isOverdrive = hudMode === "MAGENTA_OVERDRIVE";
  const accentText = isOverdrive ? "text-cyber-purple" : "text-cyber-blue";
  const accentBorder = isOverdrive ? "border-cyber-purple/45" : "border-cyber-blue/45";
  const accentBg = isOverdrive ? "bg-cyber-purple/15" : "bg-cyber-blue/15";
  const accentGlow = isOverdrive ? "glow-purple" : "glow-blue";

  const selectedSkill = SKILL_GROUPS.find((s) => s.id === selectedSkillId) ?? SKILL_GROUPS[0];

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <section
      id="pilot-dossier-section"
      className="relative w-full py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-white/5"
    >
      {/* Subtle Anime-Mecha Grid & Speedline Backdrop */}
      <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />
      <div className="absolute inset-0 anime-speedlines opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Anime Katakana & Interactive HUD Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className={`flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest mb-2 ${accentText}`}>
              <Sparkles className="w-4 h-4" />
              <span>パイロット・ファイル // ANIME_MECHA_DOSSIER</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-space font-medium text-white tracking-tight uppercase">
              Padala Varun Kumar Reddy
            </h2>
            <p className="font-mono text-xs sm:text-sm text-gray-400 mt-2 tracking-wider">
              ROBOTICS HARDWARE & EDGE AI // B.TECH CSE (ROBOTICS & AI) @ LPU
            </p>
          </div>

          {/* Interactive HUD Sync Mode Switch */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setHudMode("CYAN_SYNC")}
              className={`px-3.5 py-2 rounded-sm font-mono text-[10px] tracking-widest uppercase border transition-all min-h-[40px] ${
                !isOverdrive
                  ? "bg-cyber-blue/20 border-cyber-blue text-cyber-blue glow-blue"
                  : "bg-transparent border-white/15 text-gray-400 hover:text-white"
              }`}
            >
              SYNC // CYAN
            </button>
            <button
              type="button"
              onClick={() => setHudMode("MAGENTA_OVERDRIVE")}
              className={`px-3.5 py-2 rounded-sm font-mono text-[10px] tracking-widest uppercase border transition-all min-h-[40px] ${
                isOverdrive
                  ? "bg-cyber-purple/20 border-cyber-purple text-cyber-purple glow-purple"
                  : "bg-transparent border-white/15 text-gray-400 hover:text-white"
              }`}
            >
              OVERDRIVE // NEO
            </button>
          </div>
        </div>

        {/* RICS Club Highlight Banner + Quick Status Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mb-10 p-5 sm:p-6 rounded-sm cyber-panel anime-chamfer border ${accentBorder} flex flex-col lg:flex-row lg:items-center justify-between gap-5`}
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className={`p-3 rounded-sm border ${accentBorder} ${accentBg} ${accentText} shrink-0`}>
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1">
                <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm border ${accentBorder} ${accentBg} ${accentText} tracking-widest uppercase`}>
                  クラブ活動 // CLUB_UNIT
                </span>
                <span className="font-mono text-[10px] text-emerald-400 border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 rounded-sm tracking-wider uppercase">
                  ACTIVE MEMBER
                </span>
              </div>
              <h3 className="font-space text-lg sm:text-xl text-white font-semibold">
                RICS Club — Lovely Professional University (LPU)
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-300 mt-0.5">
                Joined on <span className={`font-mono font-bold ${accentText}`}>11 November 2026</span> • Collaborating on robotics, hardware prototyping, and Edge AI initiatives.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span className="px-3 py-1.5 rounded-sm bg-white/5 border border-white/10 text-gray-300">
              REG NO: <span className="text-white font-bold">12610029</span>
            </span>
            <span className="px-3 py-1.5 rounded-sm bg-white/5 border border-white/10 text-gray-300">
              LANGUAGES: <span className="text-white">EN • TE • HI</span>
            </span>
          </div>
        </motion.div>

        {/* Interactive Dossier Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
          {[
            { id: "dossier" as DossierTab, label: "01 // PILOT PROFILE", jp: "プロフィール" },
            { id: "skills" as DossierTab, label: "02 // TECH MATRIX", jp: "スキル" },
            { id: "education" as DossierTab, label: "03 // ACADEMY & CERTS", jp: "学歴・資格" }
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-sm font-mono text-xs tracking-widest uppercase border transition-all min-h-[44px] flex items-center gap-2 ${
                  active
                    ? `${accentBg} ${accentBorder} ${accentText} ${accentGlow}`
                    : "bg-transparent border-white/10 text-gray-400 hover:text-white hover:border-white/30"
                }`}
              >
                <span className="text-[10px] opacity-70 max-sm:hidden">{tab.jp}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "dossier" && (
            <motion.div
              key="dossier"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left: Bio & Focus Areas */}
              <div className="lg:col-span-7 cyber-panel p-6 sm:p-8 rounded-sm relative">
                <span className="hud-corner hud-tl" />
                <span className="hud-corner hud-tr" />
                <span className="hud-corner hud-bl" />
                <span className="hud-corner hud-br" />

                <p className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${accentText}`}>
                  MISSION_BRIEF // CV_SUMMARY
                </p>
                <p className="font-sans text-gray-200 text-base sm:text-lg leading-relaxed mb-6">
                  First-year B.Tech CSE (Robotics and AI) student at Lovely Professional University. Interested in end-to-end robotics—combining embedded electronics, 3D mechanical prototyping, circuit simulation, Python/C++ software, and Edge AI vision.
                </p>

                <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-3">
                  CORE FOCUS AREAS
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Robotics Hardware",
                    "Edge AI & Computer Vision",
                    "3D Prototyping",
                    "Circuit Simulation"
                  ].map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-sm bg-white/5 border border-white/10 hover:border-cyber-blue/40 transition-colors"
                    >
                      <span className={`w-2 h-2 rounded-full ${isOverdrive ? "bg-cyber-purple" : "bg-cyber-blue"}`} />
                      <span className="font-mono text-xs text-gray-200">{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Interactive Contact & Quick Copy Deck */}
              <div className="lg:col-span-5 cyber-panel p-6 sm:p-8 rounded-sm relative flex flex-col justify-between gap-4">
                <span className="hud-corner hud-tl" />
                <span className="hud-corner hud-br" />

                <div>
                  <p className={`font-mono text-[10px] uppercase tracking-widest mb-4 ${accentText}`}>
                    COMMS_UPLINK // CLICK TO COPY
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 p-3 rounded-sm bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3 min-w-0">
                        <MapPin className={`w-4 h-4 shrink-0 ${accentText}`} />
                        <span className="font-mono text-xs text-gray-200 truncate">Punjab / Rajahmundry, India</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy("email", "varunkumarreddypadala@gmail.com")}
                      className="w-full flex items-center justify-between gap-2 p-3 rounded-sm bg-white/5 border border-white/10 hover:border-cyber-blue/50 transition-colors text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Mail className={`w-4 h-4 shrink-0 ${accentText}`} />
                        <span className="font-mono text-xs text-gray-200 truncate">varunkumarreddypadala@gmail.com</span>
                      </div>
                      {copiedField === "email" ? (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy("phone", "+91 6281578796")}
                      className="w-full flex items-center justify-between gap-2 p-3 rounded-sm bg-white/5 border border-white/10 hover:border-cyber-blue/50 transition-colors text-left"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Phone className={`w-4 h-4 shrink-0 ${accentText}`} />
                        <span className="font-mono text-xs text-gray-200">+91 6281578796</span>
                      </div>
                      {copiedField === "phone" ? (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                      )}
                    </button>

                    <a
                      href="https://varun-portfolio-varunix.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between gap-2 p-3 rounded-sm bg-white/5 border border-white/10 hover:border-cyber-blue/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Globe className={`w-4 h-4 shrink-0 ${accentText}`} />
                        <span className="font-mono text-xs text-gray-200 truncate">varun-portfolio-varunix.vercel.app</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "skills" && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left: Clickable Skill Module Selector */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {SKILL_GROUPS.map((group) => {
                  const Icon = group.icon;
                  const isSelected = group.id === selectedSkill.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setSelectedSkillId(group.id)}
                      className={`p-4 rounded-sm border text-left transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? `${accentBg} ${accentBorder} ${accentGlow}`
                          : "bg-white/5 border-white/10 hover:border-white/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${isSelected ? accentText : "text-gray-400"}`} />
                        <div>
                          <p className="font-mono text-[9px] text-gray-400 tracking-widest">
                            {group.code} // {group.jpLabel}
                          </p>
                          <p className="font-space text-sm sm:text-base font-medium text-white">
                            {group.title}
                          </p>
                        </div>
                      </div>
                      <span className={`font-mono text-xs font-bold ${isSelected ? accentText : "text-gray-500"}`}>
                        {group.syncLevel}%
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Interactive Skill Inspector Panel */}
              <div className="lg:col-span-7 cyber-panel p-6 sm:p-8 rounded-sm relative flex flex-col justify-between">
                <span className="hud-corner hud-tl" />
                <span className="hud-corner hud-tr" />
                <span className="hud-corner hud-bl" />
                <span className="hud-corner hud-br" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-mono text-xs uppercase tracking-widest ${accentText}`}>
                      {selectedSkill.code} // {selectedSkill.jpLabel}
                    </span>
                    <span className="font-mono text-xs text-gray-400">
                      NEURAL SYNC: <strong className="text-white">{selectedSkill.syncLevel}%</strong>
                    </span>
                  </div>

                  <h3 className="font-space text-2xl sm:text-3xl text-white font-semibold mb-3">
                    {selectedSkill.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
                    {selectedSkill.note}
                  </p>

                  {/* Animated Sync Meter */}
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-8">
                    <motion.div
                      key={selectedSkill.id}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedSkill.syncLevel}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple"
                    />
                  </div>

                  <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-3">
                    EQUIPPED MODULES
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedSkill.items.map((item) => (
                      <span
                        key={item}
                        className={`px-3.5 py-2 rounded-sm border ${accentBorder} ${accentBg} font-mono text-xs text-white tracking-wider`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "education" && (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Education Timeline */}
              <div className="lg:col-span-7 space-y-4">
                {EDUCATION_LIST.map((edu) => (
                  <div key={edu.institution} className="cyber-panel p-5 sm:p-6 rounded-sm relative">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <GraduationCap className={`w-4 h-4 ${accentText}`} />
                        <span className="font-mono text-[10px] text-gray-400 uppercase tracking-wider">
                          {edu.location} • {edu.period}
                        </span>
                      </div>
                      <span className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-sm border ${accentBorder} ${accentBg} ${accentText}`}>
                        {edu.badge}
                      </span>
                    </div>
                    <h4 className="font-space text-lg sm:text-xl text-white font-semibold">
                      {edu.institution}
                    </h4>
                    <p className={`font-mono text-xs mt-1 ${accentText}`}>{edu.degree}</p>
                    <p className="font-sans text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>

              {/* Certifications & Learning Track */}
              <div className="lg:col-span-5 cyber-panel p-6 rounded-sm relative flex flex-col gap-5">
                <span className="hud-corner hud-tl" />
                <span className="hud-corner hud-br" />

                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <Award className={`w-5 h-5 ${accentText}`} />
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                    CERTIFICATIONS & LEARNING TRACK
                  </h4>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-sm bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span className="font-space text-sm font-semibold text-white">
                        Devstorm Achievement Certificate
                      </span>
                    </div>
                    <p className="font-sans text-xs text-gray-300">
                      Hackathon achievement certificate for smart-home automation & circuit simulation.
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <Terminal className={`w-4 h-4 ${accentText}`} />
                      <span className="font-space text-sm font-semibold text-white">
                        Linux & Git Workflows
                      </span>
                    </div>
                    <p className="font-sans text-xs text-gray-300">
                      Year 1 core developer & version-control learning track.
                    </p>
                  </div>

                  <div className="p-4 rounded-sm bg-white/5 border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <Rocket className="w-4 h-4 text-cyber-purple" />
                      <span className="font-space text-sm font-semibold text-white">
                        Planned Learning Targets
                      </span>
                    </div>
                    <p className="font-sans text-xs text-gray-300">
                      NVIDIA DLI (AI on Jetson / Isaac Sim) & ROS 2 for Beginners.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
