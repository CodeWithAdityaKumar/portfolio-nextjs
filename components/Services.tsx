'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import Link from 'next/link';
import { getAllServices } from '@/utils/data';
import { getIconByName } from '@/utils/icons';

interface ServiceItem {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
}

interface ServicesProps {
  title?: string;
  description?: string;
  services?: ServiceItem[];
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaButtonLink?: string;
}

const Services = ({
  // title = "My Services",
  description = "I offer a comprehensive range of web development services to help businesses and individuals establish a strong online presence. Whether you need a complete website built from scratch or want to improve your existing digital platform, I can help you achieve your goals.",
  services: propServices,
  ctaTitle = "Ready to Work Together?",
  ctaDescription = "I'm available for freelance projects and collaborations. Let's discuss how I can help you achieve your goals.",
  ctaButtonText = "Get in Touch",
  ctaButtonLink = "/contact"
}: ServicesProps) => {
  // Get services data from JSON
  const servicesData = getAllServices();
  
  // Map the services data to the format expected by the component
  const servicesFromData = servicesData.map(service => ({
    icon: getIconByName(service.icon, "text-4xl text-white"),
    title: service.title,
    description: service.description,
    features: service.features,
  }));
  
  // Use provided services or fall back to data from JSON
  const displayServices = propServices || servicesFromData;

  return (
    <section className="py-20 transition-colors duration-300 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">My <span className="text-gradient">Services</span></h1>
            <div className="w-24 h-1 gradient-bg mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mt-4">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gradient font-bold mt-1">•</span>
                      <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-center">{ctaTitle}</h2>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-8">
              {ctaDescription}
            </p>
            <div className="text-center">
              <Link
                href={ctaButtonLink}
                className="inline-flex items-center px-8 py-3 gradient-bg text-white rounded-lg hover:opacity-90 transition-all transform hover:scale-[1.02] font-medium"
              >
                {ctaButtonText}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 