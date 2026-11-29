/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProjectStat {
  name: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  type?: "website" | "youtube" | "github" | "certificate" | "other";
}

export interface Project {
  id: string;
  title: string;
  category: "Hackathons" | "Robotics" | "AI & Vision" | "Websites";
  subtitle: string;
  shortDesc: string;
  description: string;
  imageFallbackGradient: string;
  visualBadge?: string;
  images?: string[];
  video?: string;
  links?: ProjectLink[];
  stats: ProjectStat[];
  techTags: string[];
  specs: string[];
  blueprintText: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  accent: "sky" | "sakura" | "indigo" | "emerald";
  summary: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  period: string;
  location: string;
  degree: string;
  highlight: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  status: "Earned" | "Active" | "Target";
  meta: string;
  description: string;
  projectId?: string;
}
