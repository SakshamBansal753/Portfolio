const navLinks = [
 {
	id: "hero",
	title: "Home",
 },
 {
	id: "about",
	title: "About Us",
 },
 {
	id: "achievements",
	title: "Achievements",
 },
 {
	id: "projects",
	title: "Projects",
 },
 {
	id:"hobbies",
	title:"Hobbies"
 },
 {
	id: "contact",
	title: "Contact",
 },
];
const skillCategories = [
  "React",
  "Frontend Development",
  "Python",
  "Machine Learning",
  "Deep Learning",
  "Tailwind CSS",
  "Freelancing",
  "Artificial Intelligence",
  "Three.js",
  "TanStack Query",
  "Clerk",
  "Firebase",
  "C++",
  "Data Structures & Algorithms",
  "C",
  "Academics",
  "n8n",
  "Agentic AI",
  "Langchain",
  "RAG",
  "BCI",
  "EEG",
  "EMG",
  "Generative AI",
  "Unity",
  "AR/VR",
  "Hardware",
  "ESP32",
  "Temp"
];


const profileLists = [
 {
	imgPath: "/images/profile1.png",
 },
 {
	imgPath: "/images/profile2.png",
 },
 {
	imgPath: "/images/profile3.png",
 },
 {
	imgPath: "/images/profile4.png",
 },
];







const socials = [
 {
	name: "Instagram",
	icon: "/images/insta.png",
	url: "https://www.instagram.com/sa_ksham1919/",
 },
 {
	name: "Linkedin (Twitter)",
	icon: "/images/link.jpg",
	url: "https://www.linkedin.com/in/saksham-bansal-58123333a/",
 },
 {
	name: "Github",
	icon: "/images/gith.png",
	url: "https://github.com/SakshamBansal753",
 },
 {
  name:"X",
  icon:"/images/x.png",
  url:"https://x.com/kanha_saksham"
 }
];

 const projects = [
      {
    id: 1,

    title: "GitAI (gitai-assistant)",

    description:
      "Open-source agentic AI CLI & Python SDK published on PyPI that turns natural language into deterministic Git and GitHub operations across 12 isolated FastMCP stdio tools — featuring Groq 5-model failover, zero-secret Clerk OAuth2 via Cloudflare Worker proxy, AES-128 Fernet SQLite storage, and hardened input/XSS/CSRF/path-traversal guards.",

    type: "AGENTIC AI",

    tech: [
      "Python",
      "LangChain",
      "FastMCP",
      "Groq",
      "Git",
      "ChromaDB",
      "SQLAlchemy",
      "Cloudflare Workers",
    ],

    image:
      "/images/GITAI.png",

    githubLink:
      "https://github.com/SakshamBansal753/gitai",

    projectLink:
      "https://gitai-website.vercel.app/",
  },
  {
    id: 2,
    title: "Redefine Gaming Website",

    description:
      "Built and created an animated website for a gaming platform named Redefine with immersive UI interactions and smooth modern animations.",

    type: "FRONTEND",

    tech: [
      "React",
      "Three.js",
      "GSAP",
      "Tailwind",
    ],

    image:
      "/images/redefine.png",

    githubLink:
      "https://github.com/SakshamBansal753/Cool-Frontend/tree/main/Redefine",

    projectLink:
      "https://cool-frontend-94k9.vercel.app/",
  },
 
  {
    id: 6,

    title: "Automated Wheelchair",

    description:
      "A Unity-based 3D wheelchair simulation integrating Brain-Computer Interface (BCI), cognitive intent recognition, and UDP communication to explore intelligent assistive mobility systems.",

    type: "Brain Computing Interface + Hardware",

    tech: [
      "Unity",
      "BCI",
      "Python",
      "Jupiter",
      "Blender",
      "Hardware",
      "ESP32",
      "Jetsen"
    ],

    image:
      "/images/wheelchair.jpeg",

    githubLink:
      "https://github.com/SakshamBansal753/Automated-Wheelchair",

    projectLink:
      "https://github.com/SakshamBansal753/Automated-Wheelchair/blob/main/demo.mp4",
  },
   {
    id: 7,

    title: "Automated Robot Finger ",

    description:
      "This project focuses on developing an automated robotic finger controlled using EMG (Electromyography) signals.The system captures muscle activity through OpenBCI hardware, processes the signals using Python, and sends commands to a microcontroller to control robotic finger movement.The main objective is to develop a BCI-based assistive robotic system that can help individuals with limited finger mobility.",

    type: "Brain Computing Interface + Hardware",

    tech: [
      "Unity",
      "BCI",
      "Python",
      "Jupiter",
      "Blender",
      "Hardware",
      "ESP32",
      "Jetsen",
      "EEG",
      "EMG",
      "OpenBCI"
    ],

    image:
      "/images/finger.jpeg",

    githubLink:
     "https://github.com/SakshamBansal753/Automated-Robot-finger-",

    projectLink:
      "https://github.com/SakshamBansal753/Automated-Wheelchair/blob/main/demo.mp4",
  },


  {
    id: 3,

    title: "Cocktail",

    description:
      "A fully animated frontend website for cocktails and mocktails with super smooth features and immersive UI experience.",

    type: "FRONTEND",

    tech: [
      "React",
      "Tailwind",
      "Clerk",
      "GSAP",
    ],

  image:
      "/images/cocktails.png",

    githubLink:
      "https://github.com/SakshamBansal753/Cool-Frontend/tree/main/cocktail",

    projectLink:
      "https://cool-frontend-6syf.vercel.app/",
  },

  {
    id: 4,

    title: "LLM",

    description:
      "My first autotuned LLM model for basic question answering using deep learning and machine learning concepts.",

    type: "BACKEND",

    tech: [
      "Python",
      "Deep Learning",
      "Machine Learning",
    ],

    image:
      "/images/LLM.png",

    githubLink:
      "https://github.com/SakshamBansal753/Instruction-Fine-Tunner-LLM",

    projectLink:
      "https://github.com/SakshamBansal753/Instruction-Fine-Tunner-LLM",
  },

    {
    id: 5,

    title: "Discord Lab",

    description:
      "Modular Discord-native agentic AI assistant built with Python & discord.py featuring category-routed tool orchestration, Groq/Gemini multi-provider fallback, SSRF-safe live web RAG, deterministic SymPy/NumPy/Matplotlib math & plotting, live gaming intelligence (Steam, FreeToGame, CheapShark), yfinance stock analysis with server-isolated watchlists, domain scope guardrails, and secret-redacting logging.",

    type: "AGENTIC AI",

    tech: [
      "Python",
      "discord.py",
      "RAG",
      "SymPy",
      "NumPy",
      "yfinance",
      "Groq",
      "SQLite",
    ],

    image:
      "/images/discord.png",

    githubLink:
      "https://github.com/SakshamBansal753/DIscord-Bot",

    projectLink:
      "https://github.com/SakshamBansal753/DIscord-Bot/tree/bot",
  },
   
];

export {
 navLinks,

 projects,
 profileLists,

 socials,

 skillCategories
};
