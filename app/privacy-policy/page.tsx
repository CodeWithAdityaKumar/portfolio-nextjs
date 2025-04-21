'use client';

import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <section className="py-32 transition-colors duration-300 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-gray-600 dark:text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
            <div className="prose dark:prose-invert max-w-none">
              <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
              <p className="mb-4">
                Welcome to Aditya Kumar&apos;s portfolio website. I respect your privacy and am committed to protecting your personal data. This privacy policy will inform you about how I look after your personal data when you visit my website and tell you about your privacy rights and how the law protects you.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">2. The Data I Collect</h2>
              <p className="mb-4">
                When you use the contact form on my website, I collect the following information:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li className="mb-2">Name</li>
                <li className="mb-2">Email address</li>
                <li className="mb-2">Phone number (if provided)</li>
                <li className="mb-2">Address (if provided)</li>
                <li className="mb-2">Message content</li>
                <li className="mb-2">Information about your project (if provided)</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 mt-8">3. How I Use Your Personal Data</h2>
              <p className="mb-4">
                I will only use your personal data for the purpose for which I collected it, which includes:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li className="mb-2">To respond to your inquiries</li>
                <li className="mb-2">To provide you with the information, products, or services you requested</li>
                <li className="mb-2">To communicate with you about potential collaborations or opportunities</li>
                <li className="mb-2">To improve my website and services</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 mt-8">4. Data Security</h2>
              <p className="mb-4">
                I have implemented appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">5. Data Retention</h2>
              <p className="mb-4">
                I will only retain your personal data for as long as necessary to fulfill the purposes I collected it for, including for the purposes of satisfying any legal, accounting, or reporting requirements.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">6. Your Legal Rights</h2>
              <p className="mb-4">
                Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li className="mb-2">Request access to your personal data</li>
                <li className="mb-2">Request correction of your personal data</li>
                <li className="mb-2">Request erasure of your personal data</li>
                <li className="mb-2">Object to processing of your personal data</li>
                <li className="mb-2">Request restriction of processing your personal data</li>
                <li className="mb-2">Request transfer of your personal data</li>
                <li className="mb-2">Right to withdraw consent</li>
              </ul>

              <h2 className="text-2xl font-bold mb-4 mt-8">7. Cookies</h2>
              <p className="mb-4">
                This website uses cookies to enhance your browsing experience. Cookies are small text files that are placed on your computer by websites that you visit. They are widely used to make websites work more efficiently and provide information to the website owners.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">8. Changes to This Privacy Policy</h2>
              <p className="mb-4">
                I may update this privacy policy from time to time. Any changes will be posted on this page, and if the changes are significant, I will provide a more prominent notice.
              </p>

              <h2 className="text-2xl font-bold mb-4 mt-8">9. Contact</h2>
              <p className="mb-4">
                If you have any questions about this privacy policy or my data practices, please contact me at: 
                <a href="mailto:ak6414119@gmail.com" className="text-primary hover:underline ml-1">ak6414119@gmail.com</a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrivacyPolicy; 