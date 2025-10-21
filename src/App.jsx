import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Departments from './pages/Departments';
import Subject from './pages/Subject';
import About from './pages/About';
import NotFound from './pages/NotFound';
import SignIn from './pages/SignIn';
import AdminDashboard from './pages/AdminDashboard';
import { StudyMaterialsProvider } from './context/StudyMaterialsContext';
import { DocumentProvider } from './context/DocumentContext';

function App() {
  return (
    <DocumentProvider>
      <StudyMaterialsProvider>
        <Router>
          <ScrollToTop />
          <AuthProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow pt-16">
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/departments" element={<Departments />} />
                    <Route path="/departments/:departmentId" element={<Departments />} />
                    <Route path="/departments/:departmentId/:subjectId" element={<Subject />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </AnimatePresence>
              </main>
              <Footer />
              <AIAssistant />
            </div>
          </AuthProvider>
        </Router>
      </StudyMaterialsProvider>
    </DocumentProvider>
  );
}

export default App;
