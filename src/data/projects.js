export const heroSkills = [
  { name: "React.js", color: "#61DAFB" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "HTML5", color: "#E34F26" },
  { name: "CSS3", color: "#1572B6" },
  { name: "Tailwind CSS", color: "#38B2AC" },
  { name: "Node.js", color: "#339933" },
  { name: "Express.js", colorClass: "bg-neutral-700 dark:bg-neutral-300" },
  { name: "MongoDB", color: "#47A248" },
  { name: "REST APIs", color: "#ec4899" },
  { name: "Git", color: "#F05032" },
  { name: "GitHub", colorClass: "bg-neutral-900 dark:bg-neutral-200" },
  { name: "SQL", color: "#3b82f6" },
  { name: "Python", color: "#eab308" },
  { name: "C++", color: "#2563eb" },
  { name: "C", color: "#f97316" },
];

export const projectsList = [
  {
    id: "stunnet",
    title: "STUNNET",
    tagline: "The entire campus. In your pocket.",
    description:
      "A full-stack campus management platform featuring a centralized news feed, academic resource vault, placement board, and student directory. Integrated Cloudinary for secure file uploads.",
    overview:
      "STUNNET is a centralized, authenticated full-stack campus networking platform built to eliminate chaotic messaging groups. It empowers students and administrators to seamlessly share verified academic notes, recover lost essentials, discover placements, and build a digital engineering legacy.",
    image: "/project_previews/stunnet.png",
    skills: [
      { name: "React.js", color: "#61DAFB" },
      { name: "Node.js", color: "#339933" },
      { name: "Express.js", colorClass: "bg-neutral-700 dark:bg-neutral-300" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Tailwind CSS", color: "#38B2AC" },
    ],
    features: [
      {
        title: "Institutional Authentication",
        desc: "Strict Roll Number-based access. Includes an interactive request system for account creation and password resets, managed entirely by admins.",
      },
      {
        title: "Resource Vault",
        desc: "A peer-reviewed hub to upload, upvote, and directly read study notes, previous year question papers, and lab manuals natively in the browser.",
      },
      {
        title: "Placements Cell",
        desc: "An admin-curated board for verified internships, hackathons, and full-time roles to protect students from unverified listings.",
      },
      {
        title: "Lost & Found Hub",
        desc: "Image-supported tracking threads to quickly recover misplaced items on campus.",
      },
      {
        title: "Campus Network",
        desc: "Discover batchmates, view their tech stacks, explore their GitHub portfolios, and build connections via the Follow/Unfollow system.",
      },
      {
        title: "Admin Command Center",
        desc: "A powerful, protected dashboard for administrators to approve/reject onboarding requests, manually register users, and override passwords.",
      },
    ],
    techStack: [
      "React.js (Vite)",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT Authentication",
      "Cloudinary (Images & PDFs)",
    ],
    liveLink: "https://stunnet.vercel.app/",
    githubLink: "https://github.com/ramanbhatia3/stunnet",
  },
  {
    id: "crickers",
    title: "Crickers",
    detailTitle: "Crickers 🏏",
    tagline: "The Ultimate Cricket Brainstorm & Image Board",
    description:
      "A minimal, aesthetic, anonymous image-sharing platform built exclusively for cricket fans. Features a responsive, Pinterest-style masonry feed for uploading cricket moments.",
    overview:
      "Crickers is a minimal, aesthetic, anonymous image-sharing platform built exclusively for cricket fans. Users can seamlessly upload their favorite cricket moments, wallpapers, and resources without needing to create an account. Built with a 'Soft Editorial' design philosophy.",
    image: "/project_previews/crickers.png",
    skills: [
      { name: "React.js", color: "#61DAFB" },
      { name: "Node.js", color: "#339933" },
      { name: "Express.js", colorClass: "bg-neutral-700 dark:bg-neutral-300" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Tailwind CSS", color: "#38B2AC" },
    ],
    features: [
      {
        title: "Anonymous Posting",
        desc: "No login, no data tracking. Just drop an image and post.",
      },
      {
        title: "Instant Cloud Uploads",
        desc: "Direct-to-cloud image hosting via Cloudinary for lightning-fast delivery.",
      },
      {
        title: "Masonry Feed Layout",
        desc: "A responsive, Pinterest-style grid that perfectly scales from mobile screens up to ultra-wide desktop monitors.",
      },
      {
        title: "Modern UI",
        desc: "Built with a minimal slate-and-white color palette to reduce eye strain.",
      },
    ],
    techStack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "Cloudinary",
      "Multer",
    ],
    liveLink: "https://crickers.vercel.app/",
    githubLink: "https://github.com/ramanbhatia3/cloudinary-playground",
  },
  {
    id: "100xdevsclone",
    title: "100xDevs Clone",
    tagline: "Modern landing page clone built using React and Tailwind",
    description:
      "A pixel-perfect, responsive frontend clone of the 100xDevs platform built with reusable React components, modern landing pages, and interactive UI elements for seamless cross-device compatibility.",
    overview:
      "A pixel-perfect, responsive frontend clone of the 100xDevs platform built with reusable React components, modern landing pages, and interactive UI elements for seamless cross-device compatibility.",
    image: "/project_previews/100xdevsclone.png",
    skills: [
      { name: "React.js", color: "#61DAFB" },
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "HTML5", color: "#E34F26" },
      { name: "Tailwind CSS", color: "#38B2AC" },
    ],
    features: [
      {
        title: "Hero & Stats Sections",
        desc: "Main heading, CTA buttons, student stats, GSoC achievements, and international packages.",
      },
      {
        title: "Featured Cohorts",
        desc: "Bootcamp cards, pricing UI, and course highlights.",
      },
      {
        title: "Podcast Section",
        desc: "Embedded YouTube videos and responsive podcast cards.",
      },
      {
        title: "Interactive UI",
        desc: "Interactive FAQ accordion, smooth animations, styling inquiry forms, and modern gradient UI.",
      },
      {
        title: "Component Architecture",
        desc: "Reusable UI design patterns, responsive grid systems, and clean code structure.",
      },
    ],
    techStack: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "Vite"],
    liveLink: "https://100xdevsclone.vercel.app/",
    githubLink: "https://github.com/ramanbhatia3/100xDevs",
  },
  {
    id: "gameshipperz",
    title: "GameShipperz",
    tagline: "Full-stack gaming e-commerce and article platform",
    description:
      "A full-stack gaming e-commerce and article platform. Built completely on the MERN stack, featuring robust JWT authentication for secure user sessions and a fully responsive frontend design.",
    overview:
      "A comprehensive full-stack gaming e-commerce and article platform. Upgraded to the MERN stack with robust JWT authentication for secure user sessions and a fully responsive frontend design.",
    image: "/project_previews/gameshipperz.png",
    skills: [
      { name: "React.js", color: "#61DAFB" },
      { name: "Node.js", color: "#339933" },
      { name: "Express.js", colorClass: "bg-neutral-700 dark:bg-neutral-300" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Tailwind CSS", color: "#38B2AC" },
    ],
    features: [
      {
        title: "Secure Authentication",
        desc: "Robust JWT (JSON Web Tokens) implementation for protected user routes and secure sessions.",
      },
      {
        title: "E-Commerce Functionality",
        desc: "Product browsing, cart management, and secure checkout simulation.",
      },
      {
        title: "Article Platform",
        desc: "Integrated content management for gaming articles and news.",
      },
      {
        title: "Responsive Design",
        desc: "Mobile-first approach ensuring seamless experience across desktop, tablet, and mobile devices.",
      },
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "JWT"],
    liveLink: "https://gameshipperz.vercel.app/",
    githubLink: "https://github.com/ramanbhatia3/gameshipperz-mern",
  },
];
