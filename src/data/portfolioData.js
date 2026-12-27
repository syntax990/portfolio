import profileImg from "../assets/sajid_pic.jpg";

export const personalData = {
  name: "SAJID AKHTAR",
  roleTitle: "Turn Ideas into Code.",
  email: "devsajid77@gmail.com",
  location: "Patna, Bihar, India (Open to relocation)",
  github: "https://github.com/syntax990",
  linkedin: "https://www.linkedin.com/in/sajid-akhtar350/",
  resumeLink: "${import.meta.env.BASE_URL}/Sajid_Akhtar_Resume.pdf",
  profileImage: profileImg,

  aboutParagraphs: [
    "Hey there, I'm Sajid Akhtar! I'm that developer who gets unreasonably excited about clean code and stays up late building reliable web applications. When not chasing the perfect solution, I'm probably exploring new frameworks or cloud tools.",
    "My superpower is making complex systems look simple and intuitive. Currently seeking opportunities where I can build meaningful tech and solve real-world problems.",
  ],
  coderSkills: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Node.js",
    "MySQL",
    "Kotlin",
    "Java",
    "mongoDB",
  ],
};

export const experiences = [
  {
    id: 1,
    company: "Punj llyod ltd.",
    role: "Software Developer",
    duration: "Aug 2023 - Present",
    tools: ["React", "JavaScript", "Node.js", "AWS", "ERP", "MongoDB"],
    description:
      "Developed internal web Application  and interactive dashboards, improving team onboarding efficiency by 20% and streamlining task workflows by 35%.",
  },
  {
    id: 2,
    company: "Diligence Vault solutions.",
    role: "freelance developer",
    duration: "April 2024 - Dec 2025",
    tools: ["React", "CSS", "REST APIs", "Git", "MySQL", "MsOffice"],
    description:
      "Built responsive single-page web applications and reusable UI components, cutting page load times by 30%.",
  },
];

export const skillsList = [
  { name: "HTML", badge: "H5", color: "text-orange-500" },
  { name: "CSS", badge: "C3", color: "text-blue-500" },
  { name: "JavaScript", badge: "JS", color: "text-yellow-400" },
  { name: "React", badge: "⚛️", color: "text-cyan-400" },
  { name: "MySQL", badge: "SQL", color: "text-teal-400" },
  { name: "Node.js", badge: "Node", color: "text-green-500" },
  { name: "Kotlin", badge: "kotlin", color: "text-purple-500" },
  { name: "Java", badge: "Java", color: "text-red-500" },
];

export const projects = [
  {
    id: 1,
    name: "ERP management system",
    tools: ["React", "GraphQL", "AWS", "Node.js", "MongoDB", "Spring Boot"],
    description:
      "A web ERP for managing day-to-day operations, including attendance tracking. Built with a React front end talking to REST APIs and a SQL database..",
  },
  {
    id: 2,
    name: "Shipkart E-Commerce",
    tools: ["React", "JavaScript", "CSS", "Node.js", "MySQL", "Razorpay API"],
    description:
      "Built a full-stack e-commerce storefront with dynamic cart state, product filtering, and secure checkout workflows.",
  },
  {
    id: 3,
    name: "Weather Assistant",
    tools: ["React", "TypeScript", "Open-Meteo API", "Tailwind CSS"],
    description:
      "A sleek web application acting as a personal weather assistant, providing real-time forecasts and location-based insights.",
  },
  {
    id: 4,
    name: "Educity - Education Platform",
    tools: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT Authentication",
      "Stripe API",
    ],
    description:
      "A college website built in React with Home, Program, About Us, Campus, Testimonials and Contact pages, plus student signup and admin sign-in options. Visitors can browse the programs on offer and send a message to the college. Deployed on Render.",
  },
  {
    id: 5,
    name: "Read Pdf - PDF Reader",
    tools: [
      "Java",
      "XML",
      "Framer Motion",
      "PDFBox Library",
      "JavaFX",
      "database",
    ],
    description:
      "Pdf reader android application that allows users to view and annotate PDF files. It features smooth animations and responsive design.",
  },

  {
    id: 6,
    name: "E-commerce Website, Working",
    tools: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "Node.js",
      "MongoDB",
      "Express",
      "payment Gateway Integration",
      "APIs",
    ],
    description:
      "A full-stack e-commerce website built with React and Node.js, featuring a modern UI and seamless user experience.",
  },

  {
    id: 7,
    name: "Social Welfare Application - own project",
    tools: ["React", "React Native", "Framer Motion", "Apis"],
    description:
      "Social welfare application built with React and React Native, designed to connect volunteers with local community service opportunities.and verify the user and provide the service to the needy people.",
  },
];

export const educations = [
  {
    id: 1,
    duration: "2019 - 2023",
    degree: "BACHELORS DEGREE",
    institution: "Global Institute of Technology, Punjab, India",
    score: "GPA: 7.10 / 10.0",
  },

  {
    id: 2,
    duration: "2017 - 2019",
    degree: "HIGH SCHOOL",
    institution: "BSEB, Bihar, India",
    score: "Percentage: 79%",
  },
];
