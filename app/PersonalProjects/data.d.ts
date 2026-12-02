type Profile = {
  name: string;
  nickname: string;
  title: string;
  experience: string;
  subtitle: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
};

type Experiences = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
};

type Education = {
  qualification: string;
  institution: string;
  period: string;
  description: string;
};

type IndustrialProjects = {
  name: string;
  company: string;
  category: string;
  description: string;
  technologies: string[];
};

type PersonalProjects = {
  name: string;
  period: string;
  status: string;
  category: string;
  description: string;
  technologies: string[];
};

type Certifications = {
  name: string;
  issuer: string;
  year: string;
};

type TechnicalSkills = {
  frontend: string[];
  backend: string[];
  databases: string[];
  cloudAndDevOps: string[];
  testingAndQuality: string[];
  architectureAndTools: string[];
  aiAndDevelopment: string[];
};
