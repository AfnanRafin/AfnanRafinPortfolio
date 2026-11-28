export type SkillIconKey =
  | "python"
  | "c"
  | "cplusplus"
  | "dart"
  | "typescript"
  | "react"
  | "nextjs"
  | "html"
  | "css"
  | "django"
  | "drf"
  | "fastapi"
  | "nodejs"
  | "mysql"
  | "postgresql"
  | "git"
  | "github"
  | "system-design"
  | "vercel"
  | "esports";

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: SkillItem[];
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  type?: string; // e.g. "Full-time", "Internship", "Freelance"
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  companyUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuerOrEvent: string;
  date: string;
  category: "Esports" | "Engineering" | "Academic" | "Community";
  badge?: string; // e.g. "1st Place", "Champion", "Top 5"
  description: string;
  link?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "Backend" | "Full-Stack" | "Frontend" | "CLI / Tools";
  techStack: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  status?: "Live" | "In Progress" | "Open Source";
}

export interface LeadershipRole {
  title: string;
  period: string;
  location?: string;
  description?: string;
  skills?: string[];
  extraSkillsCount?: number;
}

export interface LeadershipOrg {
  id: string;
  organization: string;
  shortName: string;
  logo?: string;
  employmentType: string;
  totalDuration: string;
  location: string;
  roles: LeadershipRole[];
}

export interface EducationItem {
  id: string;
  institution: string;
  shortName: string;
  degree: string;
  field: string;
  period: string;
  statusOrGrade: string;
  location: string;
  logo: string;
  highlights: string[];
}

export interface SocialLinkItem {
  id:
    | "github"
    | "linkedin"
    | "email"
    | "whatsapp"
    | "x"
    | "facebook"
    | "instagram"
    | "discord"
    | "spotify";
  label: string;
  handle: string;
  href?: string;
  copyValue?: string;
}

export function getGmailComposeUrl(email: string, subject?: string): string {
  const mailto = subject
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${email}`;
  return `https://mail.google.com/mail/?extsrc=mailto&url=${encodeURIComponent(mailto)}`;
}

