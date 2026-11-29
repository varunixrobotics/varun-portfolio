/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project } from "../types";

export const ProjectsData: Project[] = [
  {
    id: "devstorm-hackathon",
    title: "DEVSTORM Hackathon — Squad 0 Eden",
    category: "Hackathons",
    subtitle: "Hackathon Participation Certificate & Live Web Prototype",
    shortDesc: "Built and deployed the Squad 0 Eden web experience during the DEVSTORM Hackathon, earning an official participation certificate.",
    description: "Developed as part of the DEVSTORM Hackathon, Squad 0 Eden showcases rapid full-stack prototyping, responsive UI design, and live cloud deployment under hackathon time constraints. Includes official participation certification and multi-screen UI previews.",
    imageFallbackGradient: "from-cyan-950 via-slate-900 to-cyber-blue/20",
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
      { name: "Event", value: "DEVSTORM Hackathon" },
      { name: "Credential", value: "Participation Cert" },
      { name: "Hosting", value: "Netlify Live" },
      { name: "Gallery", value: "6 Visual Captures" }
    ],
    techTags: ["Hackathon", "Web Development", "Netlify", "UI/UX", "Certificate"],
    specs: [
      "Official DEVSTORM Hackathon participation certificate included in the project gallery.",
      "Deployed live on Netlify with responsive desktop and mobile layouts.",
      "Rapidly prototyped and shipped under competitive hackathon deadlines."
    ],
    blueprintText: "DEVSTORM.SYS // HACKATHON_01\n=============================\nTEAM: SQUAD_0_EDEN\nSTATUS: DEPLOYED_ON_NETLIFY\nCERTIFICATE: VERIFIED_ATTACHED\nMEDIA_ASSETS: 6_FILES_LOADED"
  },
  {
    id: "code-a-thon-queue",
    title: "CODE-A-THON — Smart Queue System",
    category: "Hackathons",
    subtitle: "Intelligent Queue & Line Management Web Application",
    shortDesc: "A smart queue line management web app built at CODE-A-THON with classmates Prabhat Yadav, Prabal Yadav, and Santhosh.",
    description: "Built together for the CODE-A-THON Hackathon with classmates Prabhat Yadav, Prabal Yadav, and Santhosh, the Smart Queue Line System digitizes physical waiting lines into a real-time, easy-to-use web interface. Team roles: Varun Kumar Reddy & Prabhat Yadav (Web Developers), Prabal Yadav (Information & Documentation), and Santhosh (Resources — and chatting with his girlfriend 😂🤣).",
    imageFallbackGradient: "from-purple-950 via-slate-900 to-cyber-purple/25",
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
      { name: "Event", value: "CODE-A-THON" },
      { name: "Team Size", value: "4 Classmates" },
      { name: "Hosting", value: "Vercel Live" },
      { name: "Gallery", value: "6 Screen Captures" }
    ],
    techTags: ["CODE-A-THON", "Queue System", "Vercel", "Web App", "Hackathon"],
    specs: [
      "Varun Kumar Reddy & Prabhat Yadav — Web Developers.",
      "Prabal Yadav — Information & Documentation.",
      "Santhosh — Resources (and chatting with his girlfriend 😂🤣).",
      "Real-time digital queue tracking interface deployed on Vercel across 6 UI screens."
    ],
    blueprintText: "CODE_A_THON.APP // HACKATHON_02\n================================\nMODULE: SMART_QUEUE_LINE_SYS\nDEVS: VARUN & PRABHAT YADAV\nDOCS: PRABAL YADAV\nRESOURCES: SANTHOSH (BUSY_CHATTING)\nSTATUS: ONLINE_ON_VERCEL"
  },
  {
    id: "che110-wetlands",
    title: "Wetland Ecosystem — CHE-110 CA-2",
    category: "Websites",
    subtitle: "Interactive Environmental Science Website & Video Project",
    shortDesc: "An educational website exploring the wetland ecosystem, created for CHE-110 CA-2 by Varun Kumar Reddy, Stepin George, and Aaroh Jaison.",
    description: "Created for the CHE-110 Environmental Studies CA-2 assignment, this interactive website breaks down the wetland ecosystem, ecological cycles, and conservation importance. Developed collaboratively by Varun Kumar Reddy, Stepin George, and Aaroh Jaison, accompanied by a full YouTube presentation and YouTube Short.",
    imageFallbackGradient: "from-emerald-950 via-slate-900 to-cyber-blue/20",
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
  },
  {
    id: "cse111-helper-robot",
    title: "Hospital Helper Robot — CSE-111",
    category: "Robotics",
    subtitle: "SDG Entrepreneurship Concept Inspired by Ron's Gone Wrong",
    shortDesc: "An SDG-driven entrepreneurship robot concept designed to assist doctors and nurses—reducing exhaustion and contamination risk without replacing human care.",
    description: "Developed as an entrepreneurship idea for CSE-111 CA-2 aligned with UN Sustainable Development Goals (SDG). Hospitals face severe challenges as nurses and doctors suffer from exhaustion and exposure to patient contamination. Inspired by the movie 'Ron's Gone Wrong', this companion helper robot supports medical staff with routine tasks and safe assistance—empowering healthcare workers without replacing them.",
    imageFallbackGradient: "from-blue-950 via-slate-900 to-cyber-blue/30",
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
  }
];
