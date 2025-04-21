'use client';

import { motion } from 'framer-motion';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaDatabase, 
  FaGitAlt, 
  FaServer,
  FaTools
} from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss } from 'react-icons/si';
import Link from 'next/link';
import skillsData from '@/data/skills.json';
import { IconType } from 'react-icons';

const SkillsPreview = () => {
  // Map to convert string icon names to actual icon components
  const iconMap: Record<string, IconType> = {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaNodeJs,
    FaPython,
    FaDatabase,
    FaGitAlt,
    FaServer,
    FaTools,
    SiTypescript,
    SiNextdotjs,
    SiTailwindcss
  };

  // Get the first 8 skills from the technical skills array
  const skills = skillsData.technicalSkills.slice(0, 8);

  return (
    <section id="skills" className="py-20 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">My <span className="text-gradient">Skills</span></h2>
            <div className="w-24 h-1 gradient-bg mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
              I&apos;ve worked with a variety of technologies in the web development world. Here&apos;s my tech stack:
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => {
              const IconComponent = iconMap[skill.icon];
              
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center hover:shadow-lg transition transform hover:-translate-y-1"
                >
                  <div className="flex justify-center items-center mb-4">
                    {IconComponent && <IconComponent className="text-5xl text-primary" />}
                  </div>
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                  <div className="mt-3 relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <div
                      className="absolute top-0 left-0 h-2 rounded-full gradient-bg"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/skills"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all duration-300 transform hover:scale-105"
            >
              View All Skills
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsPreview; 