/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CertificationItem, EducationItem, SkillGroup } from "../types";

export const PilotProfile = {
  fullName: "Padala Varun Kumar Reddy",
  brandName: "Varunix Robotics",
  headline: "Robotics Hardware & Edge AI",
  subheadline: "B.Tech CSE (Robotics & AI) Student at Lovely Professional University",
  bio: "First-year B.Tech CSE (Robotics & AI) student at Lovely Professional University. Passionate about end-to-end robotics—combining embedded electronics, 3D mechanical prototyping, circuit simulation, Python/C++ software, and Edge AI vision.",
  location: "Punjab / Rajahmundry, India",
  phone: "+91 6281578796",
  email: "varunkumarreddypadala@gmail.com",
  portfolioUrl: "https://varun-portfolio-varunix.vercel.app",
  registrationNo: "12610029",
  languages: ["English", "Telugu", "Hindi"],
  focusAreas: [
    "Robotics Hardware",
    "Edge AI & Computer Vision",
    "3D Prototyping",
    "Circuit Simulation"
  ],
  club: {
    name: "RICS Club — LPU",
    fullName: "Robotics & Intelligent Control Systems Club",
    joinedDate: "11 November 2026",
    university: "Lovely Professional University",
    role: "Active Member",
    description:
      "Joined the RICS Club at LPU on 11 November 2026 to collaborate on robotics hardware builds, autonomous control experiments, and campus hackathons."
  },
  links: {
    linkedin: "https://www.linkedin.com/in/padala-varun-kumar-reddy-robotics-ai",
    github: "https://github.com/varunixrobotics",
    youtube: "https://www.youtube.com/@Varunix-robotics",
    instagram: "https://www.instagram.com/varun_varunix/"
  }
};

export const SkillGroups: SkillGroup[] = [
  {
    id: "programming",
    category: "Programming",
    accent: "sky",
    summary: "Core languages for embedded firmware, robotics control, and AI scripts.",
    items: ["C++", "Python", "Embedded C"]
  },
  {
    id: "robotics-hardware",
    category: "Robotics & Hardware",
    accent: "sakura",
    summary: "Microcontrollers, servo actuation, kinematics, and portable power systems.",
    items: ["ESP32", "Arduino", "Servo Kinematics", "LiPo Integration"]
  },
  {
    id: "design-fabrication",
    category: "Design & Fabrication",
    accent: "indigo",
    summary: "Turning mechanical ideas into 3D-printed robotic frames and linkages.",
    items: ["3D CAD", "3D Printing", "Mechanical Prototyping"]
  },
  {
    id: "ai-vision",
    category: "AI & Vision",
    accent: "emerald",
    summary: "Running lightweight speech and computer-vision models directly on edge devices.",
    items: ["OpenCV", "Edge AI", "Whisper Tiny"]
  },
  {
    id: "tools-sim",
    category: "Tools & Simulation",
    accent: "sky",
    summary: "Virtual testbeds for circuits, robot physics, and modular robotics middleware.",
    items: ["Wokwi", "Webots", "ROS 2"]
  },
  {
    id: "electronics",
    category: "Electronics",
    accent: "sakura",
    summary: "Practical circuit analysis, wiring safety, and simulation validation.",
    items: ["DC/AC Circuits", "Circuit Simulation"]
  }
];

export const EducationHistory: EducationItem[] = [
  {
    id: "lpu",
    institution: "Lovely Professional University",
    period: "2026 – Present",
    location: "Punjab, India",
    degree: "B.Tech, Computer Science & Engineering (Robotics and AI)",
    highlight: "Year 1, Semester 1 • Reg No: 12610029",
    details: "Coursework includes C++, Python, and DC/AC Electronics (ECE131/132), alongside active RICS Club membership and campus hackathons."
  },
  {
    id: "intermediate",
    institution: "Shiridi Sai Junior College & SASI Institution",
    period: "2024 – 2025",
    location: "Rajahmundry, Andhra Pradesh",
    degree: "Intermediate (Class 11 & Class 12)",
    highlight: "940 / 1000 (94.0%)",
    details: "Completed Class 11 at SASI Institution and Class 12 at Shiridi Sai Junior College with strong foundations in mathematics and physics."
  },
  {
    id: "school",
    institution: "Bhashyam EM School",
    period: "Completed 2024",
    location: "Baba Nagar, Rajahmundry",
    degree: "Secondary School (Class 10)",
    highlight: "540 / 600 (90.0%)",
    details: "Completed secondary schooling with a 90.0% score."
  }
];

export const CertificationsAndLearning: CertificationItem[] = [
  {
    id: "rics-lpu",
    title: "RICS Club Member — LPU",
    status: "Active",
    meta: "Joined 11 November 2026",
    description: "Official member of the Robotics & Intelligent Control Systems community at Lovely Professional University."
  },
  {
    id: "devstorm-cert",
    title: "Devstorm Achievement Certificate",
    status: "Earned",
    meta: "DEVSTORM • LPU Hackathon",
    description: "Awarded for building the Smart Home System web dashboard paired with Wokwi hardware circuit simulation.",
    projectId: "devstorm-hackathon"
  },
  {
    id: "linux-git",
    title: "Linux & Git Workflows",
    status: "Active",
    meta: "Year 1 Learning Track",
    description: "Daily command-line development, version control, and deployment workflows."
  },
  {
    id: "nvidia-ros2",
    title: "NVIDIA DLI (Jetson / Isaac Sim) & ROS 2",
    status: "Target",
    meta: "Planned Learning Roadmap",
    description: "Next milestone targets: AI on Jetson / Isaac Sim and ROS 2 for Beginners."
  }
];
