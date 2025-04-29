'use client';

import { motion } from 'framer-motion';
import {FaExternalLinkAlt } from 'react-icons/fa';
// import Link from 'next/link';
import Image from 'next/image';

const ProjectsPreview = () => {
  const recentProjects = [
    {
      title: 'The Vision Academy',
      description: 'A full Stack school management system',
      image: '/images/projects/TheVisionAcademy.png',
      tags: ['web', 'Next.js', 'Firebase', 'Tailwind CSS'],
      // github: '#',
      live: 'https://thevisionacademy.vercel.app/'
    },
    {
      title: 'AKMovies4UPro',
      description: 'A movie streaming platform with a user-friendly interface',
      image: '/images/projects/AKMovies4UPro.png',
      tags: ['web', 'NextJS', 'Tailwind CSS', 'Shadcn UI', 'Firebase'],
      // github: '#',
      live: 'https://akmovies4upro.vercel.app/'
    },
    {
      title: 'Endeavor : SLIET Clone using ReactJS',
      description: 'A full clone and making it responsive of Endeavor website',
      image: '/images/projects/Endeavour.png',
      tags: ['web', 'React', 'CSS', 'JavaScript'],
      // github: '#',
      live: 'https://endeavoursliet.vercel.app/'
    },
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
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">Recent Projects</h1>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {/* <a href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary transition-colors" >
                      <FaGithub />
                      <span>Code</span>
                    </a> */}
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* <div className="text-center mt-12">
            <Link 
              href="/projects" 
              className="inline-block px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition-colors"
            >
              View All Projects
            </Link>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsPreview; 