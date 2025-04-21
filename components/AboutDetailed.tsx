'use client';

import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaLanguage, FaDownload } from 'react-icons/fa';
import Image from 'next/image';
import { TypeAnimation } from 'react-type-animation';
import { getAboutData, getSettingsData, getSkillsData } from '@/utils/data';
import iconMap from '@/utils/icons';

interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

interface WorkExperience {
  position: string;
  company: string;
  period: string;
  description: string;
}

interface Interest {
  title: string;
  description: string;
  icon: keyof typeof iconMap;
}

interface PersonalInfo {
  name: string;
  email: string;
  location: string;
  experience: string;
  education: string;
}

interface AboutDetailedProps {
  personalInfo?: PersonalInfo;
  imageUrl?: string;
  description?: string;
  roles?: string[];
  education?: Education[];
  workExperience?: WorkExperience[];
  interests?: Interest[];
  resumeUrl?: string;
}

const AboutDetailed = ({
  personalInfo,
  imageUrl,
  description,
  roles,
  education: propEducation,
  workExperience: propWorkExperience,
  interests: propInterests,
  resumeUrl,
}: AboutDetailedProps) => {
  // Load data from JSON
  const settings = getSettingsData();
  const aboutData = getAboutData();
  const skillsData = getSkillsData();
  
  // Map other skills to interests format
  const interestsFromSkills = skillsData.otherSkills.map(skill => ({
    title: skill.title,
    description: skill.description,
    icon: skill.icon as keyof typeof iconMap
  }));
  
  // Use provided props or fall back to data from JSON
  const displayPersonalInfo = personalInfo || aboutData.details;
  const displayImage = imageUrl || "/images/profile.jpg";
  const displayDescription = description || aboutData.shortBio;
  const displayRoles = roles || settings.hero.typingTexts;
  const displayResumeUrl = resumeUrl || aboutData.resumeUrl;
  
  // Default education and work experience data
  const defaultEducation = [
    {
      degree: "B.Tech in Computer Science",
      institution: "SLIET",
      period: "2016 - 2020",
      description: "Graduated with honors in Computer Science and Engineering."
    },
    {
      degree: "Higher Secondary Education",
      institution: "CBSE Board",
      period: "2014 - 2016",
      description: "Completed with distinction in science stream."
    }
  ];

  const defaultWorkExperience = [
    {
      position: "Senior Web Developer",
      company: "Tech Company",
      period: "2022 - Present",
      description: "Led development of multiple web applications using modern technologies."
    },
    {
      position: "Web Developer",
      company: "Digital Agency",
      period: "2020 - 2022",
      description: "Developed and maintained client websites using React and Node.js."
    }
  ];
  
  // Use provided props or default data
  const displayEducation = propEducation || defaultEducation;
  const displayWorkExperience = propWorkExperience || defaultWorkExperience;
  const displayInterests = propInterests || interestsFromSkills;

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
            <div className="shadow-xl rounded-xl overflow-hidden relative max-w-md mx-auto md:mx-0">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-purple-600 rounded-xl blur opacity-20 animate-pulse"></div>
              <div className="relative">
                <Image
                  src={displayImage}
                  alt={`${displayPersonalInfo.name} profile photo`}
                  width={400}
                  height={500}
                  className="w-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-semibold mb-4">
                  I&apos;m {displayPersonalInfo.name} and I&apos;m a{' '}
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
                <div className="space-y-4 mb-6">
                  <div className="flex gap-4">
                    <span className="font-semibold min-w-[100px] text-gradient">Name:</span>
                    <span className="text-gray-700 dark:text-gray-300">{displayPersonalInfo.name}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="font-semibold min-w-[100px] text-gradient">Email:</span>
                    <span className="text-gray-700 dark:text-gray-300">{displayPersonalInfo.email}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="font-semibold min-w-[100px] text-gradient">Location:</span>
                    <span className="text-gray-700 dark:text-gray-300">{displayPersonalInfo.location}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="font-semibold min-w-[100px] text-gradient">Experience:</span>
                    <span className="text-gray-700 dark:text-gray-300">{displayPersonalInfo.experience}</span>
                  </div>
                  <div className="flex gap-4">
                    <span className="font-semibold min-w-[100px] text-gradient">Education:</span>
                    <span className="text-gray-700 dark:text-gray-300">{displayPersonalInfo.education}</span>
                  </div>
                </div>
                <a
                  href={displayResumeUrl} 
                  className="inline-flex items-center gap-2 px-8 py-3 gradient-bg text-white rounded-lg hover:opacity-90 transition-all transform hover:scale-[1.02] font-medium"
                >
                  <FaDownload /> Download CV
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-semibold text-gradient mb-6 flex items-center">
                <FaGraduationCap className="mr-3" /> Education
              </h3>
              <div className="space-y-6">
                {displayEducation.map((edu, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-primary">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full gradient-bg"></div>
                    <h4 className="text-xl font-semibold">{edu.degree}</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">{edu.institution}</p>
                    <p className="text-sm text-gray-500">{edu.period}</p>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">{edu.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-semibold text-gradient mb-6 flex items-center">
                <FaBriefcase className="mr-3" /> Work Experience
              </h3>
              <div className="space-y-6">
                {displayWorkExperience.map((work, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-primary">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full gradient-bg"></div>
                    <h4 className="text-xl font-semibold">{work.position}</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">{work.company}</p>
                    <p className="text-sm text-gray-500">{work.period}</p>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">{work.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold text-gradient mb-6 flex items-center">
              <FaLanguage className="mr-3" /> Interests & Hobbies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayInterests.map((interest, index) => {
                const IconComponent = iconMap[interest.icon];
                return (
                  <div key={index} className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                    <div className="p-4 rounded-full gradient-bg text-white mb-4">
                      <IconComponent className="text-2xl" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">{interest.title}</h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {interest.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutDetailed; 