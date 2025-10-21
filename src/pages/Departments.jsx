import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { departments, subjects } from '../data/mockData';

const Departments = () => {
  const { departmentId } = useParams();
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedSemester, setSelectedSemester] = useState(null);
  
  const semesters = [
    { number: 3, roman: 'III' },
    { number: 4, roman: 'IV' },
    { number: 5, roman: 'V' },
    { number: 6, roman: 'VI' },
    { number: 7, roman: 'VII' },
    { number: 8, roman: 'VIII' },
  ];

  const departmentImages = {
    'cs': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'it': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'entc': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'aids': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80',
    'ece': 'https://images.unsplash.com/photo-1563770557593-bda2abc5aede?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
  };

  useEffect(() => {
    if (departmentId) {
      const dept = departments.find(d => d.id === departmentId);
      if (dept) {
        setSelectedDepartment({
          ...dept,
          subjects: subjects[dept.id] || []
        });
      }
    }
  }, [departmentId]);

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

  const handleDepartmentClick = (dept) => {
    setSelectedDepartment({
      ...dept,
      subjects: subjects[dept.id] || []
    });
    setSelectedSemester(null);
  };

  const handleSemesterClick = (semester) => {
    setSelectedSemester(semester);
  };

  const filteredSubjects = selectedSemester 
    ? selectedDepartment?.subjects.filter(subject => subject.semester === selectedSemester)
    : [];

  return (
    <div className="min-h-screen py-12 bg-primary">
      <div className="container-custom">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-accent mb-4">Departments</h1>
          <p className="text-xl text-text max-w-3xl mx-auto">
            Select your department to browse available subjects and study materials.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Departments List */}
          <motion.div 
            className="lg:col-span-1"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="text-2xl font-semibold text-accent mb-4">Engineering Departments</h2>
            <div className="space-y-3">
              {departments.map((dept) => (
                <motion.div 
                  key={dept.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleDepartmentClick(dept)}
                  className={`relative h-24 rounded-lg cursor-pointer overflow-hidden transition-all border-2 ${
                    selectedDepartment?.id === dept.id 
                      ? 'border-accent shadow-lg shadow-accent/20' 
                      : 'border-accentDark hover:border-accent'
                  }`}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 hover:scale-110"
                    style={{ backgroundImage: `url(${departmentImages[dept.id]})` }}
                  >
                    <div className="absolute inset-0 bg-secondary bg-opacity-80 flex items-center justify-center">
                      <h3 className="text-xl font-bold text-accent text-center px-4">{dept.name}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Department Details & Subjects */}
          <div className="lg:col-span-2">
            {selectedDepartment ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="bg-secondary rounded-lg p-6 mb-8 border-2 border-accentDark">
                  <h2 className="text-2xl font-bold text-accent mb-4">{selectedDepartment.name}</h2>
                </div>

                {/* Semesters Selection */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-accent mb-4">Select Semester</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                    {semesters.map((sem) => (
                      <motion.div
                        key={sem.number}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSemesterClick(sem.number)}
                        className={`p-4 rounded-lg cursor-pointer text-center transition-all border ${
                          selectedSemester === sem.number 
                            ? 'bg-accent text-primary border-accent' 
                            : 'bg-secondary hover:bg-secondary/80 border-accentDark'
                        }`}
                      >
                        <span className="text-lg font-medium">Semester {sem.roman}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Subjects List */}
                {selectedSemester && (
                  <>
                    <h3 className="text-xl font-semibold text-accent mb-4">Available Subjects</h3>
                    <motion.div 
                      className="grid grid-cols-1 md:grid-cols-2 gap-4"
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {filteredSubjects.map((subject) => (
                        <motion.div
                          key={subject.id}
                          variants={itemVariants}
                          whileHover={{ scale: 1.03 }}
                          className="bg-secondary p-4 rounded-lg border-2 border-accentDark hover:border-accent transition-colors duration-300"
                        >
                          <Link to={`/departments/${selectedDepartment.id}/${subject.id}`} className="block">
                            <h4 className="text-2xl font-medium text-accent text-center px-2 truncate hover:text-clip">{subject.name}</h4>
                            <div className="flex justify-end mt-4">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  </>
                )}
              </motion.div>
            ) : (
              <motion.div 
                className="bg-secondary rounded-lg p-8 text-center h-full flex flex-col justify-center items-center border-2 border-accentDark"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-2xl font-semibold text-accent mb-2">Select a Department</h3>
                <p className="text-text">
                  Choose a department from the list to view available subjects and study materials.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Departments;