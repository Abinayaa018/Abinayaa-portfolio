import type {
  Achievement,
  Certification,
  ContactItem,
  EducationItem,
  Internship,
  LeadershipRole,
  NavLink,
  ProfileCard,
  Project,
  ResumeSummary,
  SkillCategory,
  Statistic,
} from "@/types";

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "profiles", label: "Coding Profiles" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" },
];

export const resumeSummary: ResumeSummary = {
  title: "MERN Stack Developer with an AI & machine learning mindset",
  description:
    "I build elegant, usable web experiences with React, Node.js, and AI-enabled interfaces. My work spans computer vision, REST APIs, responsive systems, and performant full-stack applications. I thrive on solving complex problems, learning quickly, and collaborating with teams to ship polished solutions.",
  statistics: [
    { label: "Projects", value: 8, suffix: "+" },
    { label: "Problems Solved", value: 110, suffix: "+" },
    { label: "Internship", value: 1, suffix: " Month" },
    { label: "Certifications", value: 6, suffix: "+" },
  ],
};

export const educationTimeline: EducationItem[] = [
  {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.E. Computer Science and Engineering",
    score: "CGPA 7.8",
    period: "2024 - 2028",
  },
  {
    institution: "Chandrakanti Public School",
    degree: "CBSE Class 12",
    score: "69.2%",
    period: "2022 - 2024",
  },
  {
    institution: "Chandrakanti Public School",
    degree: "CBSE Class 11",
    score: "87.8%",
    period: "2021 - 2022",
  },
];

export const internship: Internship = {
  company: "Dyashin Technosoft",
  location: "Bangalore",
  duration: "1 Month",
  highlights: [
    "MERN Stack Development",
    "MongoDB & Express APIs",
    "React UI with responsive design",
    "Node.js server integration",
    "RESTful database workflows",
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    title: "Database",
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Programming",
    items: ["C", "C++", "Python", "Java"],
  },
  {
    title: "AI / ML",
    items: ["TensorFlow", "Scikit Learn"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Figma", "Canva", "WordPress", "PyCharm"],
  },
];

export const projects: Project[] = [
  {
    title: "Indian Sign Language Translator with AI Voice",
    subtitle: "Computer vision | AI speech synthesis",
    description:
      "Developed a system that translates Indian Sign Language gestures into text with AI-generated speech using computer vision and deep learning.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "MediaPipe", "TensorFlow", "HTML", "CSS", "JavaScript"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Anime Recommendation System",
    subtitle: "Personalized ML recommendations",
    description:
      "Built an anime recommendation system using Python and Machine Learning that recommends personalized anime based on user preferences and ratings.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Django", "REST Framework", "JWT", "SQLite", "HTML", "CSS", "JavaScript"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Pharmalytics",
    subtitle: "AI-driven pharma analytics platform",
    description:
      "Created an AI-powered pharmaceutical analytics platform with sales prediction, demand forecasting, inventory optimization, and patient outcome analytics.",
    tech: ["Django", "React", "TypeScript", "Python", "FastAPI", "PostgreSQL", "TensorFlow", "Scikit Learn"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Hackforge Hackathon Participant",
    subtitle: "CMS College of Engineering",
    description: "Participated in a competitive hackathon, building innovative solutions with a team under tight deadlines.",
  },
  {
    title: "Datathon 2nd Prize",
    subtitle: "Sri Ramakrishna College",
    description: "Secured second place in a data analytics competition focused on extracting actionable insights from real datasets.",
  },
  {
    title: "National Hackathon Special Mention",
    subtitle: "New Prince Sri Bhavani College",
    description: "Recognized for creative problem solving and technical innovation in a national-level hackathon.",
  },
];

export const leadershipRoles: LeadershipRole[] = [
  {
    role: "Secretary",
    organization: "Fine Arts Music (SLC 2025)",
    period: "2024 - 2025",
    description: "Organized and coordinated cultural and musical events, managing logistics and team collaboration.",
  },
  {
    role: "Founder & Lead",
    organization: "SECE Model United Nations",
    period: "2024",
    description: "Established and led the college MUN chapter while organizing conferences and delegate training.",
  },
];

export const certifications: Certification[] = [
  {
    title: "Mastering Data Structures and Algorithms using C and C++",
    issuer: "Placeholder",
    detail: "Comprehensive training in algorithms, data structures, and performance optimization.",
  },
  {
    title: "Spoken Tutorial IIT Bombay - Python",
    issuer: "IIT Bombay",
    detail: "Certified Python programming fundamentals with hands-on exercises.",
  },
  {
    title: "Spoken Tutorial IIT Bombay - C Programming",
    issuer: "IIT Bombay",
    detail: "Certified C programming fundamentals with concept-based project work.",
  },
];

export const codingProfiles: ProfileCard[] = [
  {
    name: "LeetCode",
    solved: "100+ Problems",
    rank: "382742",
    url: "#",
  },
  {
    name: "Skillrack",
    solved: "850+ Problems",
    rank: "40867",
    badge: "Bronze Badge",
    url: "#",
    extra: "Premium challenge participant",
  },
  {
    name: "GitHub",
    solved: "Contribution graph placeholder",
    rank: "Profile available",
    url: "#",
  },
];

export const contactDetails: ContactItem[] = [
  {
    label: "Email",
    value: "abinayaa@example.com",
    href: "mailto:abinayaa@example.com",
  },
  {
    label: "Phone",
    value: "+91 12345 67890",
    href: "tel:+911234567890",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/abinayaa-a",
    href: "#",
  },
  {
    label: "GitHub",
    value: "github.com/abinayaa",
    href: "#",
  },
];
