const portfolio = {
  name: "Mayank Soam",
  title: "Mayank Soam | Software Engineer",
  description:
    "Computer Science undergraduate and AWS Certified Cloud Practitioner building scalable AI systems, microservices, and full-stack applications.",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "mayanksoam486@gmail.com",
  phone: "+91 7417287542",
  social: {
    linkedIn: "https://www.linkedin.com/in/mayank-soam-b68946339/",
    github: { label: "GitHub", url: "https://github.com/mayank188" },
  },
  summary:
    "Computer Science undergraduate (Graduation 2028) with a strong foundation in Data Structures, Algorithms, Object-Oriented Design, and Cloud Architecture. AWS Certified Cloud Practitioner with hands-on engineering experience in building scalable AI systems, microservices, and full-stack platforms using Python, C++, TypeScript, and Node.js. Solved 450+ LeetCode problems with focus on space/time complexity analysis and writing robust, production-ready code.",
  about: {
    eyebrow: "01 — About",
    title: "Curiosity, shaped into code.",
    stats: [
      { value: 450, suffix: "+", label: "LeetCode problems" },
      { value: 1, label: "Open-source PR merged (EaseMotion CSS)" },
      { value: 3, label: "Hackathon rounds qualified (IILM Noida)" },
      { value: "AWS", label: "Certified Cloud Practitioner" },
    ],
  },
  hero: {
    eyebrow: "Hello, I'm",
    tagline: "Building scalable software, AI-powered systems, and thoughtful digital experiences.",
    status: {
      location: "Ghaziabad, India",
      education: "B.Tech CSE · KIET · 2028",
      certification: "AWS Certified Cloud Practitioner",
    },
  },
  roles: [
    {
      title: "Software Engineer",
      description: "Applies algorithms, system design, and clean engineering to build reliable software.",
      tools: ["C++", "Python", "Data Structures & Algorithms", "Object-Oriented Design"],
    },
    {
      title: "AI Developer",
      description: "Builds AI-driven microservices, LLM pipelines, and robust data workflows.",
      tools: ["Python", "FastAPI", "Node.js", "LLM Pipelines"],
    },
    {
      title: "Full-Stack Developer",
      description: "Develops secure application experiences, APIs, and cloud-connected platforms.",
      tools: ["React.js", "Node.js", "MongoDB", "AWS"],
    },
    {
      title: "Frontend Developer",
      description: "Engineers responsive, modular interfaces for modern web applications.",
      tools: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    },
  ],
  experience: [
    {
      role: "AI Developer",
      company: "Nexvora",
      period: "November 2025 – Present",
      label: "CURRENT ROLE",
      highlights: [
        "Architecting and deploying scalable AI-driven microservices and LLM pipelines using Python, FastAPI, and Node.js backend services.",
        "Implemented asynchronous request batching and semantic caching layers, reducing API latency by 35% and optimizing compute token costs.",
        "Designed robust data-processing workflows with comprehensive input validation, exception handling, and automated unit testing.",
      ],
      tools: ["Python", "FastAPI", "Node.js", "LLM Pipelines"],
    },
    {
      role: "Frontend Developer Intern",
      company: "ShopsSetu",
      period: "June 2025 – August 2025",
      label: "INTERNSHIP",
      highlights: [
        "Engineered responsive, modular user interfaces for an e-commerce platform using Next.js, React.js, TypeScript, and Tailwind CSS.",
        "Integrated RESTful API endpoints with optimized client-side state caching, decreasing unnecessary re-renders and improving load speeds.",
        "Collaborated in an Agile development environment utilizing Git workflows, pull requests, and peer code reviews.",
      ],
      tools: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
    },
  ],
  skills: [
    {
      group: "Languages",
      items: ["C++", "Python", "Java", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
    },
    {
      group: "Core CS Fundamentals",
      items: ["Data Structures & Algorithms", "Object-Oriented Design", "Operating Systems", "DBMS", "Big-O Complexity Analysis"],
    },
    {
      group: "Backend & Cloud",
      items: ["Node.js", "Express.js", "FastAPI", "RESTful APIs", "AWS", "Microservices", "MongoDB", "JWT Auth"],
    },
    {
      group: "Frontend & Tools",
      items: ["React.js", "Next.js", "Tailwind CSS", "Git", "GitHub", "Postman", "Linux/Unix Shell", "Vercel"],
    },
  ],
  projects: [
    {
      title: "SkillBridge AI",
      url: "https://skill-bridge-ai-psi.vercel.app/",
      description:
        "Full-stack AI hiring platform with role-based access for Candidates, Recruiters, and Admins. OpenAI-powered resume skill extraction, quiz generation, and weighted candidate ranking.",
      categories: ["Full-Stack", "AI"],
      icons: ["SiReact", "SiNodedotjs", "SiMongodb", "SiOpenai", "SiJsonwebtokens", "SiTailwindcss"],
      image: null,
      tags: ["React.js", "Node.js", "MongoDB", "OpenAI API", "JWT", "RBAC"],
    },
    {
      title: "GitHub Recruiter Dashboard",
      url: "https://github-analyser-six.vercel.app/",
      description:
        "Developer analytics dashboard to query, parse, and visualize repository metrics, commit distributions, and language footprints. In-memory client-side caching and request throttling cut redundant GitHub REST API calls by 40%.",
      categories: ["Frontend"],
      icons: ["SiReact", "SiGithub", "SiTailwindcss"],
      image: null,
      tags: ["React.js", "GitHub REST API", "Recharts", "Tailwind CSS"],
    },
    {
      title: "High-Performance Media Discovery Engine",
      url: "https://movie-app-mu-kohl.vercel.app/",
      description:
        "Low-latency media discovery platform utilizing Next.js App Router, dynamic server-side routing, and client-side query debouncing.",
      categories: ["Frontend"],
      icons: ["SiNextdotjs", "SiReact", "SiTailwindcss"],
      image: null,
      tags: ["Next.js", "React.js", "TMDB API", "Tailwind CSS"],
    },
  ],
  openSource: [
    {
      name: "EaseMotion CSS",
      url: "https://github.com/SAPTARSHI-coder/EaseMotion-css",
      description: "Contributed modular, performant CSS animation utilities; merged pull request (#37761) after code review against strict quality standards.",
      status: "Merged",
    },
  ],
  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      url: null,
    },
    {
      name: "Mastering Generative AI and LLMs",
      issuer: "GeeksforGeeks",
      url: "https://media.geeksforgeeks.org/courses/certificates/fb05fe424b4a4093f4207eee232f90dd.pdf",
    },
    {
      name: "C++ Essentials: Object-Oriented Programming",
      issuer: "Cisco Networking Academy",
      url: "https://www.netacad.com/courses/c-plus-plus",
    },
    {
      name: "Web Development & Software Engineering Fundamentals",
      issuer: "IBM SkillsBuild",
      url: null,
    },
  ],
  education: [
    {
      program: "B.Tech in Computer Science and Information Technology",
      institution: "KIET Group of Institutions, Ghaziabad",
      period: "2024–2028",
      result: "CGPA 7.79 (till 4th semester)",
    },
    {
      program: "Class 12 (Science)",
      institution: "K.K. Public School",
      period: "2024",
      result: "82%",
    },
    {
      program: "Class 10 (CBSE)",
      institution: "Surajmal Public School",
      period: "2022",
      result: "83%",
    },
  ],
  achievements: [
    "Solved 450+ algorithmic challenges across Trees, Graphs, DP, and Arrays with Big-O optimization",
    "Hack-O-Clock Hackathon Finalist: advanced through 3 competitive rounds at IILM Noida against 100+ participating teams",
    "Active GDG Club (CP/DSA Domain) member leading peer problem-solving sessions, algorithmic walkthroughs, and weekly contests",
  ],
  resume: { url: "/Mayank_Soam_Resume.pdf", placeholder: "ADD RESUME PDF TO public/Mayank_Soam_Resume.pdf" },
};

export default portfolio;