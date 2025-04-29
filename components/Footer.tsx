'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaEnvelope, FaPhone, FaMapMarkerAlt, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const Footer = () => {


  const router = useRouter();

  const handleClick = () => {
    router.push('/contact'); // Redirects to /target-page
  };


  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-16 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Column */}
          <div>
            <Link href="/" className="text-2xl font-bold text-primary mb-4 inline-block">
              Aditya<span className="text-gray-900 dark:text-white">Kumar</span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              A passionate developer and designer creating beautiful and functional digital experiences.
            </p>
            <div className="flex space-x-3">
              <a 
                href="https://github.com/CodeWithAdityaKumar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="GitHub"
              >
                <FaGithub size={16} />
              </a>
              <a 
                href="https://www.linkedin.com/in/aditya-kumar-536019289/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={16} />
              </a>
              <a 
                href="https://x.com/Adityak23482293" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Twitter"
              >
                <FaTwitter size={16} />
              </a>
              <a 
                href="https://www.instagram.com/wishmaster_ak" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
              <a 
                href="https://wa.me/919835380073" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="text-primary mt-1">
                  <FaEnvelope size={16} />
                </div>
                <a href="mailto:ak6414119@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  ak6414119@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-primary mt-1">
                  <FaPhone size={16} />
                </div>
                <a href="tel:+919835380073" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                  +91 9835380073
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-primary mt-1">
                  <FaMapMarkerAlt size={16} />
                </div>
                <span className="text-gray-600 dark:text-gray-400">
                  SLIET, Sangrur, Punjab, India
                </span>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Stay Updated</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Subscribe to my newsletter for updates on my latest projects and tech articles.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="px-2 py-2 rounded-l-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary flex-1"
              />
              <button 
                type="button" 
                className="bg-primary text-white px-2 py-2 rounded-r-lg hover:bg-primary-dark transition-colors whitespace-nowrap"
                onClick={handleClick}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="border-t border-gray-200 dark:border-gray-700 pt-6 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 flex items-center justify-center flex-wrap gap-1">
            &copy; {new Date().getFullYear()} Aditya Kumar. All rights reserved. Made with 
            <FaHeart className="text-primary" size={14} /> in India
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 