export const siteUrl = "https://arpitdev.blog";

export const personal = {
  name: "Arpit Kumar Singh",
  shortName: "Arpit Kr. Singh",
  title: "Full-Stack & GenAI Engineer",
  email: "arpitkumarsingh9470@gmail.com",
  location: "Bihar Sharif, India",
  timezone: "GMT+5:30",
  summary:
    "Full-Stack Developer with hands-on experience building scalable web applications, RESTful APIs, and microservices. Passionate about backend architecture, database design, and integrating AI into production systems.",
  education: {
    degree: "Dual Degree – B.Tech + M.Tech, Computer Science and Engineering",
    school: "IIITDM Kancheepuram, Chennai, Tamil Nadu",
    graduation: "Expected 2028",
    cgpa: "8.67 / 10",
  },
  achievements: [
    "European Rover Challenge 2025 (Remote): 4th rank globally among 100+ international teams",
    "International Rover Challenge 2025: 16th rank in global robotics competition",
    "Competitive Programming: Solved 600+ DSA problems on LeetCode, Codeforces, and CodeChef",
  ],
};

export const socialLinks = {
  github: "https://github.com/ArpitKrSingh7",
  x: "https://x.com/ArpitKrSingh7",
  linkedin: "https://www.linkedin.com/in/arpit-kumar-singh-aks100606",
  leetcode: "https://leetcode.com/u/Arpitkrsingh/",
  resume: "/MyResume.pdf",
  cal: "https://cal.com/",
};

export const experience = [
  {
    role: "Freelance Full-Stack Developer",
    company: "Pod Gear (E-Commerce & Coach Booking Platform)",
    period: "Jan 2025 – Present",
    location: "Remote",
    bullets: [
      "Architected an end-to-end e-commerce platform with a coach booking system using Next.js, TypeScript, and Tailwind CSS; served 10,000–15,000 users.",
      "Engineered backend with Node.js, MongoDB, and Redis caching; implemented OAuth 2.0 and role-based access control.",
      "Integrated Stripe for secure transactions and built an automated admin panel, reducing manual overhead by 80%.",
      "Deployed on AWS EC2 with Supabase for image storage; configured auto-scaling and monitoring.",
    ],
  },
  {
    role: "Software Team Member – Simulation",
    company: "MaRS Research Station, IIITDM Kancheepuram",
    period: "Aug 2024 – Present",
    location: "Kancheepuram, India",
    bullets: [
      "Collaborated with cross-functional teams to develop Gazebo simulation environments for rover testing under tight competition deadlines.",
      "Integrated SLAM and sensor fusion modules for localization and navigation, improving simulation reliability.",
      "Contributed to code reviews, sprint planning, and documentation to ensure scalable software architecture.",
    ],
  },
];

