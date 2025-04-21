'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { FaDownload, FaArrowRight } from 'react-icons/fa';
import { getAboutData, getSettingsData } from '@/utils/data';

interface AboutPreviewProps {
  name?: string;
  imageUrl?: string;
  roles?: string[];
  description?: string;
  cvLink?: string;
}

const AboutPreview = ({
  name,
  imageUrl,
  roles,
  description,
  cvLink,
}: AboutPreviewProps) => {
  const settings = getSettingsData();
  const aboutData = getAboutData();
  
  // Use prop values first, then fall back to settings data if not provided
  const displayName = name || aboutData.details.name;
  const displayImage = imageUrl || "/images/profile.jpg";
  const displayRoles = roles || settings.hero.typingTexts;
  const displayDescription = description || aboutData.shortBio;
  const displayCvLink = cvLink || aboutData.resumeUrl;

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
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-2">About <span className="text-gradient">Me</span></h2>
            <div className="w-24 h-1 gradient-bg mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="shadow-xl rounded-lg overflow-hidden relative max-w-md mx-auto md:mx-0">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-purple-600 rounded-lg blur opacity-20 animate-pulse"></div>
              <div className="relative">
                <Image
                  src={displayImage}
                  alt={`${displayName} profile photo`}
                  width={300}
                  height={400}
                  className="w-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-semibold mb-4">
                  I&apos;m {displayName} and I&apos;m a{' '}
                  <br className='md:hidden' />
                  <span className="text-gradient">
                    <TypeAnimation
                      sequence={
                        displayRoles.reduce((acc: (string | number)[], role) => {
                          return [...acc, role, 1000];
                        }, []).slice(0, -1)
                      }
                      wrapper="span"
                      speed={50}
                      repeat={Infinity}
                    />
                  </span>
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {displayDescription}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center px-6 py-3 rounded-lg gradient-bg text-white hover:opacity-90 transition-all transform hover:scale-[1.02] font-medium"
                  >
                    <span>More About Me</span>
                    <FaArrowRight className="ml-2 text-sm" />
                  </Link>
                  <Link
                    href={displayCvLink}
                    className="inline-flex items-center px-6 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-all transform hover:scale-[1.02] font-medium"
                    target="_blank"
                  >
                    <FaDownload className="mr-2 text-sm" />
                    <span>Download CV</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview; 