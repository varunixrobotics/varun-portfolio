/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from "../types";

export const ProjectsData: Project[] = [
  {
    id: "devstorm-hackathon",
    title: "Smart Home & Circuit Sim — DEVSTORM",
    category: "Hackathons",
    subtitle: "DEVSTORM • LPU Hackathon • Smart-Home Dashboard & Wokwi Simulation",
    shortDesc: "Built a smart-home automation web dashboard (Squad 0 Eden) paired with live Wokwi hardware circuit simulation; received the Devstorm Achievement Certificate.",
    description: "Developed during the DEVSTORM LPU Hackathon (Year 1, Semester 1), this project pairs an interactive smart-home automation web dashboard with real-time embedded hardware circuit simulation in Wokwi. Earned the official Devstorm Achievement Certificate, featured directly in the gallery.",
    imageFallbackGradient: "from-sky-400/20 via-indigo-400/15 to-pink-400/20",
    images: [
      "/hackaton-1 (DEVSTORM)/pics for display on screen/hackathon certificate devstorm.jpeg",
      "/hackaton-1 (DEVSTORM)/pics for display on screen/Screenshot 2026-11-27 145814.png",
      "/hackaton-1 (DEVSTORM)/pics for display on screen/Screenshot 2026-11-27 145842.png",
      "/hackaton-1 (DEVSTORM)/pics for display on screen/Screenshot 2026-11-27 145855.png",
      "/hackaton-1 (DEVSTORM)/pics for display on screen/Screenshot 2026-11-27 145914.png",
      "/hackaton-1 (DEVSTORM)/pics for display on screen/Screenshot 2026-11-27 153109.png"
    ],
    links: [
      { label: "Live Website", url: "https://squad0eden.netlify.app/", type: "website" },
      { label: "Wokwi Simulator", url: "https://wokwi.com/projects/473629205791765505", type: "other" }
    ],
    stats: [
      { name: "Event", value: "DEVSTORM LPU" },
      { name: "Credential", value: "Achievement Cert" },
      { name: "Simulation", value: "Wokwi Circuit" },
      { name: "Gallery", value: "6 Visual Captures" }
    ],
    techTags: ["DEVSTORM", "Wokwi", "Smart Home", "Netlify", "Certificate"],
    specs: [
      "Official Devstorm Achievement Certificate included in the visual gallery.",
      "Interactive smart-home web dashboard deployed live on Netlify (Squad 0 Eden).",
      "Paired with a working Wokwi embedded circuit simulation for hardware verification."
    ],
    blueprintText: "DEVSTORM.SYS // HACKATHON_01\n=============================\nTEAM: SQUAD_0_EDEN\nSTATUS: DEPLOYED_ON_NETLIFY\nSIMULATOR: WOKWI_CIRCUIT_ACTIVE\nCERTIFICATE: VERIFIED_ATTACHED"
  },
  {
    id: "code-a-thon-queue",
    title: "Smart Slot & Queue System — CODE_A_THON 2.0",
    category: "Hackathons",
    subtitle: "CODE_A_THON 2.0 • LPU Hackathon • Automated Appointment & Queue Platform",
    shortDesc: "Automated appointment and queue-management web platform for hospitals and offices, built with classmates Prabhat Yadav, Prabal Yadav, and Santhosh.",
    description: "Built together for CODE_A_THON 2.0 at LPU (Year 1, Semester 1) with classmates Prabhat Yadav, Prabal Yadav, and Santhosh. The Smart Slot Booking & Queue System streamlines hospital and office visitor scheduling with verified digital tokens. Team roles: Varun Kumar Reddy & Prabhat Yadav (Web Developers), Prabal Yadav (Information & Documentation), and Santhosh (Resources — and chatting with his girlfriend 😂🤣).",
    imageFallbackGradient: "from-indigo-400/20 via-sky-400/15 to-pink-400/20",
    images: [
      "/hackathon-2 (CODE-A-THON)/pics for screen/Screenshot 2026-11-27 153228.png",
      "/hackathon-2 (CODE-A-THON)/pics for screen/Screenshot 2026-11-27 153435.png",
      "/hackathon-2 (CODE-A-THON)/pics for screen/Screenshot 2026-11-27 153508.png",
      "/hackathon-2 (CODE-A-THON)/pics for screen/Screenshot 2026-11-27 153518.png",
      "/hackathon-2 (CODE-A-THON)/pics for screen/Screenshot 2026-11-27 153541.png",
      "/hackathon-2 (CODE-A-THON)/pics for screen/Screenshot 2026-11-27 153627.png"
    ],
    links: [
      { label: "Live Website", url: "https://code-a-thon-smart-que-line-sys.vercel.app/", type: "website" }
    ],
    stats: [
      { name: "Event", value: "CODE_A_THON 2.0" },
      { name: "Team Size", value: "4 Classmates" },
      { name: "Hosting", value: "Vercel Live" },
      { name: "Gallery", value: "6 Screen Captures" }
    ],
    techTags: ["CODE_A_THON 2.0", "Smart Queue", "Vercel", "Web App", "Hackathon"],
    specs: [
      "Varun Kumar Reddy & Prabhat Yadav — Web Developers.",
      "Prabal Yadav — Information & Documentation.",
      "Santhosh — Resources (and chatting with his girlfriend 😂🤣).",
      "Automated appointment & queue-management platform deployed on Vercel."
    ],
    blueprintText: "CODE_A_THON.APP // HACKATHON_02\n================================\nMODULE: SMART_SLOT_BOOKING_SYS\nDEVS: VARUN & PRABHAT YADAV\nDOCS: PRABAL YADAV\nRESOURCES: SANTHOSH (BUSY_CHATTING)"
  },
  {
    id: "5-axis-robotic-arm",
    title: "5-Axis 3D-Printed Robotic Arm",
    category: "Robotics",
    subtitle: "Personal R&D • Year 1, Semester 1 • Servo Kinematics & Voice Control",
    shortDesc: "Fabricated a 5-axis robotic arm using custom 3D-printed parts and SG90/MG995 servo kinematics with a voice-assistant interface.",
    description: "A personal robotics hardware R&D build from Year 1, Semester 1. Engineered from custom 3D CAD & 3D-printed mechanical linkages powered by SG90 and MG995 servo actuators, featuring coordinated inverse/forward movement sequences and an integrated voice-assistant command interface.",
    imageFallbackGradient: "from-sky-500/20 via-cyan-400/15 to-indigo-400/20",
    visualBadge: "5-AXIS KINEMATICS // SG90 + MG995",
    stats: [
      { name: "Degrees of Freedom", value: "5-Axis Articulated" },
      { name: "Actuators", value: "SG90 / MG995 Servos" },
      { name: "Fabrication", value: "3D CAD & Printing" },
      { name: "Control", value: "Voice + Sequences" }
    ],
    techTags: ["5-Axis Arm", "3D Printing", "Servo Kinematics", "ESP32/Arduino", "Voice Interface"],
    specs: [
      "Custom 3D-printed structural links designed in CAD for lightweight rigidity.",
      "Dual-tier actuation mixing high-torque MG995 base/shoulder servos with SG90 wrist servos.",
      "Programmed automated pick-and-place movement sequences.",
      "Integrated voice-assistant interface for hands-free command triggers."
    ],
    blueprintText: "ARM_5AXIS.KIN // PERSONAL_R&D\n==============================\nJOINTS: 5_ACTIVE [SG90 / MG995]\nCHASSIS: CUSTOM_3D_PRINTED\nINTERFACE: VOICE_ASSISTANT_READY\nMODE: AUTOMATED_SEQUENCES"
  },
  {
    id: "edge-ai-opencv",
    title: "Client-Side Transformer & OpenCV",
    category: "AI & Vision",
    subtitle: "Edge AI & Vision • Research Prototype • Year 1, Semester 1",
    shortDesc: "Deployed Whisper Tiny client-side, tested mobile NPU edge inference, and built OpenCV computer-vision pipelines backed by Supabase.",
    description: "An Edge AI & Computer Vision research prototype exploring low-latency on-device intelligence. Combines client-side Whisper Tiny speech transcription, mobile NPU edge inference benchmarking, and real-time OpenCV visual processing pipelines backed by Supabase.",
    imageFallbackGradient: "from-emerald-400/20 via-sky-400/15 to-indigo-500/20",
    visualBadge: "EDGE AI // WHISPER TINY + OPENCV",
    stats: [
      { name: "Speech Model", value: "Whisper Tiny" },
      { name: "Inference", value: "Client & Mobile NPU" },
      { name: "Vision", value: "OpenCV Pipelines" },
      { name: "Backend", value: "Supabase Sync" }
    ],
    techTags: ["Whisper Tiny", "OpenCV", "Edge AI", "Mobile NPU", "Supabase"],
    specs: [
      "Client-side Whisper Tiny deployment for privacy-preserving speech recognition.",
      "Tested mobile NPU hardware acceleration for real-time edge inference.",
      "Built modular OpenCV computer-vision pipelines for frame analysis.",
      "Connected telemetry and pipeline outputs to a Supabase backend."
    ],
    blueprintText: "EDGE_VISION.AI // RESEARCH_LAB\n==============================\nASR_ENGINE: WHISPER_TINY_LOCAL\nACCELERATOR: MOBILE_NPU_EDGE\nCV_PIPELINE: OPENCV_ACTIVE\nDATABASE: SUPABASE_CONNECTED"
  },
  {
    id: "cse111-helper-robot",
    title: "Hospital Helper Robot — CSE-111",
    category: "Robotics",
    subtitle: "SDG Entrepreneurship Concept Inspired by Ron's Gone Wrong",
    shortDesc: "An SDG-driven robot concept designed to assist doctors and nurses—reducing exhaustion and contamination risk without replacing human care.",
    description: "Developed as an entrepreneurship idea for CSE-111 CA-2 aligned with UN Sustainable Development Goals (SDG). Hospitals face severe challenges as nurses and doctors suffer from exhaustion and exposure to patient contamination. Inspired by the movie 'Ron's Gone Wrong', this companion helper robot supports medical staff with routine tasks and safe assistance—empowering healthcare workers without replacing them.",
    imageFallbackGradient: "from-pink-400/20 via-sky-400/15 to-indigo-400/20",
    video: "/idea for enterpinureship-CSE111 task/video for the display.mp4",
    links: [
      { label: "Live Website", url: "https://helper-robot-blue.vercel.app/", type: "website" }
    ],
    stats: [
      { name: "Course", value: "CSE-111 CA-2" },
      { name: "Focus", value: "SDG Healthcare" },
      { name: "Inspiration", value: "Ron's Gone Wrong" },
      { name: "Goal", value: "Assist, Not Replace" }
    ],
    techTags: ["Robotics Concept", "SDG", "Healthcare AI", "CSE-111", "Vercel"],
    specs: [
      "Addresses hospital staff burnout and cross-contamination risks in clinical wards.",
      "Human-centric assistive design: augments doctors and nurses rather than replacing them.",
      "Includes a live concept showcase website on Vercel and an animated display video."
    ],
    blueprintText: "HELPER_BOT.SDG // CSE111_CA2\n==============================\nMISSION: ASSIST_DOCTORS_NURSES\nINSPIRATION: RONS_GONE_WRONG\nCONTAMINATION_SHIELD: ACTIVE\nDISPLAY_FEED: MP4_VIDEO_READY"
  },
  {
    id: "che110-wetlands",
    title: "Wetland Ecosystem — CHE-110 CA-2",
    category: "Websites",
    subtitle: "Interactive Environmental Science Website & Video Project",
    shortDesc: "An educational website exploring the wetland ecosystem, created for CHE-110 CA-2 by Varun Kumar Reddy, Stepin George, and Aaroh Jaison.",
    description: "Created for the CHE-110 Environmental Studies CA-2 assignment, this interactive website breaks down the wetland ecosystem, ecological cycles, and conservation importance. Developed collaboratively by Varun Kumar Reddy, Stepin George, and Aaroh Jaison, accompanied by a full YouTube presentation and YouTube Short.",
    imageFallbackGradient: "from-emerald-400/20 via-teal-400/15 to-sky-400/20",
    images: [
      "/che110 task ca-2/pics for display/Screenshot 2026-11-27 151639.png",
      "/che110 task ca-2/pics for display/Screenshot 2026-11-27 151651.png",
      "/che110 task ca-2/pics for display/Screenshot 2026-11-27 151701.png",
      "/che110 task ca-2/pics for display/Screenshot 2026-11-27 151714.png",
      "/che110 task ca-2/pics for display/wetland_cycle_diagram.jpg"
    ],
    links: [
      { label: "Live Website", url: "https://che-wetlands.netlify.app/", type: "website" },
      { label: "YouTube Video", url: "https://youtu.be/7r2ZPf52ToI?si=97-srty0bT85o_jM", type: "youtube" },
      { label: "YouTube Short", url: "https://youtube.com/shorts/0I_I5o3Jrfk?si=cfEzYq5CaekVH_vv", type: "youtube" }
    ],
    stats: [
      { name: "Course", value: "CHE-110 CA-2" },
      { name: "Team Size", value: "3 Members" },
      { name: "Topic", value: "Wetland Ecosystem" },
      { name: "Media", value: "Site + 2 Videos" }
    ],
    techTags: ["CHE-110", "Wetland Ecosystem", "Netlify", "Team Project", "YouTube"],
    specs: [
      "Team members: Varun Kumar Reddy, Stepin George, and Aaroh Jaison.",
      "Includes interactive wetland cycle diagrams and educational sections.",
      "Paired with a full YouTube explainer video and YouTube Short."
    ],
    blueprintText: "CHE110_CA2.WEB // WETLAND_SYS\n==============================\nTEAM: VARUN, STEPIN, AAROH\nHOST: NETLIFY_LIVE\nVIDEO_LINKS: YOUTUBE + SHORTS\nASSETS: 4_SCREENS + CYCLE_DIAGRAM"
  }
];
