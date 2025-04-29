'use client';

import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaPhp, FaDatabase, FaPython, FaLinux, FaGithub, FaTerminal, FaNodeJs, FaAngular, FaWordpress, FaReact, FaGit } from 'react-icons/fa';
import { SiNextdotjs, SiPrisma } from 'react-icons/si';

const SkillsDetailed = () => {
  const technicalSkills = [
    { name: 'HTML', icon: FaHtml5, level: 90 },
    { name: 'CSS', icon: FaCss3Alt, level: 60 },
    { name: 'JavaScript', icon: FaJs, level: 85 },
    { name: 'React.js', icon: FaReact, level: 75 },
    { name: 'Next.js', icon: SiNextdotjs, level: 70 },
    { name: 'Angular', icon: FaAngular, level: 50 },
    { name: 'Node.js', icon: FaNodeJs, level: 75 },
    { name: 'PHP', icon: FaPhp, level: 10 },
    { name: 'MySQL', icon: FaDatabase, level: 20 },
    { name: 'PYTHON', icon: FaPython, level: 10 },
    { name: 'WordPress', icon: FaWordpress, level: 25 },
    { name: 'Prisma.js', icon: SiPrisma, level: 20 },
    { name: 'LINUX', icon: FaLinux, level: 40 },
    { name: 'Git', icon: FaGit, level: 65 },
    { name: 'TERMUX', icon: FaTerminal, level: 65 },
    { name: 'GITHUB', icon: FaGithub, level: 60 },
  ];

  const frontendSkills = technicalSkills.filter(skill => 
    ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'Angular'].includes(skill.name)
  );

  const backendSkills = technicalSkills.filter(skill => 
    ['PHP', 'MySQL', 'PYTHON', 'Node.js', 'WordPress', 'Prisma.js'].includes(skill.name)
  );

  const toolsSkills = technicalSkills.filter(skill => 
    ['LINUX', 'TERMUX', 'GITHUB', 'Git'].includes(skill.name)
  );

  return (
    <section className="pt-32 pb-20 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">My Skills</h1>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Here&apos;s a comprehensive overview of my technical skills and proficiencies. I&apos;m constantly learning and adding to my skill set.
          </p>

          <div className="max-w-6xl mx-auto space-y-12">
            {/* Frontend Skills */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
              <h2 className="text-2xl font-bold mb-6">Frontend Development</h2>
              <div className="space-y-6">
                {frontendSkills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <skill.icon className="text-primary text-xl" />
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend Skills */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
              <h2 className="text-2xl font-bold mb-6">Backend Development</h2>
              <div className="space-y-6">
                {backendSkills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <skill.icon className="text-primary text-xl" />
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Technologies */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
              <h2 className="text-2xl font-bold mb-6">Tools & Technologies</h2>
              <div className="space-y-6">
                {toolsSkills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <skill.icon className="text-primary text-xl" />
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-full bg-primary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsDetailed; 