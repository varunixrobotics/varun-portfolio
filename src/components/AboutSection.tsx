/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cpu, Globe, BookOpen,
  Code2, Eye, Box, Zap, Users, Award, Calendar,
  ExternalLink, Trophy, Terminal, Wrench
} from "lucide-react";

/* Static Tailwind color classes so Tailwind v4 generates all variants cleanly */
const COLOR_MAP = {
  "cyber-blue": {
    text: "text-cyber-blue",
    border: "border-cyber-blue/40",
    bg: "bg-cyber-blue",
  },
  "cyber-purple": {
    text: "text-cyber-purple",
    border: "border-cyber-purple/40",
    bg: "bg-cyber-purple",
  },
} as const;

type AccentColor = keyof typeof COLOR_MAP;

/* ─────────────────────────────────────────
   DATA (from CV + LPU / RISC)
───────────────────────────────────────── */
const skillGroups: {
  icon: typeof Terminal;
  category: string;
  items: string;
  level: number;
  color: AccentColor;
}[] = [
  {
    icon: Terminal,
    category: "Programming Languages",
    items: "C++, Python, Embedded C",
    level: 35,
    color: "cyber-blue",
  },
  {
    icon: Cpu,
    category: "Robotics & Hardware",
    items: "ESP32, Arduino, Servo Kinematics (SG90/MG995), LiPo Integration",
    level: 62,
    color: "cyber-purple",
  },
  {
    icon: Box,
    category: "Design & Fabrication",
    items: "3D CAD, 3D Printing, Mechanical Prototyping",
    level: 58,
    color: "cyber-blue",
  },
  {
    icon: Eye,
    category: "AI & Vision",
    items: "OpenCV, Edge AI, Whisper Tiny, Client-Side Transformers",
    level: 28,
    color: "cyber-purple",
  },
  {
    icon: Wrench,
    category: "Tools & Simulation",
    items: "Wokwi, Webots, ROS 2, Linux & Git Workflows",
    level: 38,
    color: "cyber-blue",
  },
  {
    icon: Zap,
    category: "Electronics",
    items: "DC/AC Circuits, Circuit Simulation (ECE131/132)",
    level: 42,
    color: "cyber-purple",
  },
];

const focusAreas = [
  { icon: Cpu, label: "Robotics Hardware" },
  { icon: Eye, label: "Edge AI & Computer Vision" },
  { icon: Box, label: "3D Prototyping" },
  { icon: Zap, label: "Circuit Simulation" },
];

const education: {
  degree: string;
  institution: string;
  url: string | null;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  detail: string;
  logoUrl: string | null;
  secondaryLogoUrl?: string;
  initials: string;
  color: AccentColor;
}[] = [
  {
    degree: "B.Tech CSE (Robotics & AI)",
    institution: "Lovely Professional University",
    url: "https://www.lpu.in/",
    location: "Phagwara, Punjab, India",
    period: "2026 – Present",
    scoreLabel: "Year 1, Semester 1",
    scoreValue: "Reg. No: 12610029",
    detail: "Coursework includes C++, Python, and DC/AC Electronics (ECE131/132).",
    logoUrl: "/logos/lpu.webp",
    initials: "LPU",
    color: "cyber-blue",
  },
  {
    degree: "Intermediate (Class XI & XII)",
    institution: "Shiridi Sai Junior College & SASI Institution",
    url: null,
    location: "Rajahmundry, Andhra Pradesh",
    period: "2024 – 2025",
    scoreLabel: "Percentage",
    scoreValue: "940 / 1000 (94.0%)",
    detail: "Class 11 at SASI Institution and Class 12 at Shiridi Sai Junior College.",
    logoUrl: "/logos/shirdi-sai.webp",
    secondaryLogoUrl: "/logos/sasi.jpg",
    initials: "SS",
    color: "cyber-purple",
  },
  {
    degree: "Secondary School (Class X)",
    institution: "Bhashyam EM School",
    url: "https://bhashyam.in/",
    location: "Baba Nagar, Rajahmundry",
    period: "Completed 2024",
    scoreLabel: "Percentage",
    scoreValue: "540 / 600 (90.0%)",
    detail: "Secondary School Certificate.",
    logoUrl: "/logos/bhashyam.webp",
    initials: "BE",
    color: "cyber-blue",
  },
];

const communities = [
  {
    name: "RISC · Robotics and Intelligent System Community",
    role: "Member",
    org: "Lovely Professional University",
    period: "11 November 2026 – Present",
    logoUrl: "/logos/risc-logo.jpg",
    links: [
      { label: "RISC on LinkedIn", url: "https://www.linkedin.com/company/risc-lpu/" },
      { label: "RISC Website", url: "https://www.risc-lpu.great-site.net/" },
    ],
  },
];

