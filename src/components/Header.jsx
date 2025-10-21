import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { departments } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { isAdmin, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleAuthClick = () => {
    if (isAdmin) {
      logout();
      navigate('/');
    } else {
      navigate('/signin');
    }
  };
  
  // For debugging
  useEffect(() => {
    console.log("Auth state in header:", { isAdmin });
  }, [isAdmin]);

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 bg-secondary py-4 shadow-md z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-custom flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-accent">College Notes</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={toggleDropdown}
              className="text-text hover:text-accent transition-colors duration-300 flex items-center"
            >
              Departments
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className={`h-4 w-4 ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {isDropdownOpen && (
              <motion.div 
                className="absolute z-10 mt-2 w-56 rounded-md shadow-lg bg-secondary ring-1 ring-black ring-opacity-5"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="py-1">
                  <Link 
                    to="/departments" 
                    className="block px-4 py-2 text-sm text-text hover:bg-primary hover:text-accent"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    All Departments
                  </Link>
                  {departments.map(dept => (
                    <Link 
                      key={dept.id}
                      to={`/departments/${dept.id}`} 
                      className="block px-4 py-2 text-sm text-text hover:bg-primary hover:text-accent"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {dept.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
          <NavLink to="/about">About</NavLink>
          {isAdmin && (
            <NavLink to="/admin/dashboard">Admin Dashboard</NavLink>
          )}
          <motion.button
            onClick={handleAuthClick}
            className="px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent/90 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isAdmin ? 'Logout' : 'Sign In'}
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-text focus:outline-none"
          onClick={toggleMenu}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div 
          className="md:hidden bg-primary mt-2 py-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container-custom flex flex-col space-y-4">
            <div className="flex flex-col">
              <MobileNavLink to="/departments" onClick={toggleMenu}>All Departments</MobileNavLink>
              <div className="pl-4 mt-2 flex flex-col space-y-2">
                {departments.map(dept => (
                  <MobileNavLink 
                    key={dept.id} 
                    to={`/departments/${dept.id}`} 
                    onClick={toggleMenu}
                  >
                    {dept.name}
                  </MobileNavLink>
                ))}
              </div>
            </div>
            <MobileNavLink to="/about" onClick={toggleMenu}>About</MobileNavLink>
            {isAdmin && (
              <MobileNavLink to="/admin/dashboard" onClick={toggleMenu}>Admin Dashboard</MobileNavLink>
            )}
            <motion.button
              onClick={() => {
                handleAuthClick();
                toggleMenu();
              }}
              className="w-full px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isAdmin ? 'Logout' : 'Sign In'}
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

const NavLink = ({ to, children }) => (
  <Link 
    to={to} 
    className="text-text hover:text-accent transition-colors duration-300 font-medium"
  >
    {children}
  </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
  <Link 
    to={to} 
    className="text-text hover:text-accent transition-colors duration-300 py-2 border-b border-accentDark/20"
    onClick={onClick}
  >
    {children}
  </Link>
);

export default Header;