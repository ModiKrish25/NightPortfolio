export const profile = {
  name: "Modi Krish",
  first: "Krish",
  role: "FrontEnd Developer",
  stack: ["Next.js", "React.js", "TypeScript", "Python"],
  location: "Kalol, Gujarat, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  intro:
    "Hi, I’m Krish Modi. I’m pursuing a bachelor’s degree in Computer Science Engineering at LJIET. I’ve interned as a Frontend Developer at Truvixoo and as a MERN Stack Developer at Maxgen Technology. I work with React.js, Next.js, Node.js, TypeScript, Python, and Django.",
  links: {
    github: "https://github.com/ModiKrish25",
    linkedin: "https://www.linkedin.com/in/modi-krish-9b944b341",
    email: "krish.h.2506modi@gmail.com",
    resume: "/resume.pdf",
  },
};

export const site = {
  url: "",
  title: "Modi Krish · FrontEnd Developer",
  description: "Portfolio of Modi Krish, a frontend developer and Computer Science Engineering student based in Kalol, Gujarat, India.",
};

export const signature = { text: "Modi Krish" };

export const copy = {
  status: "Open to work",
  headline: "I build web applications with React and Next.js.",
  work: {
    heading: "From fitness coaching to news analysis.",
    intro: "Two projects that bring AI and machine learning into web applications.",
  },
  projects: {
    heading: "What I’ve built.",
    moreTitle: "More repositories from my projects.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I work with.",
  contactIntro: "Open the résumé, copy my email, or find me on LinkedIn and GitHub.",
  deskNote: "Open to Frontend Developer and Software Developer roles",
  deskNoteSmall: "Kalol, Gujarat, India",
  photoCaption: "Modi Krish",
  year: "2026",
};

export const about = {
  paragraphs: [
    "I’m pursuing a bachelor’s degree in Computer Science Engineering at LJIET.",
    "I’ve interned at Truvixoo and Maxgen Technology, working with frontend and MERN stack technologies.",
  ],
  values: [
    "Refactor shared code into reusable components.",
    "Check layouts on mobile, tablet, and desktop.",
    "Refine designs based on team feedback.",
    "Connect frontend interfaces to REST APIs.",
  ],
  award: "",
};

export const screenCode = {
  shipped: [
    { key: "fitness", value: "CoachAI" },
    { key: "news", value: "NewsLytic" },
    { key: "scoring", value: "CrickPro" },
  ],
};

export const metrics = [
  { value: "2", label: "developer internships" },
  { value: "4", label: "CoachAI core features" },
  { value: "2", label: "NewsLytic analysis tasks" },
  { value: "4", label: "MERN layers worked on at Maxgen" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "coachai",
    tag: "Fitness · AI",
    title: "Coaching and progress tracking in one app.",
    summary: "CoachAI combines workout and nutrition tracking, goal setting, and an AI chatbot.",
    problem: "Bring daily fitness tracking, goal setting, and on-demand coaching into one application.",
    approach: [
      "Built the tracking and goal modules with React and REST APIs.",
      "Connected an AI chatbot to the React frontend and Node.js backend.",
    ],
    result: [{ value: "4", label: "core features in one app" }],
    stack: ["React.js", "Node.js", "Express", "MongoDB"],
    diagram: [
      { label: "User input", kind: "in" },
      { label: "React", kind: "aws" },
      { label: "REST API", kind: "aws" },
      { label: "MongoDB + AI", kind: "ai" },
      { label: "Tracking + advice", kind: "out" },
    ],
  },
  {
    id: "newslytic",
    tag: "News · Machine learning",
    title: "News sentiment and categories at a glance.",
    summary: "NewsLytic analyzes sentiment and classifies news articles in one dashboard.",
    problem: "Turn news text into sentiment and category insights that a reader can review together.",
    approach: [
      "Integrated NLP and machine learning models into a Django application.",
      "Built the dashboard for displaying sentiment and category results.",
    ],
    result: [{ value: "2", label: "automated analysis tasks" }],
    stack: ["Python", "Django", "NLP", "Machine Learning"],
    diagram: [
      { label: "News text", kind: "in" },
      { label: "Django", kind: "aws" },
      { label: "Sentiment", kind: "ai" },
      { label: "Category", kind: "ai" },
      { label: "Dashboard", kind: "out" },
    ],
  },
];

export const experience = [
  {
    role: "Frontend Developer Intern",
    company: "Truvixoo",
    period: "May – Nov 2026",
    place: "",
    points: [
      "Refactored shared components and fixed responsive rendering bugs.",
      "Built event management and fitness club sites with scroll-driven animations.",
      "Built reusable sections for a multi-page company website.",
    ],
  },
  {
    role: "MERN Stack Intern",
    company: "Maxgen Technology",
    period: "Nov 2025 – Apr 2026",
    place: "Ahmedabad",
    points: ["Built full-stack features and connected React interfaces to MongoDB through Express REST APIs."],
  },
  {
    role: "B.E. in Computer Science Engineering",
    company: "LJIET",
    period: "2023 – 2027",
    place: "",
    points: [],
  },
];

export const journey = [
  { year: "2023", title: "Started my B.E.", place: "LJIET", text: "Started studying Computer Science Engineering.", tag: "Education" },
  { year: "2025", title: "MERN Stack Intern", place: "Maxgen Technology", text: "Built full-stack features and REST API endpoints.", tag: "Internship" },
  { year: "2026", title: "Frontend Developer Intern", place: "Truvixoo", text: "Built responsive websites and refactored shared frontend components.", tag: "Internship" },
  { year: "2027", title: "Expected graduation", place: "LJIET", text: "Expected to complete my B.E. in Computer Science Engineering.", tag: "Education" },
  { year: "Next", title: "Open to new roles", place: "Frontend · Software Development", text: "Looking for Frontend Developer and Software Developer roles.", tag: "Open to work" },
];

export const projects = [
  {
    title: "CoachAI",
    tag: "Fitness · AI",
    description: "An AI-powered fitness coaching app with personalized workout planning, goal tracking, and progress monitoring.",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    repo: "https://github.com/ModiKrish25/CoachAI",
    live: "",
    image: "/images/coachai.png",
  },
  {
    title: "NewsLytic",
    tag: "News · AI",
    description: "An AI-powered news analyzer.",
    stack: ["NLP", "Machine Learning", "AI", "Python", "Django"],
    repo: "https://github.com/ModiKrish25/Newslytic",
    live: "",
    image: "/images/newslytic.png",
  },
  {
    title: "CrickPro",
    tag: "Sports · Mobile",
    description: "A mobile app for live cricket scoring.",
    stack: ["TypeScript", "React Native", "Drizzle ORM"],
    repo: "https://github.com/ModiKrish25/Crickpro",
    live: "",
    image: "/images/crickpro.png",
  },
  {
    title: "Parkos Parking",
    tag: "Parking management",
    description: "A smart parking management system.",
    stack: ["TypeScript", "Angular", "C#", "SQLite"],
    repo: "https://github.com/ModiKrish25/ParkosParking/tree/main/parkos-v6",
    live: "",
    image: "/images/parkos.png",
  },
  {
    title: "FoodApp",
    tag: "Food ordering",
    description: "A food ordering application with a separate admin panel.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    repo: "https://github.com/ModiKrish25/ReactFoodsApp",
    live: "",
    image: "/images/foodapp.png",
  },
  {
    title: "KeshavEvent",
    tag: "Event management",
    description: "An event management website.",
    stack: ["TypeScript", "Next.js", "React", "GSAP", "Framer Motion", "Tailwind CSS"],
    repo: "https://github.com/ModiKrish25/GSAPAnim",
    live: "",
    image: "/images/keshavevent.png",
  },
];

export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Modi Krish", sub: "FrontEnd Developer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am", color: "#22396e" },
  work: { title: "Selected work", sub: "Project case studies", color: "#8a6420" },
  projects: { title: "Projects", sub: "What I’ve built", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let’s build something", color: "#8f5a1e" },
};

export const moreRepos = [
  {
    name: "FoodApp admin panel",
    note: "Admin interface for FoodApp",
    url: "https://github.com/ModiKrish25/AdminPanel",
  },
];

export const skills = [
  { group: "Frontend", items: ["React.js", "Next.js", "TypeScript", "Angular", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "Python", "Django", "C#"] },
  { group: "Data", items: ["MongoDB", "SQLite", "Drizzle ORM"] },
  { group: "Mobile & animation", items: ["React Native", "GSAP", "Framer Motion"] },
  { group: "AI & analysis", items: ["AI", "NLP", "Machine Learning"] },
];
