export interface Experience {
  role: string;
  company: string;
  period: string;
  details: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Interest {
  title: string;
  period?: string;
  details: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  contact: {
    phone: string;
    address: string;
    email: string;
  };
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  languages: string[];
  interests: Interest[];
  coverLetter: {
    title: string;
    content: string[];
  };
  labels: {
    contact: string;
    skills: string;
    languages: string;
    interests: string;
    education: string;
    experience: string;
    hobbies: string;
    coverLetter: string;
  }
}

export enum ConnectionStatus {
  DISCONNECTED = 'disconnected',
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  ERROR = 'error',
}