export const projectCategories = [
  "AI & ML",
  "Web",
  "Systems & Security",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  category: ProjectCategory;
  title: string;
  description: string;
  tags: string[];
  githubRepo?: string;
  githubUrl?: string;
  liveUrl?: string;
  thumbnail: string;
  /** Built for a client, so the code is private. */
  client?: boolean;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "kazoku",
    category: "Web",
    title: "Kazoku Japanese Grill",
    description:
      "Website for a hibachi food truck in Muscoy, California. Customers can browse the menu, order online, join the rewards programme and book catering for events.",
    tags: ["Next.js"],
    liveUrl: "https://www.kazokugrill.com/",
    thumbnail: "/thumbnails/kazoku.webp",
    client: true,
    featured: true,
  },
  {
    id: "causalpacket",
    category: "Systems & Security",
    title: "CausalPacket",
    description:
      "Upload a packet capture and find out whether a network problem is a fault, suspicious activity, or too early to call. Every finding links to the exact packets behind it. Built for the IIITDM Cybersecurity Hackathon.",
    tags: ["Next.js", "TypeScript", "Python", "FastAPI", "Scapy"],
    githubRepo: "ArpitKrSingh7/causalPacket",
    githubUrl: "https://github.com/ArpitKrSingh7/causalPacket",
    liveUrl: "https://causal-packet.vercel.app/",
    thumbnail: "/thumbnails/causalpacket.webp",
    featured: true,
  },
  {
    id: "auraspace",
    category: "Web",
    title: "AuraSpace",
    description:
      "Room planner that runs in the browser. Arrange furniture in 2D or 3D, walk through the result, or start from photos of a real room and let furniture detection draft the layout.",
    tags: ["Next.js", "TypeScript", "Three.js", "TensorFlow.js", "Zustand"],
    githubRepo: "ArpitKrSingh7/auraSpace",
    githubUrl: "https://github.com/ArpitKrSingh7/auraSpace",
    liveUrl: "https://auraspace-seven.vercel.app/",
    thumbnail: "/thumbnails/auraspace.webp",
    featured: true,
  },
  {
    id: "stengen",
    category: "Web",
    title: "Stengen Pharma",
    description:
      "Product site for a Navi Mumbai medicine company. Distributors and pharmacies can browse 17 brands by form or therapy area and ask for rates by enquiry form or WhatsApp.",
    tags: ["Next.js"],
    liveUrl: "https://stengenpharma.vercel.app/",
    thumbnail: "/thumbnails/stengen.webp",
    client: true,
    featured: true,
  },
  {
    id: "podgear",
    category: "Web",
    title: "Pod Gear Platform",
    description:
      "Freelance e-commerce and coach booking platform serving 10k–15k users. Built with Next.js, Node.js, MongoDB, Redis, Stripe, and AWS EC2.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Redis", "Stripe", "AWS"],
    thumbnail: "/thumbnails/podgear.svg",
    client: true,
    featured: true,
  },
  {
    id: "repoexplainer",
    category: "AI & ML",
    title: "RepoExplainer",
    description:
      "AI-powered codebase assistant. Paste a GitHub repo URL and ask natural-language questions. Uses Gemini to intelligently select relevant files instead of embedding the entire codebase.",
    tags: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Gemini", "RAG"],
    githubRepo: "ArpitKrSingh7/RepoExplainerBackend",
    githubUrl: "https://github.com/ArpitKrSingh7/RepoExplainerBackend",
    liveUrl: "https://repoexplainer-app.vercel.app/",
    thumbnail: "/thumbnails/repoexplainer.webp",
    featured: true,
  },
  {
    id: "leadagent",
    category: "AI & ML",
    title: "Lead Enrichment Agent",
    description:
      "Agent that reads company websites in a headless browser, decides which pages matter, and extracts schema-validated lead data with an LLM. Goes back for a second pass when fields are missing.",
    tags: ["Python", "Playwright", "Pydantic", "OpenAI SDK"],
    githubRepo: "ArpitKrSingh7/softwareBrioInternTask",
    githubUrl: "https://github.com/ArpitKrSingh7/softwareBrioInternTask",
    thumbnail: "/thumbnails/leadagent.svg",
    featured: true,
  },
  {
    id: "tubetalkai",
    category: "AI & ML",
    title: "TubeTalkAI",
    description:
      "CLI RAG assistant that lets you chat with YouTube videos. Fetches transcripts, builds a Neo4j knowledge graph and Qdrant vector store, and answers with timestamped responses via Gemini.",
    tags: ["Python", "Neo4j", "Qdrant", "RAG", "Gemini", "LangChain"],
    githubRepo: "ArpitKrSingh7/TubeTalkAi",
    githubUrl: "https://github.com/ArpitKrSingh7/TubeTalkAi",
    thumbnail: "/thumbnails/tubetalkai.svg",
    featured: false,
  },
  {
    id: "pothole",
    category: "AI & ML",
    title: "Pothole Detection Backend",
    description:
      "Microservices backend for an AI-powered pothole detection system. Express API gateway proxies sensor data to a Python FastAPI ML service running a Keras LSTM model, with PostgreSQL/Prisma storage.",
    tags: [
      "Node.js",
      "Express",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "TensorFlow",
    ],
    githubRepo: "ArpitKrSingh7/potholeBackend",
    githubUrl: "https://github.com/ArpitKrSingh7/potholeBackend",
    thumbnail: "/thumbnails/pothole.svg",
    featured: true,
  },
  {
    id: "voicecursor",
    category: "AI & ML",
    title: "VoiceBasedCursor",
    description:
      "AI voice assistant that executes shell commands and manages files using natural language. GPT-4 powered with speech-to-text, text-to-speech, MongoDB persistence, and human-in-the-loop safety.",
    tags: ["Python", "LangChain", "LangGraph", "OpenAI", "MongoDB"],
    githubRepo: "ArpitKrSingh7/VoiceBasedCursor",
    githubUrl: "https://github.com/ArpitKrSingh7/VoiceBasedCursor",
    thumbnail: "/thumbnails/voicecursor.svg",
    featured: false,
  },
  {
    id: "chatapp",
    category: "Web",
    title: "Real-Time Chat App",
    description:
      "Terminal-themed room-based chat application. Next.js 16 frontend with a native WebSocket backend, live user counts, and instant message delivery.",
    tags: ["Next.js", "React", "TypeScript", "WebSocket", "Node.js"],
    githubRepo: "ArpitKrSingh7/chatappfrontend",
    githubUrl: "https://github.com/ArpitKrSingh7/chatappfrontend",
    liveUrl: "https://chatappfrontend-rho-six.vercel.app/",
    thumbnail: "/thumbnails/chatapp.svg",
    featured: false,
  },
  {
    id: "wafbooster",
    category: "Systems & Security",
    title: "WAFBooster",
    description:
      "Research implementation that strengthens ModSecurity. Trains neural models on SQL injection payloads in a local Docker testbed, finds the ones that slip through, and generates new firewall rules to block them.",
    tags: ["Python", "PyTorch", "ModSecurity", "Docker"],
    githubRepo: "ArpitKrSingh7/WAFBooster",
    githubUrl: "https://github.com/ArpitKrSingh7/WAFBooster",
    thumbnail: "/thumbnails/wafbooster.svg",
    featured: false,
  },
  {
    id: "brainly",
    category: "Web",
    title: "Brainly",
    description:
      "Sticky-notes app with Google and email login, priorities, colours and public share links. Premium plans run on Stripe, and an AI brief summarises all your notes.",
    tags: ["Next.js", "NextAuth", "Prisma", "PostgreSQL", "Stripe", "Groq"],
    githubRepo: "ArpitKrSingh7/next-auth",
    githubUrl: "https://github.com/ArpitKrSingh7/next-auth",
    liveUrl: "https://brainly-eight-iota.vercel.app/",
    thumbnail: "/thumbnails/brainly.webp",
    featured: false,
  },
  {
    id: "zoompp",
    category: "Systems & Security",
    title: "Zoom++",
    description:
      "Desktop video conferencing over raw sockets: UDP for live audio and video, TCP for chat and control messages, plus screen sharing and peer-to-peer file transfer.",
    tags: ["Python", "Sockets", "OpenCV", "Tkinter"],
    githubRepo: "ArpitKrSingh7/ZoomPP",
    githubUrl: "https://github.com/ArpitKrSingh7/ZoomPP",
    thumbnail: "/thumbnails/zoompp.svg",
    featured: false,
  },
  {
    id: "har",
    category: "AI & ML",
    title: "Human Activity Recognition",
    description:
      "LSTM and GRU networks that classify six everyday activities, such as walking, sitting and climbing stairs, from smartphone motion sensors. Trained on the UCI HAR dataset.",
    tags: ["Python", "PyTorch", "LSTM", "GRU"],
    githubRepo: "ArpitKrSingh7/HumanActivityRecognition",
    githubUrl: "https://github.com/ArpitKrSingh7/HumanActivityRecognition",
    thumbnail: "/thumbnails/har.svg",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const skills = {
  languages: ["TypeScript", "JavaScript", "Python", "C/C++", "SQL"],
  frontend: ["React", "Next.js", "Tailwind CSS"],
  backend: [
    "Node.js",
    "Express.js",
    "FastAPI",
    "REST APIs",
    "WebSockets",
    "Microservices",
  ],
  databases: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Neo4j", "Qdrant"],
  cloudDevops: ["AWS (EC2, S3)", "Docker", "Git", "Linux"],
  ai: ["LangChain", "LangGraph", "OpenAI API", "Gemini", "RAG"],
};

export const aiAgentProfile = {
  ...personal,
  social: socialLinks,
  experience,
  projects,
  skills,
};
