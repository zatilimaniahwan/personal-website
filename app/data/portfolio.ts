import myLifePlanningImage from "~/images/my-life-planning-platform.avif";
import noCodeToolsImage from "~/images/no-code-tools.avif";
import easyCryptoImage from "~/images/easy-crypto.avif";
import eamhImage from "~/images/eamh.avif";

export const profile = {
  name: "Nurzatilimani binti Muhamad Ahwan",
  nickname: "Zatil Imani",
  title: "Software Engineer",
  experience: "8+ years of experience",
  subtitle:
    " with 8+ years of experience designing and delivering scalable web applications across fintech and enterprise environments. Specializing in React.js, Next.js, TypeScript and frontend architecture, with experience in backend development, API integration, cloud technologies and applied AI.",
  location: "Kuala Lumpur, Malaysia",
  email: "zatilimaniahwan@gmail.com",
  linkedin: "https://www.linkedin.com/in/zatilimaniahwan",
  github: "https://github.com/yourusername",
};

export const experiences = [
  {
    id: "1",
    company: "JUST BI SDN BHD (EPAM SYSTEMS)",
    role: "Software Engineer",
    period: "Dec 2024 — Present",
    description:
      "Delivered enterprise web applications and data platforms, contributing to frontend architecture, backend development, API integration and application quality.",
    highlights: [
      "Delivered an enterprise life-planning application using React, TypeScript, Redux Toolkit, Ant Design and Chart.js, integrated with .NET services and PostgreSQL.",
      "Implemented Microsoft Entra ID authentication and multilingual support for English, Traditional Chinese and Simplified Chinese.",
      "Improved Jest test coverage from 50% to 80% and SonarQube quality rating from D to A.",
      "Optimized frontend performance, reducing Largest Contentful Paint (LCP) from 2.06s to 1.6s.",
      "Improved accessibility through NVDA audits, raising WCAG conformance from Level A to AA.",
      "Led frontend technical decisions for the Datablender platform using React, TypeScript, Redux, TanStack Query and React Router.",
      "Developed Python FastAPI services and integrated DuckDB-WASM with Web Workers for non-blocking data processing.",
      "Led client demonstrations and communicated technical decisions to stakeholders.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "React Router",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "DuckDB-WASM",
      "Azure",
      "Jest",
      "Pytest",
    ],
  },
  {
    id: "2",
    company: "MMOB",
    role: "Software Engineer",
    period: "Aug 2021 — Aug 2024",
    description:
      "Built and enhanced a no-code platform that enabled businesses to create and launch digital experiences through configurable UI components and workflow automation.",
    highlights: [
      "Built a no-code platform using Next.js, TypeScript and Redux, reducing digital experience setup time from 3–6 months to as little as one week.",
      "Developed reusable UI components and configurable interfaces using Storybook, Ant Design and styled-components.",
      "Implemented YAML-based UI configurations, converting UI definitions into JSON for backend integration.",
      "Built interactive workflow editors using React Flow for visual process creation and management.",
      "Developed RESTful APIs and backend services using Python FastAPI and Node.js/Express.js.",
      "Integrated Stripe and Razer payment gateways using webhooks and implemented Redis Pub/Sub for real-time updates.",
      "Contributed to backend migration from Python/MySQL to Node.js/Express.js and MongoDB.",
      "Mentored junior engineers, led technical hackathons and knowledge-sharing workshops.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Redux",
      "Storybook",
      "React Flow",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "MongoDB",
      "Redis",
      "AWS",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    id: "3",
    company: "EASY CRYPTO",
    role: "Full Stack Developer",
    period: "Jun 2020 — Aug 2021",
    description:
      "Developed customer-facing features and backend integrations for a multilingual cryptocurrency trading platform.",
    highlights: [
      "Developed cryptocurrency trading features using Vue.js, JavaScript, Bulma CSS, PHP and REST APIs.",
      "Integrated KYC, authentication and payment gateways to support secure transactions and customer verification.",
      "Developed a NestJS microservice for over-the-counter (OTC) cryptocurrency purchases.",
      "Implemented real-time case locking using Firebase to prevent multiple compliance officers from reviewing the same case simultaneously.",
      "Automated bulk AMLA report submissions using PHP, SOAP web services and scheduled cron jobs.",
      "Improved user experience through responsive UI development, localisation and frontend performance optimisation.",
    ],
    technologies: [
      "Vue.js",
      "JavaScript",
      "Bulma CSS",
      "PHP",
      "NestJS",
      "Firebase",
      "REST APIs",
      "SOAP",
      "MySQL",
    ],
  },
  {
    id: "4",
    company: "MYXLAB, UNIVERSITI KEBANGSAAN MALAYSIA",
    role: "Research Assistant Intern",
    period: "Aug 2019 — Jan 2020",
    description:
      "Contributed to an IoT research environment involving smart waste management and computer vision.",
    highlights: [
      "Developed a Zero Waste Effective Management System using Laravel, Firebase and Google Maps API.",
      "Implemented a Python-based YOLO computer vision model to automate waste classification.",
      "Delivered hands-on Ionic and Laravel technical workshops to mentor students in mobile and web development.",
    ],
    technologies: [
      "Laravel",
      "Python",
      "YOLO",
      "Firebase",
      "Google Maps API",
      "Ionic",
      "REST APIs",
    ],
  },
  {
    id: "5",
    company: "SE INFINITY SDN BHD",
    role: "Programmer",
    period: "Jun 2016 — Aug 2017",
    description:
      "Developed government and enterprise web applications and supported technical delivery and user adoption.",
    highlights: [
      "Developed Sistem Akta Makanan Haiwan (eAMH) for the Department of Veterinary Services using Yii2, JavaScript, HTML5, Bootstrap and MySQL.",
      "Collaborated with project managers and business stakeholders to translate business processes into technical solutions.",
      "Delivered technology transfer and user onboarding sessions.",
      "Mentored interns through code reviews, debugging and hands-on guidance.",
    ],
    technologies: ["Yii2", "JavaScript", "HTML5", "Bootstrap", "MySQL", "PHP"],
  },
  {
    id: "6",
    company: "SE INFINITY SDN BHD",
    role: "Programmer Intern",
    period: "Jan 2016 — Jun 2016",
    description:
      "Contributed to government and corporate web development projects, gaining hands-on experience in application development, website maintenance and technical support.",
    highlights: [
      "Developed eKalendar, an event booking and management system for the Ministry of Domestic Trade and Cost of Living (KPDN) using PHP and Bootstrap to support event scheduling and administration.",
      "Built a proof-of-concept web application for PTPK using ASP.NET to demonstrate system capabilities and user interface concepts.",
      "Developed and maintained the company's corporate website using WordPress, gaining practical experience in web development, requirements gathering and production support.",
      "Enhanced the KESAS corporate website using Joomla to improve website performance, usability and content management.",
    ],
    technologies: [
      "PHP",
      "MySQL",
      "HTML5",
      "Bootstrap",
      "ASP.NET",
      "WordPress",
      "Joomla",
    ],
  },
];

export const education = [
  {
    qualification: "Master of Computer Science (Applied Computing)",
    institution: "Universiti Malaya (UM)",
    period: "Expected 2026",
    description:
      "Specialising in Applied Computing, with research focused on developing a transparent behavioural credit-scoring framework for Malaysia's embedded finance ecosystem, integrating machine learning, explainable AI (XAI) and LLM-based interpretation.",
  },
  {
    qualification: "Bachelor of Computer Science",
    institution: "Universiti Kebangsaan Malaysia (UKM)",
    period: "2021",
    description:
      "Computer Science graduate with experience in software development and research.",
  },
  {
    qualification: "Diploma in Information Technology",
    institution: "Politeknik Sultan Idris Shah",
    period: "2016",
    description:
      "Built a foundation in information technology, programming and software development, developing practical skills in designing and building software applications.",
  },
];

export const industrialProjects = [
  {
    name: "My Life Planning Platform — Clap@JC",
    company: "JUST BI SDN BHD (EPAM SYSTEMS)",
    category: "Enterprise Application",
    description:
      "An enterprise life-planning web application built with React and TypeScript, integrating .NET services and PostgreSQL. Delivered multilingual functionality, authentication, accessibility improvements and frontend performance optimisation.",
    technologies: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Ant Design",
      "Chart.js",
      ".NET Integration",
      "PostgreSQL",
      "Azure",
    ],
    image: myLifePlanningImage,
  },
  {
    name: "Datablender — JDE Peet's",
    company: "JUST BI SDN BHD (EPAM SYSTEMS)",
    category: "Enterprise Data Platform",
    description:
      "A data platform supporting data upload, processing and management. Implemented frontend features, FastAPI services and in-browser data processing using DuckDB-WASM and Web Workers.",
    technologies: [
      "React",
      "TypeScript",
      "Redux",
      "TanStack Query",
      "React Router",
      "Python",
      "FastAPI",
      "DuckDB-WASM",
      "PostgreSQL",
      "Azure Delta Lake",
    ],
  },
  {
    name: "No-Code Tools Platform",
    company: "MMOB",
    category: "SaaS / No-code Platform",
    description:
      "A no-code platform combining configurable UI composition and interactive workflow building to help businesses launch digital experiences in as little as one week.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Redux",
      "Storybook",
      "React Flow",
      "FastAPI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "AWS",
    ],
    image: noCodeToolsImage,
  },
  {
    name: "Cryptocurrency Trading Platform",
    company: "EASY CRYPTO",
    category: "Fintech",
    description:
      "A multilingual cryptocurrency trading platform supporting customer transactions, KYC integrations, payment gateways and OTC services.",
    technologies: [
      "Vue.js",
      "JavaScript",
      "PHP",
      "NestJS",
      "Firebase",
      "REST APIs",
      "SOAP",
    ],
    image: easyCryptoImage,
  },
  {
    name: "Zero Waste Effective Management System",
    company: "MYXLAB, UKM",
    category: "Research / IoT",
    description:
      "A smart waste management system using location-based services and a Python YOLO computer vision model for automated waste classification.",
    technologies: [
      "Laravel",
      "Python",
      "YOLO",
      "Firebase",
      "Google Maps API",
      "Ionic",
    ],
  },
  {
    name: "Sistem Akta Makanan Haiwan (eAMH)",
    company: "SE INFINITY SDN BHD",
    category: "Government Application",
    description:
      "A government web application developed for the Department of Veterinary Services to support animal feed regulatory processes.",
    technologies: ["Yii2", "PHP", "JavaScript", "HTML5", "Bootstrap", "MySQL"],
    image: eamhImage,
  },
  {
    name: "dataPetrol",
    company: "SE INFINITY SDN BHD",
    category: "Government Application",
    description:
      "A system for managing petroleum, diesel and gas prices in Malaysia, managed by the Ministry of Domestic Trade and Cost of Living (KPDNKK).",
    technologies: [],
  },
  {
    name: "eLatihan",
    company: "SE INFINITY SDN BHD",
    category: "Government Application",
    description:
      "A training management system developed for the Malaysian Highway Authority (LLM), using Laravel and jQuery.",
    technologies: ["Laravel", "jQuery"],
  },
  {
    name: "PatG Mobile",
    company: "SE INFINITY SDN BHD",
    category: "Government Application",
    description:
      "A mobile version of a rubber estate management system for staff of the Malaysian Rubber Board (LGM), supporting the management of rubber estate owners.",
    technologies: ["Laravel"],
  },
  {
    name: "Official Website KPDNKK",
    company: "SE INFINITY SDN BHD",
    category: "Government Website",
    description:
      "Maintained the previous official website of the Ministry of Domestic Trade and Cost of Living (KPDNKK), which was built using Joomla.",
    technologies: ["Joomla"],
  },
  {
    name: "Door Access System",
    company: "SE INFINITY SDN BHD",
    category: "Access Management System",
    description:
      "A door access management system developed for the Malaysian Highway Authority (LLM) using the Yii1 framework.",
    technologies: ["Yii1"],
  },
  {
    name: "Mamacare",
    company: "SE INFINITY SDN BHD",
    category: "Healthcare Management System",
    description:
      "An order management system for maternal care services offered by the National Population and Family Development Board.",
    technologies: ["Yii1"],
  },
  {
    name: "StatsTube",
    company: "SE INFINITY SDN BHD",
    category: "Media Management System",
    description:
      "A media file management system developed for the Department of Information Malaysia (DOSM), using the Yii2 framework.",
    technologies: ["Yii2"],
  },
  {
    name: "eKalendar KPDNKK",
    company: "SE INFINITY SDN BHD",
    category: "Event Management System",
    description:
      "An event management system for the Ministry of Domestic Trade and Cost of Living (KPDNKK), allowing users to create and manage events.",
    technologies: ["Yii2"],
  },
  {
    name: "Laravel Private Coaching",
    company: "SE INFINITY SDN BHD",
    category: "Technical Training",
    description:
      "Delivered Laravel framework training to staff and supported the development of an internal system for Majlis Perbandaran Ampang Jaya (MPAJ).",
    technologies: ["Laravel"],
  },
];

