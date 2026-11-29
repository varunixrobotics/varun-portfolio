/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  Cpu, MapPin, Mail, Phone, Globe, BookOpen,
  Code2, Eye, Box, Zap, Users, Award, Calendar, ChevronRight
} from "lucide-react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const skills = [
  { name: "C++ / Python / Embedded C", level: 82, color: "cyber-blue" },
  { name: "ESP32 / Arduino / LiPo", level: 78, color: "cyber-purple" },
  { name: "3D CAD & 3D Printing", level: 75, color: "cyber-blue" },
  { name: "OpenCV & Edge AI", level: 70, color: "cyber-purple" },
  { name: "Wokwi / ROS 2", level: 65, color: "cyber-blue" },
  { name: "DC/AC Circuits", level: 72, color: "cyber-purple" },
];

const focusAreas = [
  { icon: Cpu, label: "Robotics Hardware" },
  { icon: Eye, label: "Edge AI & Computer Vision" },
  { icon: Box, label: "3D Prototyping" },
  { icon: Zap, label: "Circuit Simulation" },
];

const education = [
  {
    institution: "Lovely Professional University",
    location: "Punjab, India",
    period: "2026 – Present",
    detail: "B.Tech CSE (Robotics & AI) · Year 1, Sem 1 · Reg: 12610029",
    logoUrl: "https://www.lpu.in/lpu-assets/images/logo/social-logo-lpu-small.svg",
    logoAlt: "LPU",
    color: "cyber-blue",
  },
  {
    institution: "Shiridi Sai Junior College & SASI",
    location: "Rajahmundry, Andhra Pradesh",
    period: "2024 – 2025",
    detail: "Intermediate (Class 11 & 12) · 940 / 1000 (94.0%)",
    logoUrl: null,
    logoAlt: "SASI",
    color: "cyber-purple",
    initials: "SS",
  },
  {
    institution: "Bhashyam EM School",
    location: "Baba Nagar, Rajahmundry",
    period: "Completed 2024",
    detail: "Secondary School (Class 10) · 540 / 600 (90.0%)",
    logoUrl: null,
    logoAlt: "BEM",
    color: "cyber-blue",
    initials: "BE",
  },
];

const clubs = [
  {
    name: "RICS Club",
    fullName: "Robotics & Innovation Club Society",
    org: "LPU",
    joined: "11 Nov 2026",
    role: "Member",
    logoUrl: null,
    initials: "RICS",
    color: "cyber-blue",
    icon: Cpu,
  },
];

const certifications = [
  { name: "Devstorm Achievement Certificate", type: "Hackathon" },
  { name: "Linux & Git Workflows", type: "Year 1 Learning Track" },
  { name: "NVIDIA DLI: AI on Jetton / Isaac Sim", type: "Planned" },
  { name: "ROS 2 for Beginners", type: "Planned" },
];

