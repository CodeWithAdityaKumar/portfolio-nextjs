'use client';

import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';
import { getContactData } from '@/utils/data';

interface ContactPreviewProps {
  email?: string;
  phone?: string;
  location?: string;
}

const ContactPreview = ({
  email,
  phone,
  location
}: ContactPreviewProps) => {
  // Get contact data from settings
  const contactData = getContactData();
  
  // Use props or fall back to data from settings
  const displayEmail = email || contactData.email;
  const displayPhone = phone || contactData.phone;
  const displayLocation = location || contactData.location;

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In <span className="text-gradient">Touch</span></h2>
            <div className="w-24 h-1 gradient-bg mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-600 dark:text-gray-300 mt-4">
              Feel free to contact me for any project or collaboration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center mb-4">
                  <FaEnvelope className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <a href={`mailto:${displayEmail}`} className="text-gray-600 dark:text-gray-300 hover:text-gradient transition-colors">
                  {displayEmail}
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center mb-4">
                  <FaPhone className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Phone</h3>
                <a href={`tel:${displayPhone}`} className="text-gray-600 dark:text-gray-300 hover:text-gradient transition-colors">
                  {displayPhone}
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center mb-4">
                  <FaMapMarkerAlt className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {displayLocation}
                </p>
              </div>
            </motion.div>
          </div>
          
          <div className="text-center">
            <Link 
              href="/contact" 
              className="inline-flex items-center px-6 py-3 rounded-lg gradient-bg text-white hover:opacity-90 transition-all transform hover:scale-[1.02] font-medium"
            >
              <span>Contact Me</span>
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactPreview; 