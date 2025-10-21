import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const departments = [
    { 
      id: 'cs', 
      name: 'Computer Science',
      bgImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    { 
      id: 'it', 
      name: 'Information Technology',
      bgImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    { 
      id: 'entc', 
      name: 'Electronics and Telecommunication',
      bgImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    { 
      id: 'aids', 
      name: 'Artificial Intelligence and Data Science',
      bgImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80'
    },
    { 
      id: 'ece', 
      name: 'Electronics and Computer Engineering',
      bgImage: 'https://plus.unsplash.com/premium_photo-1681426701125-bed484a8c829?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
  ];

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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="min-h-screen flex items-center bg-cover bg-center bg-fixed"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
        }}
      >
        <div className="absolute inset-0 bg-primary bg-opacity-75"></div>
        <div className="container-custom relative z-10">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-text mb-6">
              Engineering <span className="text-accent">College Notes</span>
            </h1>
            <p className="text-xl text-text mb-8 max-w-3xl mx-auto">
              Your comprehensive platform for engineering exam preparation with organized study materials and AI assistance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="section bg-primary py-20">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-text mb-4">Browse by Department</h2>
            <p className="text-text max-w-2xl mx-auto">
              Find study materials specific to your engineering discipline.
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-col items-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* First row - 3 cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6 w-full">
              {departments.slice(0, 3).map((dept) => (
                <motion.div 
                  key={dept.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  className="cursor-pointer overflow-hidden relative h-48 rounded-lg border-2 border-accentDark shadow-lg"
                >
                  <Link to={`/departments/${dept.id}`} className="block h-full">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 hover:scale-110"
                      style={{ backgroundImage: `url(${dept.bgImage})` }}
                    >
                      <div className="absolute inset-0 bg-secondary bg-opacity-75 flex items-center justify-center hover:bg-opacity-50 transition-all duration-300">
                        <h3 className="text-2xl font-bold text-accent text-center px-4">{dept.name}</h3>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
            
            {/* Second row - 2 cards centered */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:w-4/5 md:w-2/3 mx-auto">
              {departments.slice(3, 5).map((dept) => (
                <motion.div 
                  key={dept.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                  className="cursor-pointer overflow-hidden relative h-48 rounded-lg border-2 border-accentDark shadow-lg"
                >
                  <Link to={`/departments/${dept.id}`} className="block h-full">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-300 hover:scale-110"
                      style={{ backgroundImage: `url(${dept.bgImage})` }}
                    >
                      <div className="absolute inset-0 bg-secondary bg-opacity-75 flex items-center justify-center hover:bg-opacity-50 transition-all duration-300">
                        <h3 className="text-2xl font-bold text-accent text-center px-4">{dept.name}</h3>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="section bg-secondary py-20">
        <div className="container-custom">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-text mb-4">How to Use College Notes</h2>
            <p className="text-text max-w-2xl mx-auto">
              Follow these simple steps to access your study materials
            </p>
          </motion.div>

          <motion.div 
            className="bg-primary rounded-lg p-8 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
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
        </div>
      </section>
    </div>
  );
};

export default Home;