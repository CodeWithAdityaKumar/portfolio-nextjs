'use client';

import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaGit, FaDocker, FaAws, FaFigma } from 'react-icons/fa';

const Skills = () => {
  const skills = [
    { name: 'HTML5', icon: FaHtml5, level: 90 },
    { name: 'CSS3', icon: FaCss3Alt, level: 85 },
    { name: 'JavaScript', icon: FaJs, level: 88 },
    { name: 'React', icon: FaReact, level: 85 },
    { name: 'Node.js', icon: FaNodeJs, level: 80 },
    { name: 'Python', icon: FaPython, level: 75 },
  ];

  const tools = [
    { name: 'Git', icon: FaGit },
    { name: 'Docker', icon: FaDocker },
    { name: 'AWS', icon: FaAws },
    { name: 'Figma', icon: FaFigma },
  ];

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

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Technical Skills */}
            <div className="space-y-8">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
                <h2 className="text-2xl font-bold mb-6">Technical Skills</h2>
                <div className="space-y-6">
                  {skills.map((skill, index) => (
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

            {/* Tools & Technologies */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
              <h2 className="text-2xl font-bold mb-6">Tools & Technologies</h2>
              <div className="grid grid-cols-2 gap-6">
                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <tool.icon className="text-4xl text-primary" />
                    <span className="font-medium">{tool.name}</span>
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

export default Skills; 