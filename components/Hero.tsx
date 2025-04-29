'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
// import Image from 'next/image';
// import { motion } from 'framer-motion';
import siteSettings from '@/data/settings.json';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const { name, title, typingTexts, ctaPrimary, ctaSecondary } = siteSettings.hero;

  const textArray = useMemo(() => typingTexts, []);

  useEffect(() => {
    const handleTyping = () => {
      const current = loopNum % textArray.length;
      const fullText = textArray[current];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, textArray]);

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-radial from-accent-light to-white dark:from-gray-800 dark:to-gray-900 transition-colors duration-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"></div>
      <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-between md:gap-8 relative z-10 md:pt-0 px-0 md:px-4">
        <div className="text-left w-full pl-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gray-600 dark:text-gray-400">Hi, I&apos;m</span><br />
            <span className="text-primary">{name}</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-5">{title}</p>
          <div className="typing-text h-10 text-primary font-medium mb-8 text-xl md:text-2xl">
            {text}
            <span className="animate-blink">|</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-start">
            <Link
              href={ctaPrimary.url}
              className="px-7 md:px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all duration-300 transform hover:scale-105 text-sm md:text-base w-fit"
            >
              {ctaPrimary.text}
            </Link>
            <Link
              href={ctaSecondary.url}
              className="px-5 py-2.5 border-2 border-primary text-primary dark:text-primary rounded-lg hover:bg-primary hover:text-white dark:hover:text-white transition-all duration-300 transform hover:scale-105 text-sm md:text-base w-fit"
            >
              {ctaSecondary.text}
            </Link>
          </div>
          {/* <p className="mb-8 max-w-lg text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            {description}
          </p> */}
        </div>

        {/* <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden md:block relative mt-8 md:mt-0"
        >
          <div className="w-80 h-80 rounded-lg relative overflow-hidden border-4 border-primary shadow-xl">
            <Image
              src="/images/profile.jpg"
              alt={name}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default Hero; 