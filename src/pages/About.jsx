import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container-custom">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-text mb-4">About College Notes</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Your comprehensive platform for engineering exam preparation.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="card">
            <h2 className="text-2xl font-bold text-text mb-4">Our Mission</h2>
            <p className="text-gray-300 mb-4">
              College Notes aims to provide engineering students with easy access to high-quality study materials organized by department and subject, helping them prepare effectively for their exams.
            </p>
            <p className="text-gray-300">
              We believe in making education accessible and engaging through modern technology and intuitive design.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="card">
            <h2 className="text-2xl font-bold text-text mb-4">Platform Features</h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Organized study materials by department and subject</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Secure PDF and PPT viewing without download capability</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>AI-powered study assistant for instant help</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Modern, responsive design with dark mode for comfortable studying</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div 
          className="bg-primary rounded-lg p-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-text mb-6 text-center">How to Use College Notes</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-secondary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">1</span>
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">Browse Departments</h3>
              <p className="text-gray-300">
                Select your engineering department from the available options.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">2</span>
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">Choose a Subject</h3>
              <p className="text-gray-300">
                Find the specific subject you're studying from the list.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">Access Materials</h3>
              <p className="text-gray-300">
                View PDF notes and PPT presentations directly in your browser.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-text mb-4">Contact Us</h2>
          <p className="text-gray-300 mb-6">
            Have questions or suggestions? We'd love to hear from you!
          </p>
          <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="bg-secondary rounded-lg p-4">
              <h3 className="text-lg font-semibold text-text mb-2">Email</h3>
              <p className="text-accent">support@collegenotes.com</p>
            </div>
            <div className="bg-secondary rounded-lg p-4">
              <h3 className="text-lg font-semibold text-text mb-2">Phone</h3>
              <p className="text-accent">+91 1234567890</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;