const certificates = [
  {
    title: "Devstorm Achievement Certificate",
    issuer: "DEVSTORM · LPU Hackathon",
    status: "Earned · Year 1, Sem 1",
    planned: false,
  },
  {
    title: "Linux & Git Workflows",
    issuer: "Year 1 Learning Track",
    status: "Completed",
    planned: false,
  },
  {
    title: "NVIDIA DLI: AI on Jetson / Isaac Sim",
    issuer: "NVIDIA Deep Learning Institute",
    status: "Target / Planned",
    planned: true,
  },
  {
    title: "ROS 2 for Beginners",
    issuer: "Robotics Operating System",
    status: "Target / Planned",
    planned: true,
  },
];

const hackathonsList = [
  {
    title: "DEVSTORM — Smart Home & Circuit Simulation",
    org: "LPU Hackathon · Year 1, Semester 1",
    desc: "Built Squad 0 Eden smart-home automation web dashboard paired with Wokwi hardware circuit simulation; received the Devstorm Achievement Certificate.",
    links: [
      { label: "Live Site", url: "https://squad0eden.netlify.app/" },
      { label: "Wokwi Simulator", url: "https://wokwi.com/projects/473629205791765505" },
    ],
  },
  {
    title: "CODE-A-THON 2.0 — Smart Queue & Slot Booking",
    org: "LPU Hackathon · Year 1, Semester 1",
    desc: "Developed an automated appointment and queue-management web platform with teammates Prabhat Yadav, Prabal Yadav, and Santhosh.",
    links: [
      { label: "Live Site", url: "https://code-a-thon-smart-que-line-sys.vercel.app/" },
    ],
  },
];

const activitiesList = [
  {
    title: "RISC · Robotics and Intelligent System Community",
    org: "Joined 11 November 2026 · Lovely Professional University",
    desc: "Collaborating with fellow robotics and AI builders on embedded systems, autonomous bots, and technical workshops.",
    links: [
      { label: "RISC Website", url: "https://www.risc-lpu.great-site.net/" },
    ],
  },
  {
    title: "Hospital Helper Robot — CSE-111 SDG Initiative",
    org: "Entrepreneurship CA-2 · Year 1, Semester 1",
    desc: "Designed an assistive hospital robot concept to reduce contamination risk and staff exhaustion without replacing doctors and nurses.",
    links: [
      { label: "Concept Site", url: "https://helper-robot-blue.vercel.app/" },
    ],
  },
  {
    title: "Wetland Ecosystem Explorer — CHE-110",
    org: "Environmental Studies CA-2 · Team of 3",
    desc: "Built an interactive wetland ecosystem web guide and video presentation with Stepin George and Aaroh Jaison.",
    links: [
      { label: "Live Site", url: "https://che-wetlands.netlify.app/" },
    ],
  },
];

