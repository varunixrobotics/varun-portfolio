/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Cpu, Github, Instagram, Linkedin, Mail, Phone, Youtube } from "lucide-react";
import { PilotProfile } from "../data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    const el = document.getElementById("hero-header-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="portfolio-footer-section"
      className="relative border-t border-sky-500/20 py-14 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 pb-6 border-b border-sky-500/15 gap-4">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-[var(--accent-sky)]" />
            <div className="font-space">
              <span className="font-bold tracking-tight text-[var(--text-main)] text-lg">
                {PilotProfile.fullName}
              </span>
              <span className="font-mono text-xs text-[var(--accent-sakura)] ml-2 font-bold">
                // VARUNIX ROBOTICS
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 anime-panel px-4 py-2 rounded-xl font-mono text-xs font-bold text-[var(--accent-sky)] hover:bg-sky-500 hover:text-white transition-all min-h-[42px] cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Center Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Contact & Socials */}
          <div className="space-y-3 sm:col-span-2">
            <h4 className="font-mono text-xs text-[var(--accent-sakura)] font-bold uppercase tracking-widest">
              Connect & Social Links
            </h4>
            <p className="font-sans text-sm text-[var(--text-muted)] leading-relaxed max-w-md">
              Open to robotics hardware builds, Edge AI prototypes, and campus hackathons.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`mailto:${PilotProfile.email}`}
                className="p-2.5 rounded-xl anime-panel text-[var(--text-main)] hover:text-[var(--accent-sky)]"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${PilotProfile.phone.replace(/\s+/g, "")}`}
                className="p-2.5 rounded-xl anime-panel text-[var(--text-main)] hover:text-[var(--accent-sakura)]"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={PilotProfile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl anime-panel text-[var(--text-main)] hover:text-[var(--accent-sky)]"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PilotProfile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl anime-panel text-[var(--text-main)] hover:text-[var(--accent-sky)]"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PilotProfile.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl anime-panel text-[var(--text-main)] hover:text-[var(--accent-sakura)]"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={PilotProfile.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl anime-panel text-[var(--text-main)] hover:text-[var(--accent-sakura)]"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Education & Club */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs text-[var(--accent-sky)] font-bold uppercase tracking-widest">
              Campus & Club
            </h4>
            <p className="font-sans text-sm font-semibold text-[var(--text-main)]">
              Lovely Professional University
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              B.Tech CSE (Robotics & AI)
            </p>
            <p className="font-mono text-xs text-[var(--accent-sakura)] font-semibold">
              RICS Club • Joined 11 Nov 2026
            </p>
          </div>

          {/* Direct Details */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-xs text-[var(--accent-indigo)] font-bold uppercase tracking-widest">
              Direct Contact
            </h4>
            <p className="font-mono text-xs text-[var(--text-main)] break-all">
              {PilotProfile.email}
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {PilotProfile.phone}
            </p>
            <p className="font-mono text-xs text-[var(--text-subtle)]">
              {PilotProfile.location}
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-sky-500/15 pt-6 text-center sm:text-left gap-3 font-mono text-[11px] text-[var(--text-subtle)]">
          <span>
            © {new Date().getFullYear()} {PilotProfile.fullName} ({PilotProfile.brandName})
          </span>
          <span>Reg No: {PilotProfile.registrationNo} • Built with React & Vite</span>
        </div>
      </div>
    </footer>
  );
}