/* ─────────────────────────────────────────
   SKILL BAR — fills when in view
───────────────────────────────────────── */
interface SkillBarProps { name: string; level: number; color: string; delay: number; }
function SkillBar({ name, level, color, delay }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="font-mono text-xs text-gray-300">{name}</span>
        <span className={`font-mono text-[10px] font-bold text-${color}`}>{level}%</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color === "cyber-blue" ? "from-cyber-blue/80 to-cyber-blue" : "from-cyber-purple/80 to-cyber-purple"} shadow-sm`}
          style={{ boxShadow: color === "cyber-blue" ? "0 0 8px rgba(0,255,249,0.5)" : "0 0 8px rgba(255,0,193,0.5)" }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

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
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      id="about-section"
      className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      {/* Decorative side lines */}
      <div className="absolute top-0 left-12 w-[1px] h-full bg-gradient-to-b from-cyber-blue/10 via-transparent to-cyber-purple/10 pointer-events-none max-md:hidden" />
      <div className="absolute top-0 right-12 w-[1px] h-full bg-gradient-to-b from-cyber-purple/10 via-transparent to-cyber-blue/10 pointer-events-none max-md:hidden" />

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3 text-cyber-purple font-mono text-xs font-bold uppercase tracking-widest">
            <Users className="w-4 h-4" />
            <span>OPERATOR_PROFILE // VARUN_KUMAR</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-space font-medium text-white tracking-tight leading-none mb-4 uppercase">
            About Me
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-cyber-blue to-transparent mx-auto" />
        </motion.div>

        {/* ── Top Grid: Identity + Skills ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

          {/* Identity Card */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="cyber-panel rounded-sm p-7 relative overflow-hidden"
          >
            <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
            <span className="hud-corner hud-bl" /><span className="hud-corner hud-br" />

            {/* Anime glow aura */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-cyber-blue/5 blur-2xl pointer-events-none" />

            <div className="flex items-start gap-4 mb-6">
              {/* Avatar initials ring */}
              <div className="relative flex-shrink-0 w-16 h-16 rounded-full border-2 border-cyber-blue/60 flex items-center justify-center bg-cyber-blue/5 glow-blue">
                <span className="font-space font-bold text-xl text-cyber-blue select-none">VK</span>
                <div className="absolute inset-0 rounded-full border border-dashed border-cyber-purple/30 animate-spin" style={{ animationDuration: "12s" }} />
              </div>

              <div>
                <p className="font-mono text-[10px] text-cyber-purple uppercase tracking-widest mb-0.5">// OPERATOR</p>
                <h3 className="font-space text-2xl font-bold text-white leading-tight">
                  Padala Varun Kumar Reddy
                </h3>
                <p className="font-mono text-xs mt-1">
                  <Typewriter texts={[
                    "Robotics Hardware & Edge AI",
                    "B.Tech CSE (Robotics & AI)",
                    "1st Year @ LPU",
                    "Circuit Simulation Enthusiast",
                    "3D Printing & Prototyping",
                  ]} />
                </p>
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-2.5 mb-6 border-t border-white/5 pt-5">
              {[
                { icon: MapPin, text: "Punjab / Rajahmundry, India" },
                { icon: Phone, text: "+91 6281578796" },
                { icon: Mail, text: "varunkumarreddypadala@gmail.com" },
                { icon: Globe, text: "varun-portfolio-varunix.vercel.app" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-gray-300 font-mono text-xs">
                  <Icon className="w-3.5 h-3.5 text-cyber-blue flex-shrink-0" />
                  <span className="break-all">{text}</span>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="flex flex-wrap gap-2 border-t border-white/5 pt-5">
              {["English", "Telugu", "Hindi"].map((lang) => (
                <span key={lang} className="px-3 py-1 rounded-sm border border-cyber-blue/30 bg-cyber-blue/5 font-mono text-[10px] text-cyber-blue tracking-widest uppercase hover:bg-cyber-blue/15 hover:border-cyber-blue/60 transition-all">
                  {lang}
                </span>
              ))}
            </div>

            {/* Profile blurb */}
            <p className="mt-5 font-sans text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-5">
              First-year B.Tech CSE (Robotics and AI) student at LPU. Interested in end-to-end robotics, combining embedded electronics, 3D mechanical prototyping, circuit simulation, Python/C++ software and Edge AI vision.
            </p>
          </motion.div>

          {/* Skills Card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="cyber-panel rounded-sm p-7 relative overflow-hidden"
          >
            <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
            <span className="hud-corner hud-bl" /><span className="hud-corner hud-br" />

            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-cyber-purple/5 blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 mb-6 font-mono text-xs text-cyber-blue font-bold uppercase tracking-widest border-b border-white/5 pb-4">
              <Code2 className="w-4 h-4" />
              <span>Technical Skills</span>
            </div>

            <div className="space-y-5 mb-8">
              {skills.map(({ name, level, color }, i) => (
                <div key={name}>
                  <SkillBar name={name} level={level} color={color} delay={i * 0.1} />
                </div>
              ))}
            </div>

            {/* Focus areas */}
            <div className="border-t border-white/5 pt-5">
              <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-4">Focus Areas</p>
              <div className="grid grid-cols-2 gap-3">
                {focusAreas.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-sm border border-white/8 bg-white/3 hover:border-cyber-blue/40 hover:bg-cyber-blue/8 transition-all duration-300 group"
                  >
                    <Icon className="w-4 h-4 text-cyber-blue/60 group-hover:text-cyber-blue transition-colors" />
                    <span className="font-mono text-[10px] text-gray-400 group-hover:text-white transition-colors">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Clubs / Memberships ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-5 font-mono text-xs text-cyber-purple font-bold uppercase tracking-widest">
            <Users className="w-4 h-4" />
            <span>Club Memberships</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {clubs.map((club) => (
              <div
                key={club.name}
                className="cyber-panel rounded-sm p-5 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />
                <span className="hud-corner hud-bl" /><span className="hud-corner hud-br" />
                {/* Anime aura pulse */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-cyber-blue/5 to-transparent pointer-events-none" />

                <div className="flex items-center gap-4 mb-4">
                  {/* Logo badge */}
                  <div className="w-14 h-14 rounded-full border-2 border-cyber-blue/50 flex items-center justify-center bg-cyber-blue/8 glow-blue flex-shrink-0 group-hover:border-cyber-blue transition-colors">
                    <club.icon className="w-7 h-7 text-cyber-blue" />
                  </div>
                  <div>
                    <p className="font-space font-bold text-white text-base leading-tight">{club.name}</p>
                    <p className="font-mono text-[10px] text-gray-400">{club.fullName}</p>
                  </div>
                </div>

                <div className="space-y-1.5 font-mono text-[10px]">
                  <div className="flex items-center gap-2 text-gray-400">
                    <BookOpen className="w-3 h-3 text-cyber-blue" />
                    <span>{club.org}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-3 h-3 text-cyber-blue" />
                    <span>Joined: <span className="text-cyber-blue font-bold">{club.joined}</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <ChevronRight className="w-3 h-3 text-cyber-purple" />
                    <span>Role: <span className="text-cyber-purple font-bold">{club.role}</span></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Education Timeline ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 mb-6 font-mono text-xs text-cyber-blue font-bold uppercase tracking-widest">
            <BookOpen className="w-4 h-4" />
            <span>Education</span>
          </div>

          <div className="relative pl-6 border-l border-cyber-blue/20 space-y-7">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + idx * 0.1 }}
                className="relative"
              >
                {/* Timeline node */}
                <div className="absolute -left-[1.65rem] top-3 w-3.5 h-3.5 rounded-full border-2 border-cyber-blue bg-cyber-dark flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse" />
                </div>

                <div className="cyber-panel rounded-sm p-5 relative overflow-hidden group hover:border-cyber-blue/40 transition-all duration-300">
                  <span className="hud-corner hud-tl" /><span className="hud-corner hud-tr" />

                  <div className="flex items-start gap-4">
                    {/* Logo */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-sm border border-${edu.color}/40 bg-${edu.color}/8 flex items-center justify-center overflow-hidden`}>
                      {edu.logoUrl ? (
                        <img src={edu.logoUrl} alt={edu.logoAlt} className="w-10 h-10 object-contain" />
                      ) : (
                        <span className={`font-space font-bold text-xs text-${edu.color}`}>{edu.initials}</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h4 className="font-space font-semibold text-white text-sm leading-tight">{edu.institution}</h4>
                        <span className={`font-mono text-[9px] text-${edu.color} border border-${edu.color}/30 px-2 py-0.5 rounded whitespace-nowrap`}>{edu.period}</span>
                      </div>
                      <p className="font-mono text-[10px] text-cyber-blue mb-1">{edu.location}</p>
                      <p className="font-sans text-xs text-gray-400">{edu.detail}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Certifications ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-5 font-mono text-xs text-cyber-purple font-bold uppercase tracking-widest">
            <Award className="w-4 h-4" />
            <span>Certifications &amp; Learning</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.45 + idx * 0.07 }}
                className={`cyber-panel rounded-sm px-5 py-4 flex items-start gap-3 group hover:-translate-y-0.5 transition-transform duration-300 ${cert.type === "Planned" ? "opacity-60" : ""}`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue mt-1.5 flex-shrink-0 group-hover:bg-cyber-purple transition-colors" />
                <div>
                  <p className="font-sans text-sm text-white">{cert.name}</p>
                  <p className={`font-mono text-[10px] mt-0.5 ${cert.type === "Planned" ? "text-gray-500" : "text-cyber-blue"}`}>{cert.type}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
