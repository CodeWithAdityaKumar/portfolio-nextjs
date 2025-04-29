import projectsData from '@/data/projects.json';
import servicesData from '@/data/services.json';
import settingsData from '@/data/settings.json';
import skillsData from '@/data/skills.json';

// Project data types
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  github: string;
  live: string;
  featured: boolean;
}

export interface ProjectsData {
  featured: Project[];
  all: Project[];
}

// Service data types
export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  detailedDescription: string;
  features: string[];
}

export interface ServicesData {
  featured: Service[];
  all: Service[];
}

// Settings data types
export interface HeroSettings {
  name: string;
  title: string;
  description: string;
  typingTexts: string[];
  ctaPrimary: {
    text: string;
    url: string;
  };
  ctaSecondary: {
    text: string;
    url: string;
  };
}

export interface AboutSettings {
  shortBio: string;
  resumeUrl: string;
  details: {
    name: string;
    pic: string;
    email: string;
    location: string;
    experience: string;
    education: string;
  };
}

export interface ContactSettings {
  email: string;
  phone: string;
  location: string;
  mapUrl: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    instagram: string;
    whatsapp: string;
  };
}

export interface Settings {
  siteTitle: string;
  siteDescription: string;
  hero: HeroSettings;
  about: AboutSettings;
  contact: ContactSettings;
  footer: {
    copyrightText: string;
  };
}

// Skills data types
export interface TechnicalSkill {
  name: string;
  icon: string;
  percentage: number;
}

export interface Tool {
  name: string;
  icon: string;
}

export interface OtherSkill {
  title: string;
  icon: string;
  description: string;
}

export interface SkillsData {
  technicalSkills: TechnicalSkill[];
  tools: Tool[];
  otherSkills: OtherSkill[];
}

// Export the data
export const getProjectsData = (): ProjectsData => projectsData;
export const getServicesData = (): ServicesData => servicesData;
export const getSettingsData = (): Settings => settingsData;
export const getSkillsData = (): SkillsData => skillsData;

// Helper functions to get specific data
export const getFeaturedProjects = (): Project[] => projectsData.featured;
export const getAllProjects = (): Project[] => projectsData.all;
export const getFeaturedServices = (): Service[] => servicesData.featured;
export const getAllServices = (): Service[] => servicesData.all;
export const getAboutData = (): AboutSettings => settingsData.about;
export const getContactData = (): ContactSettings => settingsData.contact;
export const getHeroData = (): HeroSettings => settingsData.hero; 