export const portfolioData = {
  profile: {
    name: "Afnan Rafin",
    handle: "AfnanRafin",
    title: "Software Engineer & Python Developer",
    rolesTicker: [
      "Python Developer",
      "Software Engineer",
      "Backend Architect (Django / FastAPI)",
      "Full-Stack Next.js Builder",
      "Professional Esports Gamer",
    ],
    location: "Dhaka, Bangladesh",
    availability: "Open to Software Engineering & Python Roles",
    recruiterTagline: "Recruiters, check my profile picture and read about me",
    bio: "Hi there! I’m a final-year Computer Science and Engineering student at NITER and a professional gamer. I enjoy coding, especially building web apps. Whether I’m debugging code or adapting mid-match, I love figuring out what to try next.",
    extendedBio: [
      "On the engineering side, I specialize in Python backends (Django, Django REST Framework, FastAPI), relational databases (PostgreSQL, MySQL), and modern React / Next.js frontends.",
      "Outside the terminal, competing in esports and leading gaming initiatives at NITER Computer Club taught me how to stay calm under pressure, communicate clearly with a squad, and iterate fast.",
    ],
    profileImage: "/images/afnan-profile.jpg",
    profileCaption: "Afnan Rafin · Software Engineer & Pro Gamer",
  },

  // ============================================================================
  // CV / RESUME CONFIGURATION
  // Drop your CV file into `public/resume.pdf` and set `url: "/resume.pdf"`
  // (or paste a Google Drive / hosted PDF link below).
  // ============================================================================
  resume: {
    url: "", // Example: "/resume.pdf"
    label: "CV / Resume",
    note: "Space reserved for CV / Resume letter. Add public/resume.pdf and update resume.url in src/data/portfolio.ts.",
  },

  // ============================================================================
  // 1. WORK EXPERIENCE
  // Add your internships, jobs, or freelance roles below.
  // Simply uncomment the example block and edit with your details.
  // ============================================================================
  workExperience: [
    /*
    {
      id: "exp-1",
      role: "Backend Python Developer Intern",
      company: "Company Name",
      type: "Internship",
      period: "Month 2026 – Present",
      location: "Dhaka, Bangladesh (Remote)",
      summary: "Designed and maintained RESTful APIs using Django REST Framework and PostgreSQL.",
      highlights: [
        "Built modular FastAPI/DRF endpoints with JWT authentication and automated tests.",
        "Optimized PostgreSQL queries and indexing to reduce response latency.",
      ],
      techStack: ["Python", "Django REST", "PostgreSQL", "Git"],
      companyUrl: "https://example.com",
    },
    */
  ] as WorkExperienceItem[],

  // ============================================================================
  // 2. ACHIEVEMENTS
  // Add esports tournament wins, coding contest rankings, or awards below.
  // Simply uncomment the template entries and customize them.
  // ============================================================================
  achievements: [
    /*
    {
      id: "ach-1",
      title: "Tournament / Hackathon Title",
      issuerOrEvent: "Organizer / League Name",
      date: "2025",
      category: "Esports",
      badge: "Champion",
      description: "Led the squad through qualifier and playoff brackets to clinch the title.",
      link: "https://example.com",
    },
    {
      id: "ach-2",
      title: "Programming / Engineering Milestone",
      issuerOrEvent: "Platform / Event",
      date: "2025",
      category: "Engineering",
      badge: "Top 10",
      description: "Recognized for backend system architecture and rapid execution.",
    },
    */
  ] as AchievementItem[],

  // ============================================================================
  // 3. SKILLS
  // Monochrome mini icons are automatically matched to each icon key.
  // ============================================================================
  skillCategories: [
    {
      id: "languages",
      label: "Languages",
      description: "Core programming languages for systems, backend & web",
      items: [
        { name: "Python", icon: "python" },
        { name: "C", icon: "c" },
        { name: "C++", icon: "cplusplus" },
        { name: "Dart", icon: "dart" },
        { name: "TypeScript", icon: "typescript" },
      ],
    },
    {
      id: "frontend",
      label: "Frontend",
      description: "Modern reactive UI & server-rendered web interfaces",
      items: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "HTML", icon: "html" },
        { name: "CSS", icon: "css" },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      description: "APIs, authentication, business logic & microservices",
      items: [
        { name: "Python", icon: "python" },
        { name: "Django", icon: "django" },
        { name: "Django REST", icon: "drf" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "Node.js", icon: "nodejs" },
      ],
    },
    {
      id: "databases",
      label: "Databases",
      description: "Relational schema modeling & query optimization",
      items: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MySQL", icon: "mysql" },
      ],
    },
    {
      id: "other",
      label: "Others",
      description: "Version control, cloud deployment, system design & esports",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "System Design", icon: "system-design" },
        { name: "Vercel", icon: "vercel" },
        { name: "Professional Gamer (Esports)", icon: "esports" },
      ],
    },
  ] as SkillCategory[],

  // ============================================================================
  // 4. PROJECTS
  // Space reserved for your projects! Uncomment and edit as you add repos.
  // ============================================================================
  projects: [
    {
      id: "afnanrafin-portfolio",
      title: "AfnanRafin Portfolio (3D Katana)",
      tagline: "Interactive glassmorphic portfolio featuring a 3D animated katana",
      description:
        "I used 3d animated katana for better looking and tested the animation is optimized or not. Also implemented glass looking UI by using the help of AI. The portfolio is built with React, TypeScript, and CSS, with a focus on performance and animation optimization.",
      category: "Frontend",
      status: "Open Source",
      techStack: ["React", "TypeScript", "CSS", "Animation Optimization"],
      highlights: [
        "Integrated a 3D animated katana centerpiece and benchmarked animation optimization.",
        "Designed a frosted glass-style interface using AI-assisted layout and styling.",
      ],
      githubUrl: "https://github.com/AfnanRafin/AfnanRafin-Portfolio",
    },
    /*
    {
      id: "proj-2",
      title: "Project Name",
      tagline: "Short one-line summary of what it solves",
      description:
        "Detailed explanation of architecture, API design, database schema, and frontend integration.",
      category: "Full-Stack",
      status: "Live",
      techStack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript"],
      highlights: [
        "Designed REST API endpoints with FastAPI & Pydantic validation.",
        "Built responsive Next.js frontend deployed on Vercel.",
      ],
      githubUrl: "https://github.com/AfnanRafin/your-repo",
      liveUrl: "https://your-demo.vercel.app",
    },
    */
  ] as ProjectItem[],

  // ============================================================================
  // 5. LEADERSHIP
  // ============================================================================
  leadership: [
    {
      id: "ncc",
      organization: "NITER Computer Club - NCC",
      shortName: "NCC",
      logo: "/images/ncc-logo.png",
      employmentType: "Full-time",
      totalDuration: "2 yrs 6 mos",
      location: "On-site · Dhaka, Bangladesh",
      roles: [
        {
          title: "Treasurer",
          period: "Jun 2026 – Present · 6 mos",
          skills: ["Money Management", "Event Management"],
          location: "Dhaka, Bangladesh",
        },
        {
          title: "Executive Head of Gaming",
          period: "May 2025 – Jun 2026 · 1 yr 2 mos",
          skills: ["Event Management", "Management"],
          extraSkillsCount: 2,
        },
        {
          title: "Junior Executive of Gaming",
          period: "Jun 2024 – May 2025 · 1 yr",
          skills: ["Event Management", " Management"],
          extraSkillsCount: 1,
        },
      ],
    },
  ] as LeadershipOrg[],

  // ============================================================================
  // 6. EDUCATION
  // ============================================================================
  education: [
    {
      id: "niter",
      institution: "National Institute of Textile Engineering and Research (NITER)",
      shortName: "NITER",
      degree: "Bachelor of Science (B.Sc.)",
      field: "Computer Science and Engineering (CSE)",
      period: "2022 – Present",
      statusOrGrade: "Final Year Undergraduate",
      location: "Dhaka, Bangladesh",
      logo: "/images/niter-logo.png",
      highlights: [
        "Core focus in Software Engineering, Database Management Systems, Data Structures & Algorithms, and System Design.",
        "Active executive leader in NITER Computer Club (NCC) across gaming and technical initiatives.",
      ],
    },
    {
      id: "dic",
      institution: "Dhaka Imperial College",
      shortName: "DIC",
      degree: "Higher Secondary Certificate (HSC)",
      field: "Science",
      period: "2019 – 2021",
      statusOrGrade: "GPA: 5.00 / 5.00",
      location: "Dhaka, Bangladesh",
      logo: "/images/dic-logo.png",
      highlights: [
        "Graduated in Science stream with a perfect GPA 5.00.",
      ],
    },
  ] as EducationItem[],

  // ============================================================================
  // 7. CONTACT & SOCIAL LINKS
  // ============================================================================
  contact: {
    email: "rafincse37@gmail.com",
    phoneDisplay: "01770180060",
    phoneHref: "tel:+8801770180060",
    whatsappHref: "https://wa.me/8801770180060",
    discordHandle: "rafin_t",
    location: "Dhaka, Bangladesh",
    socials: [
      {
        id: "github",
        label: "GitHub",
        handle: "@AfnanRafin",
        href: "https://github.com/AfnanRafin",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "Afnan Rafin",
        href: "https://www.linkedin.com/in/afnan-rafin/",
      },
      {
        id: "email",
        label: "Email",
        handle: "rafincse37@gmail.com",
        href: getGmailComposeUrl("rafincse37@gmail.com"),
        copyValue: "rafincse37@gmail.com",
      },
      {
        id: "whatsapp",
        label: "WhatsApp / Phone",
        handle: "01770180060",
        href: "https://wa.me/8801770180060",
        copyValue: "01770180060",
      },
      {
        id: "x",
        label: "X (Twitter)",
        handle: "@AfnanRafin15458",
        href: "https://x.com/AfnanRafin15458",
      },
      {
        id: "discord",
        label: "Discord",
        handle: "rafin_t",
        copyValue: "rafin_t",
      },
      {
        id: "facebook",
        label: "Facebook",
        handle: "Legendary.rafin",
        href: "https://www.facebook.com/Legendary.rafin",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@afnan_rafin",
        href: "https://www.instagram.com/afnan_rafin/",
      },
      {
        id: "spotify",
        label: "Spotify",
        handle: "Afnan Rafin",
        href: "https://open.spotify.com/user/31svc4xdrovzbk7yzqsmqeu32dsq?si=093a396bf9d44365",
      },
    ] as SocialLinkItem[],
  },
};
