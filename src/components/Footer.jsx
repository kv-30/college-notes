import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary py-8 mt-auto border-t-2 border-accentDark">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <motion.h3 
              className="text-xl font-bold text-accent mb-4"
              whileHover={{ scale: 1.05 }}
            >
              College Notes
            </motion.h3>
            <p className="text-text">
              Your one-stop platform for engineering exam study materials.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-accent mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/departments">Departments</FooterLink>
              <FooterLink to="/about">About</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-accent mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-text">Email: support@collegenotes.com</li>
              <li className="text-text">Phone: +91 1234567890</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-accentDark mt-8 pt-6 text-center">
          <p className="text-text">
            &copy; {currentYear} College Notes. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ to, children }) => (
  <li>
    <Link 
      to={to} 
      className="text-text hover:text-accent transition-colors duration-300"
    >
      {children}
    </Link>
  </li>
);

export default Footer;