export const personalProjects = [
  {
    name: "Transparent Behavioural Credit Scoring Framework",
    period: "Oct 2025 — Present",
    status: "In Progress",
    category: "Master's Research · Explainable AI",
    description:
      "Designed an explainable AI behavioural credit-scoring framework for Malaysia's embedded finance ecosystem, applying transaction behaviour, machine learning, SHAP and AI-generated explanations.",
    technologies: [
      "Python",
      "Machine Learning",
      "SHAP",
      "Explainable AI",
      "LLMs",
      "RAG",
      "LangChain",
      "Pgvector",
      "Vector Search",
    ],
  },
  {
    name: "AI-Driven Attendance & Safety Monitoring System",
    period: "Jan 2026",
    status: "Completed",
    category: "AI · Computer Vision",
    description:
      "Built a Python-based AI system integrating face recognition, voice control and YOLOv8 pose monitoring to automate attendance tracking and detect unsafe postures in real time.",
    technologies: [
      "Python",
      "Face Recognition",
      "YOLOv8",
      "Computer Vision",
      "Voice Control",
    ],
  },
  {
    name: "Vision-Language Model Evaluation (Zero-Shot VQA)",
    period: "Jan 2026",
    status: "Completed",
    category: "AI Research · Multimodal AI",
    description:
      "Evaluated LLaVA and GPT-4V for zero-shot visual reasoning, analysing accuracy, hallucination and reliability in multimodal question answering.",
    technologies: [
      "Python",
      "LLaVA",
      "GPT-4V",
      "Vision-Language Models",
      "Zero-Shot VQA",
    ],
  },
  {
    name: "KANA — Learn Japanese Language",
    period: "Jan 2021 — Dec 2021",
    status: "Completed",
    category: "Educational Application",
    description:
      "Developed a Japanese language learning application using Vue.js as a collaboration project with The National University of Malaysia and Pelangi Publishing Group.",
    technologies: ["Vue.js", "JavaScript"],
  },
  {
    name: "Zero Waste Efficient Management: IoT Smart Bin",
    period: "Aug 2019 — Jun 2021",
    status: "Completed",
    category: "Research · IoT",
    description:
      "A grant-funded research project at Universiti Kebangsaan Malaysia focused on tracking and optimising waste management through an IoT-enabled smart bin.",
    technologies: ["IoT", "Smart Bin", "Ionic", "AngularJS", "Arduino"],
  },
  {
    name: "eBayar",
    period: "May 2019 — Aug 2019",
    status: "Completed",
    category: "Payment Management System",
    description:
      "Developed a system to manage and track payments for part-time staff at a sweet cake shop.",
    technologies: ["Laravel", "PJAX", "jQuery"],
  },
  {
    name: "myKek",
    period: "May 2019 — Jun 2019",
    status: "Completed",
    category: "Student Final Year Project",
    description:
      "Guided a student in developing a system for their final year project using Laravel.",
    technologies: ["Laravel"],
  },
  {
    name: "Smart Food Bank Box",
    period: "Aug 2018 — Jun 2019",
    status: "Completed",
    category: "IoT Application",
    description:
      "An Internet of Things project focused on a smart food bank box, built with Ionic 4 and AngularJS for the application and an Arduino board for the physical box.",
    technologies: ["Ionic 4", "AngularJS", "Arduino"],
  },
  {
    name: "Surau Finder",
    period: "Nov 2018 — Dec 2018",
    status: "Completed",
    category: "Android Application",
    description:
      "Developed an application to help students at Universiti Kebangsaan Malaysia find nearby prayer rooms within their faculties.",
    technologies: ["Android Studio"],
  },
];