/* ─────────────────────────────────────────
   TYPEWRITER
───────────────────────────────────────── */
function Typewriter({ texts }: { texts: string[] }) {
  const [displayed, setDisplayed] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 60);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts]);

  return (
    <span className="text-cyber-blue font-mono">
      {displayed}
      <span className="animate-pulse">█</span>
    </span>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<"hackathon" | "activities">("hackathon");

  return (
    <section
      id="about-section"
      className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      {/* Decorative side lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-gradient-to-b from-cyber-blue/10 via-transparent to-cyber-purple/10 pointer-events-none max-md:hidden" />
      <div className="absolute top-0 right-12 w-[1px] h-full bg-gradient-to-b from-cyber-purple/10 via-transparent to-cyber-blue/10 pointer-events-none max-md:hidden" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">

        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-3 text-cyber-purple font-mono text-xs font-bold uppercase tracking-widest">
            <Users className="w-4 h-4" />
            <span>OPERATOR_PROFILE // PADALA_VARUN</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-space font-medium text-white tracking-tight leading-none mb-4 uppercase">
            About &amp; Credentials
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-cyber-blue to-transparent mx-auto" />
        </motion.div>

        {/* ── 1. Profile + Skills ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Identity Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-5 anime-panel rounded-sm p-7 relative overflow-hidden"
          >
            <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
            <span className="hud-corner hud-bl" /><span className="hud-corner hud-br" />

            <div className="flex items-start gap-4 mb-6">
              <div className="relative flex-shrink-0 w-16 h-16 rounded-full border-2 border-cyber-blue/60 flex items-center justify-center bg-cyber-blue/10">
                <span className="font-space font-bold text-xl text-cyber-blue select-none">VK</span>
                <div className="absolute inset-0 rounded-full border border-dashed border-cyber-purple/40 animate-spin-slow" />
              </div>
              <div>
                <p className="font-mono text-[10px] text-cyber-purple uppercase tracking-widest mb-0.5">// PROFILE</p>
                <h3 className="font-space text-2xl font-bold text-white leading-tight">
                  Padala Varun Kumar Reddy
                </h3>
                <p className="font-mono text-xs mt-1">
                  <Typewriter texts={[
                    "Robotics Hardware & Edge AI",
                    "B.Tech CSE (Robotics & AI)",
                    "RISC Member @ LPU",
                    "Circuit & 3D Prototyping",
                  ]} />
                </p>
              </div>
            </div>

            <p className="font-sans text-sm text-gray-300 leading-relaxed mb-6">
              First-year B.Tech CSE (Robotics and AI) student at Lovely Professional University. Interested in end-to-end robotics—combining embedded electronics, 3D mechanical prototyping, circuit simulation, Python/C++ software, and Edge AI vision.
            </p>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {["English", "Telugu", "Hindi"].map((lang) => (
                <span key={lang} className="px-3 py-1 rounded-sm border border-cyber-blue/30 bg-cyber-blue/10 font-mono text-[10px] text-cyber-blue tracking-widest uppercase">
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Skills List (7 cols — clean structured rows like reference) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 anime-panel rounded-sm p-7 relative overflow-hidden"
          >
            <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
            <span className="hud-corner hud-bl" /><span className="hud-corner hud-br" />

            <div className="flex items-center gap-2 mb-6 font-mono text-xs text-cyber-blue font-bold uppercase tracking-widest border-b border-white/10 pb-3">
              <Code2 className="w-4 h-4" />
              <span>Skills &amp; Technical Stack</span>
            </div>

            <div className="space-y-4 mb-6">
              {skillGroups.map((skill, i) => {
                const Icon = skill.icon;
                const theme = COLOR_MAP[skill.color];
                return (
                  <div key={skill.category} className="group">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${theme.text} flex-shrink-0`} />
                        <span className="font-space font-semibold text-sm text-white">{skill.category}</span>
                      </div>
                      <span className="font-mono text-xs text-gray-300">{skill.items}</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${theme.bg}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-[10px] text-cyber-purple uppercase tracking-widest mb-3">Focus Areas</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {focusAreas.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 px-3 py-2 rounded-sm border border-white/10 bg-white/5 hover:border-cyber-blue/40 transition-colors">
                    <Icon className="w-3.5 h-3.5 text-cyber-blue flex-shrink-0" />
                    <span className="font-mono text-[10px] text-gray-200">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── 2. Education (with Logos, Links & Scores) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6 font-mono text-xs text-cyber-blue font-bold uppercase tracking-widest">
            <BookOpen className="w-4 h-4" />
            <span>Education</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu) => {
              const theme = COLOR_MAP[edu.color];
              return (
              <div
                key={edu.institution}
                className="anime-panel rounded-sm p-6 relative overflow-hidden flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
                <span className="hud-corner hud-bl" /><span className="hud-corner hud-br" />

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-sm border ${theme.border} bg-white/95 flex items-center justify-center overflow-hidden flex-shrink-0 p-1`}>
                      {edu.logoUrl ? (
                        <img src={edu.logoUrl} alt={edu.institution} className="w-full h-full object-contain" />
                      ) : (
                        <span className="font-space font-bold text-sm text-slate-900">{edu.initials}</span>
                      )}
                    </div>
                    {edu.secondaryLogoUrl && (
                      <div className={`w-12 h-12 rounded-sm border ${theme.border} bg-white/95 flex items-center justify-center overflow-hidden flex-shrink-0 p-1`}>
                        <img src={edu.secondaryLogoUrl} alt="SASI Institution (Class 11)" className="w-full h-full object-contain" />
                      </div>
                    )}
                    <div>
                      <span className={`font-mono text-[10px] ${theme.text} uppercase tracking-wider`}>{edu.period}</span>
                      <h4 className="font-space font-bold text-white text-base leading-snug">{edu.degree}</h4>
                    </div>
                  </div>

                  {edu.url ? (
                    <a
                      href={edu.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans font-semibold text-sm text-cyber-blue hover:underline mb-1"
                    >
                      <span>{edu.institution}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <p className="font-sans font-semibold text-sm text-cyber-purple mb-1">{edu.institution}</p>
                  )}

                  <p className="font-mono text-[11px] text-gray-400 mb-3">{edu.location}</p>
                  <p className="font-sans text-xs text-gray-300 leading-relaxed mb-4">{edu.detail}</p>
                </div>

                <div className="border-t border-white/10 pt-3 flex items-center justify-between font-mono text-xs">
                  <span className="text-gray-400">{edu.scoreLabel}:</span>
                  <span className={`font-bold ${theme.text}`}>{edu.scoreValue}</span>
                </div>
              </div>
              );
            })}
          </div>
        </motion.div>

        {/* ── 3. Technical Communities & Organisation (Timeline Style) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-6 font-mono text-xs text-cyber-purple font-bold uppercase tracking-widest">
            <Users className="w-4 h-4" />
            <span>Technical Communities &amp; Organisation</span>
          </div>

          <ol className="relative pl-6 border-l-2 border-cyber-purple/30 space-y-6">
            {communities.map((club) => (
              <li key={club.name} className="relative">
                <span className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full border-2 border-cyber-purple bg-cyber-dark flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple animate-pulse" />
                </span>

                <div className="anime-panel rounded-sm p-6 relative overflow-hidden">
                  <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
                  <span className="hud-corner hud-bl" /><span className="hud-corner hud-br" />

                  <div className="flex items-center gap-2 font-mono text-xs text-cyber-blue mb-4">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{club.period}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <img
                      src={club.logoUrl}
                      alt={club.name}
                      className="w-16 h-16 rounded-sm object-cover border border-cyber-blue/40 bg-white flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h3 className="font-space font-bold text-lg sm:text-xl text-white mb-1">
                        {club.name}
                      </h3>
                      <p className="font-mono text-xs text-gray-300 mb-3">
                        <span className="text-cyber-purple font-semibold">{club.role}</span> · {club.org}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {club.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-cyber-blue/40 bg-cyber-blue/10 hover:bg-cyber-blue/20 font-mono text-[11px] text-cyber-blue transition-colors"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* ── 4. Certificates & Learning + Activities & Hackathon Tabs ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Certificates (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2 mb-5 font-mono text-xs text-cyber-blue font-bold uppercase tracking-widest">
              <Award className="w-4 h-4" />
              <span>Certificates &amp; Learning</span>
            </div>

            <div className="space-y-3">
              {certificates.map((cert) => (
                <div
                  key={cert.title}
                  className={`anime-panel rounded-sm p-4 relative ${cert.planned ? "opacity-75" : ""}`}
                >
                  <p className="font-space font-semibold text-sm text-white">{cert.title}</p>
                  <div className="flex items-center justify-between gap-2 mt-1 font-mono text-[10px]">
                    <span className="text-gray-400">{cert.issuer}</span>
                    <span className={cert.planned ? "text-cyber-purple" : "text-cyber-blue font-bold"}>
                      {cert.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activities & Hackathon Tabs (7 cols — interactive like reference) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2 font-mono text-xs text-cyber-purple font-bold uppercase tracking-widest">
                <Trophy className="w-4 h-4" />
                <span>Activities &amp; Hackathons</span>
              </div>

              {/* Interactive Tab Switcher */}
              <div className="flex gap-2" role="tablist" aria-label="Participation category">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "hackathon"}
                  onClick={() => setActiveTab("hackathon")}
                  className={`px-4 py-1.5 rounded-sm font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                    activeTab === "hackathon"
                      ? "bg-cyber-purple/20 border-cyber-purple text-white"
                      : "bg-transparent border-white/15 text-gray-400 hover:text-white"
                  }`}
                >
                  Hackathons
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "activities"}
                  onClick={() => setActiveTab("activities")}
                  className={`px-4 py-1.5 rounded-sm font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                    activeTab === "activities"
                      ? "bg-cyber-blue/20 border-cyber-blue text-white"
                      : "bg-transparent border-white/15 text-gray-400 hover:text-white"
                  }`}
                >
                  Activities
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {(activeTab === "hackathon" ? hackathonsList : activitiesList).map((entry) => (
                  <div key={entry.title} className="anime-panel rounded-sm p-5 relative">
                    <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
                    <p className="font-mono text-[10px] text-cyber-blue uppercase tracking-wider mb-1">{entry.org}</p>
                    <h4 className="font-space font-bold text-base text-white mb-2">{entry.title}</h4>
                    <p className="font-sans text-xs text-gray-300 leading-relaxed mb-3">{entry.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {entry.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm border border-cyber-blue/35 bg-cyber-blue/10 hover:bg-cyber-blue/20 font-mono text-[10px] text-cyber-blue transition-colors"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
