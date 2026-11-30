export const profile = {
  name: "A.S. HARSHID",
  email: "harshiduk@example.com",
  phone: "+91 80560 54044",
  phoneHref: "+91 80560 54044",
  github: "https://github.com/UltraMaguire",
  linkedin: "https://www.linkedin.com/in/harshid-a-s-666862218",
  education: "B.Tech in Artificial Intelligence and Data Science",
  institution: "Loyola ICAM College of Engineering and Technology, Chennai",
  years: "2026 - 2030",
  resume: "/resume.pdf",
};
export const sections = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Ideas",
  "Achievements",
  "Resume",
  "Contact",
];
export const achievements = [
  {
    year: "2024",
    icon: "award",
    title: "IITM BS Electronics Certificate",
    description: "Indian Institute of Technology Madras · Certificate",
    category: "Certificate",
  },
  {
    year: "2024",
    icon: "bookOpen",
    title: "Generative AI Course",
    description: "Google · Online course hosted by Kaggle · Certificate",
    category: "Online Course",
  },
  {
    year: "2026",
    icon: "trophy",
    title: "2nd Place — Crescent Code Break",
    description: "Competitive coding event conducted by Crescent College",
    category: "Competition",
  },
] as const;
export const projects = [
  {
    id: "01",
    title: "RC Car with ESP Board",
    category: "Robotics & IoT",
    description:
      "A remotely controlled car project built around an ESP board for wireless control and responsive movement...",
    tags: ["Electronics", "Remote Control", "Arduino IDE", "ESP Board"],
    preview: "dashboard",
    image: {
      src: "/01.jpg",
      alt: "ESP-based remote-controlled car with a camera module and wiring",
      fit: "cover",
    },
  },
  {
    id: "02",
    title: "Automatic Plant Watering System",
    category: "Automation & IoT",
    description:
      "An automatic watering system for plants that helps monitor and deliver water efficiently.",
    tags: ["Automation", "Sensors", "Actuators", "Blynk IoT", "Arduino IDE"],
    preview: "creative",
    image: {
      src: "/Auto_Plant.webp",
      alt: "Wiring diagram for an automatic plant watering system with a moisture sensor, relay, pump, and potted plant",
      fit: "contain",
    },
  },
  {
    id: "03",
    title: "Code Break",
    category: "Competitive Programming",
    description: "A competition for solving programming challenges and decoding the code.",
    tags: ["DBMS", "Algorithms", "Problem Solving"],
    preview: "terminal",
  },
];