export const certifications = [
  {
    name: "API Deployment Practitioner",
    issuer: "OpenAI",
    year: "2026",
  },
  {
    name: "Certified Partner Specialist — Gemini Enterprise Agent Development",
    issuer: "Google",
    year: "2026",
  },
];

export const technicalSkills = {
  frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Vue.js",
    "Redux",
    "TanStack Query",
    "React Router",
    "React Flow",
    "Storybook",
    "Ant Design",
    "HTML5",
    "CSS3/SCSS",
    "Tailwind CSS",
    "Bulma CSS",
    "Bootstrap",
    "WCAG",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "NestJS",
    "Python",
    "FastAPI",
    "PHP",
    "Laravel",
    "REST APIs",
    "SOAP",
    "OpenAPI",
    "Prisma",
  ],
  databases: [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "Firebase",
    "DuckDB-WASM",
  ],
  cloudAndDevOps: [
    "Azure",
    "AWS",
    "Azure Delta Lake",
    "Azure Monitor",
    "Amazon S3",
    "CloudWatch",
    "Docker",
    "Kubernetes",
    "CI/CD",
  ],
  testingAndQuality: [
    "Jest",
    "Pytest",
    "Playwright",
    "Postman",
    "SonarQube",
    "Lighthouse",
    "NVDA",
  ],
  architectureAndTools: [
    "Microservices",
    "Component Architecture",
    "Micro Frontends",
    "Event-Driven Architecture",
    "API Integration",
    "Git",
    "GitLab",
    "Azure Repos",
  ],
  aiAndDevelopment: [
    "Claude Code",
    "OpenAI",
    "Google ADK",
    "LangChain",
    "RAG",
    "LLMs",
    "Vector Search",
  ],
};
