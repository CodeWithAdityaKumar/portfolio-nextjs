'use client';

import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedinIn, FaTwitter, FaCheckCircle, FaTimes, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { getContactData } from '@/utils/data';

interface ContactDetailedProps {
  email?: string;
  phone?: string;
  location?: string;
  mapUrl?: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    whatsapp?: string;
  };
}

const ContactDetailed = ({
  email,
  phone,
  location,
  mapUrl,
  socialLinks
}: ContactDetailedProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Get contact data from settings
  const contactData = getContactData();
  
  // Use props or fall back to data from settings
  const displayEmail = email || contactData.email;
  const displayPhone = phone || contactData.phone;
  const displayLocation = location || contactData.location;
  const displayMapUrl = mapUrl || contactData.mapUrl;
  const displaySocialLinks = socialLinks || contactData.socialLinks;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    // Map capitalized field names to lowercase state properties
    const stateKey = name.toLowerCase().charAt(0) + name.slice(1);
    setFormData(prevState => ({
      ...prevState,
      [stateKey]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Start loading
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const scriptURL = "https://script.google.com/macros/s/AKfycbwBSTPhRG8qw4PIuUAR6P5DwCT-ZsFUNp4ykqg9RRO-G1jlckvRELMXVGqKeupyw5JEUw/exec";
    const form = e.target as HTMLFormElement;

    fetch(scriptURL, { method: "POST", body: new FormData(form) })
      .then(() => {
        // Show success message
        setSubmitSuccess(true);
        
        // Show confirmation modal
        setShowConfirmation(true);
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          subject: '',
          message: '',
        });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      })
      .catch((error) => console.error("Error!", error.message))
      .finally(() => {
        // Stop loading
        setIsSubmitting(false);
      });
  };

  const closeConfirmation = () => {
    setShowConfirmation(false);
  };

  return (
    <section className="mt-10 py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
          {/* <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div> */}
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>
            
            {/* Success message */}
            {submitSuccess && (
              <div className="mb-6 p-4 bg-green-100 dark:bg-green-800 rounded-lg text-green-800 dark:text-green-100">
                <p className="font-medium">Thanks for contacting me! I&apos;ll get back to you soon.</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} name="google-sheet" className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white transition-all"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white transition-all"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="Phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white transition-all"
                  placeholder="+1234567890"
                />
              </div>
              
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="Address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white transition-all"
                  placeholder="Your address"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="Subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white transition-all"
                  placeholder="Project Inquiry"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="Message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white transition-all resize-none"
                  placeholder="Hello, I&apos;d like to talk about..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-6 text-white rounded-lg bg-primary hover:opacity-90 transition-all transform hover:scale-[1.02] font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary flex items-center justify-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-primary text-white">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</h4>
                    <a href={`mailto:${displayEmail}`} className="text-lg font-medium hover:text-primary dark:hover:text-primary transition-colors">
                      {displayEmail}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-primary text-white">
                    <FaPhone className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</h4>
                    <a href={`tel:${displayPhone}`} className="text-lg font-medium hover:text-primary dark:hover:text-primary transition-colors">
                      {displayPhone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-primary text-white">
                    <FaMapMarkerAlt className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</h4>
                    <p className="text-lg font-medium">
                      {displayLocation.split(',')[0]}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {displayLocation.split(',').slice(1).join(',')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4">Social Profiles</h4>
                <div className="flex space-x-4">
                  <a 
                    href={displaySocialLinks.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-primary text-gray-700 hover:text-white dark:text-gray-300 transition-all duration-300"
                  >
                    <FaGithub className="text-xl" />
                  </a>
                  <a 
                    href={displaySocialLinks.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-primary text-gray-700 hover:text-white dark:text-gray-300 transition-all duration-300"
                  >
                    <FaLinkedinIn className="text-xl" />
                  </a>
                  <a 
                    href={displaySocialLinks.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-primary text-gray-700 hover:text-white dark:text-gray-300 transition-all duration-300"
                  >
                    <FaTwitter className="text-xl" />
                  </a>
                  <a 
                    href={displaySocialLinks.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-primary text-gray-700 hover:text-white dark:text-gray-300 transition-all duration-300"
                  >
                    <FaInstagram className="text-xl" />
                  </a>
                  <a 
                    href={displaySocialLinks.whatsapp} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-primary text-gray-700 hover:text-white dark:text-gray-300 transition-all duration-300"
                  >
                    <FaWhatsapp className="text-xl" />
                  </a>
                </div>
              </div>
            </div>
            
            {/* Map */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 overflow-hidden h-[400px]">
              <iframe 
                src={displayMapUrl} 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: '0.75rem' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-8 max-w-md w-full relative"
          >
            <button 
              onClick={closeConfirmation}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <FaTimes className="text-xl" />
            </button>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full mb-4">
                <FaCheckCircle className="text-4xl text-green-600 dark:text-green-400" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Message Sent Successfully!</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Thank you for reaching out! I will get back to you as soon as possible.
              </p>
              
              <button
                onClick={closeConfirmation}
                className="px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-all transform hover:scale-[1.02] font-medium"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default ContactDetailed;