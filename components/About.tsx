'use client';

import { motion } from 'framer-motion';
// import { FaDownload } from 'react-icons/fa';
import Image from 'next/image';

const About = () => {
  return (
    <section className="py-20 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
              <div className="flex flex-col items-center mb-8">
                <div className="w-48 h-48 rounded-full overflow-hidden mb-4 relative">
                  <Image
                    src="/images/profile.jpg"
                    alt="Aditya Kumar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 192px, 192px"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2">Aditya Kumar</h3>
                <p className="text-gray-600 dark:text-gray-400">Web Developer & Designer</p>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="font-semibold min-w-[100px] text-primary">Name:</span>
                  <span>Aditya Kumar</span>
                </div>
                <div className="flex gap-4">
                  <span className="font-semibold min-w-[100px] text-primary">Email:</span>
                  <span>ak6414119@gmail.com</span>
                </div>
                <div className="flex gap-4">
                  <span className="font-semibold min-w-[100px] text-primary">Location:</span>
                  <span>Sant Longowal Institute of Engineering and Technology, Sangrur, Punjab</span>
                </div>
                <div className="flex gap-4">
                  <span className="font-semibold min-w-[100px] text-primary">Experience:</span>
                  <span>3+ Years</span>
                </div>
                <div className="flex gap-4">
                  <span className="font-semibold min-w-[100px] text-primary">Education:</span>
                  <span>B.Tech in Computer Science</span>
                </div>
                <div className="flex gap-4">
                  <span className="font-semibold min-w-[100px] text-primary">Languages:</span>
                  <span>English, Hindi</span>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
                <h3 className="text-2xl font-bold mb-6">Work Experience</h3>
                <div className="space-y-6">
                  <div className="relative pl-8 border-l-2 border-primary">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                    <h4 className="text-xl font-semibold">Senior Web Developer</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">Tech Company</p>
                    <p className="text-sm text-gray-500">2022 - Present</p>
                    <p className="mt-2">Led development of multiple web applications using modern technologies.</p>
                  </div>
                  <div className="relative pl-8 border-l-2 border-primary">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                    <h4 className="text-xl font-semibold">Web Developer</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">Digital Agency</p>
                    <p className="text-sm text-gray-500">2020 - 2022</p>
                    <p className="mt-2">Developed and maintained client websites using React and Node.js.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-soft">
                <h3 className="text-2xl font-bold mb-6">Education</h3>
                <div className="relative pl-8 border-l-2 border-primary">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                  <h4 className="text-xl font-semibold">B.Tech in Computer Science</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">SLIET</p>
                  <p className="text-sm text-gray-500">2016 - 2020</p>
                  <p className="mt-2">Graduated with honors in Computer Science and Engineering.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 