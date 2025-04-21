'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { FaSun, FaMoon, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileMenuButton = document.getElementById('mobile-menu-button');
      
      if (
        isMobileMenuOpen &&
        mobileMenu &&
        !mobileMenu.contains(event.target as Node) &&
        mobileMenuButton &&
        !mobileMenuButton.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-soft z-50 transition-colors duration-300">
        <nav className="container mx-auto px-4 py-4 md:px-8 md:py-6 flex justify-between items-center">
          <Link href="/" className="text-4xl font-bold">
            <span className="text-gray-800 dark:text-white">Adi</span>
            <span className="text-primary">tya</span>
          </Link>
          <ul className="hidden md:flex md:items-center space-x-8 text-md font-bold uppercase">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
            <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/projects" className="hover:text-primary transition-colors">Projects</Link></li>
            <li><Link href="/skills" className="hover:text-primary transition-colors">Skills</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li>
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-accent-light dark:bg-gray-700 hover:bg-accent transition-colors"
              >
                {theme === 'dark' ? (
                  <FaSun className="text-primary" />
                ) : (
                  <FaMoon className="text-accent" />
                )}
              </button>
            </li>
          </ul>
          <div className="md:hidden flex items-center space-x-4">
            <button 
              id="theme-toggle-mobile" 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-accent-light dark:bg-gray-700 hover:bg-accent transition-colors"
            >
              {theme === 'dark' ? (
                <FaSun className="text-primary" />
              ) : (
                <FaMoon className="text-accent" />
              )}
            </button>
            <button 
              className="p-2 cursor-pointer z-50 relative" 
              id="mobile-menu-button" 
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <FaTimes className="text-2xl text-primary" />
              ) : (
                <div className="hamburger space-y-1.5">
                  <span className="block w-6 h-0.5 bg-primary dark:bg-accent rounded-lg"></span>
                  <span className="block w-6 h-0.5 bg-primary dark:bg-accent rounded-lg"></span>
                  <span className="block w-6 h-0.5 bg-primary dark:bg-accent rounded-lg"></span>
                </div>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div 
        id="mobile-menu" 
        className={`fixed inset-0 bg-white dark:bg-gray-800 transform ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-300 ease-in-out z-40`}
      >
        <div className="p-4 relative">
          <ul className="space-y-4 mt-24 text-xl font-bold uppercase">
            <li><Link href="/" className="block hover:text-primary transition-colors" onClick={toggleMobileMenu}>Home</Link></li>
            <li><Link href="/about" className="block hover:text-primary transition-colors" onClick={toggleMobileMenu}>About</Link></li>
            <li><Link href="/services" className="block hover:text-primary transition-colors" onClick={toggleMobileMenu}>Services</Link></li>
            <li><Link href="/projects" className="block hover:text-primary transition-colors" onClick={toggleMobileMenu}>Projects</Link></li>
            <li><Link href="/skills" className="block hover:text-primary transition-colors" onClick={toggleMobileMenu}>Skills</Link></li>
            <li><Link href="/contact" className="block hover:text-primary transition-colors" onClick={toggleMobileMenu}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header; 