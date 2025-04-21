import React from 'react';
import { IconType } from 'react-icons';
import { 
  FaDesktop, FaCode, FaMobileAlt, FaPalette, FaServer, 
  FaSearch, FaRocket, FaTools, FaHtml5, FaCss3Alt, 
  FaJs, FaReact, FaNodeJs, FaPython, FaDatabase, 
  FaGitAlt, FaGithub, FaFigma, FaGraduationCap, 
  FaBriefcase, FaLanguage, FaChrome, FaDownload, FaArrowRight 
} from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiNextdotjs, SiPostman, SiAdobexd } from 'react-icons/si';

// Map string icon names to actual React icons
const iconMap: Record<string, IconType> = {
  // Service icons
  'FaDesktop': FaDesktop,
  'FaCode': FaCode,
  'FaMobileAlt': FaMobileAlt,
  'FaPalette': FaPalette,
  'FaServer': FaServer,
  'FaSearch': FaSearch,
  'FaRocket': FaRocket,
  'FaTools': FaTools,
  
  // Skill icons
  'FaHtml5': FaHtml5,
  'FaCss3Alt': FaCss3Alt,
  'FaJs': FaJs,
  'FaReact': FaReact,
  'FaNodeJs': FaNodeJs,
  'FaPython': FaPython,
  'FaDatabase': FaDatabase,
  'FaGitAlt': FaGitAlt,
  'FaGithub': FaGithub,
  'FaFigma': FaFigma,
  'SiTailwindcss': SiTailwindcss,
  'SiTypescript': SiTypescript,
  'SiNextdotjs': SiNextdotjs,
  'SiPostman': SiPostman,
  'SiAdobexd': SiAdobexd,
  'FaChrome': FaChrome,
  
  // About section icons
  'FaGraduationCap': FaGraduationCap,
  'FaBriefcase': FaBriefcase,
  'FaLanguage': FaLanguage,
  'FaDownload': FaDownload,
  'FaArrowRight': FaArrowRight
};

// Function to get icon component from icon name string
export const getIconByName = (iconName: string, className?: string): React.ReactElement | null => {
  const IconComponent = iconMap[iconName];
  return IconComponent ? <IconComponent className={className || ''} /> : null;
};

export default iconMap; 