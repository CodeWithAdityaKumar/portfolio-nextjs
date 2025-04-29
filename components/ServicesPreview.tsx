'use client';

import { motion } from 'framer-motion';
import { FaDesktop, FaCode, FaMobileAlt, FaServer } from 'react-icons/fa';
// import Link from 'next/link';

const ServicesPreview = () => {
  const services = [
    {
      icon: <FaDesktop className="text-4xl text-primary" />,
      title: 'Web Development',
      description: 'Creating responsive and user-friendly websites using the latest technologies and frameworks.',
    },
    {
      icon: <FaCode className="text-4xl text-primary" />,
      title: 'Frontend Development',
      description: 'Building intuitive user interfaces with React, Next.js, and modern CSS frameworks.',
    },
    {
      icon: <FaServer className="text-4xl text-primary" />,
      title: 'Backend Development',
      description: 'Developing robust server-side applications with Node.js and other backend technologies.',
    },
    {
      icon: <FaMobileAlt className="text-4xl text-primary" />,
      title: 'Mobile-First Design',
      description: 'Ensuring websites perform flawlessly across all devices, from desktops to smartphones.',
    },
    // {
    //   icon: <FaPalette className="text-4xl text-primary" />,
    //   title: 'UI/UX Design',
    //   description: 'Crafting beautiful interfaces that provide exceptional user experiences.',
    // },
    
  ];

  return (
    <section id="services" className="py-20 transition-colors duration-300 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-2">My Services</h2>
            <div className="flex items-center justify-center gap-4 mb-6">
              {/* <span className="w-8 h-[1px] bg-gray-300 dark:bg-gray-700"></span>
              <span className="text-primary font-medium">What I Offer</span>
              <span className="w-8 h-[1px] bg-gray-300 dark:bg-gray-700"></span> */}
            </div>
            {/* <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              I provide a range of services to help businesses and individuals build their digital presence and create meaningful experiences online.
            </p> */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* <div className="text-center">
            <Link
              href="/services"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all duration-300 transform hover:scale-105"
            >
              View All Services
            </Link>
          </div> */}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview; 